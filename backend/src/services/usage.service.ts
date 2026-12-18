import { loadUsageData } from "../data/loadUsageData";
import { mapUsageResponse } from "../mappers/usageMapper";
import type { UsageRecord } from "../data/loadUsageData";
import type {
  DailyUsage,
  NegativeCostAnomaly,
  UsageData,
  UsageDataQuality,
  UsageMetrics,
  UsageInterface,
  UsagePagination,
} from "./usage.service.interface";

export class UsageService implements UsageInterface {
  async getUsageData(service?: string, requestedPage = 1, requestedPageSize = 10): Promise<UsageData> {
    const { records, duplicateRecordsRemoved } = await loadUsageData();

    const dataQuality: UsageDataQuality = {
      duplicateRecordsRemoved,
      negativeCostRecords: records
        .filter((record) => record.cost_usd < 0)
        .map((record): NegativeCostAnomaly => ({
          date: record.date,
          service: record.service,
          region: record.region,
          cost_usd: record.cost_usd,
        })),
    };

    const servicesByNormalizedName = new Map<string, string>();
    for (const record of records) {
      const normalizedName = record.service.toLowerCase();
      if (!servicesByNormalizedName.has(normalizedName)) {
        servicesByNormalizedName.set(normalizedName, record.service);
      }
    }
    const availableServices = [...servicesByNormalizedName.values()]
      .sort((first, second) => first.localeCompare(second));
    const filteredRecords = typeof service === "string"
      ? records.filter((record) => record.service.toLowerCase() === service.toLowerCase())
      : records;
    const metrics = this._calculateUsageMetrics(filteredRecords);
    const dailyUsage = this._calculateDailyUsage(filteredRecords);
    const pageSize = Number.isSafeInteger(requestedPageSize) && requestedPageSize > 0
      ? requestedPageSize
      : 10;
    const totalRecords = filteredRecords.length;
    const totalPages = Math.ceil(totalRecords / pageSize);
    const currentPage = Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? (totalPages === 0 ? 1 : Math.min(requestedPage, totalPages))
      : 1;
    const pagination: UsagePagination = {
      currentPage,
      pageSize,
      totalRecords,
      totalPages,
    };
    const firstRecordIndex = (currentPage - 1) * pageSize;
    const pageRecords = filteredRecords.slice(firstRecordIndex, firstRecordIndex + pageSize);

    return mapUsageResponse(pageRecords, metrics, pagination, dailyUsage, availableServices, dataQuality);
  }

  private _calculateUsageMetrics(records: UsageRecord[]): UsageMetrics {
    const totalRequests = records.reduce((total, record) => total + record.requests, 0);
    const totalErrors = records.reduce((total, record) => total + record.errors, 0);
    const totalCostUsd = records.reduce(
      (total, record) => total + (record.cost_usd < 0 ? 0 : record.cost_usd),
      0,
    );
    const errorRatePercentage = totalRequests === 0
      ? 0
      : (totalErrors / totalRequests) * 100;

    return {
      totalRequests,
      totalErrors,
      errorRatePercentage,
      totalCostUsd,
    };
  }

  private _calculateDailyUsage(records: UsageRecord[]): DailyUsage[] {
    const totalsByDate = new Map<string, { date: string; requests: number; errors: number }>();

    for (const record of records) {
      const dailyTotal = totalsByDate.get(record.date);

      if (dailyTotal) {
        dailyTotal.requests += record.requests;
        dailyTotal.errors += record.errors;
      } else {
        totalsByDate.set(record.date, {
          date: record.date,
          requests: record.requests,
          errors: record.errors,
        });
      }
    }

    return Array.from(totalsByDate.values())
      .sort((first, second) => first.date.localeCompare(second.date))
      .map((day) => ({
        ...day,
        errorRatePercentage: day.requests === 0 ? 0 : (day.errors / day.requests) * 100,
      }));
  }
}

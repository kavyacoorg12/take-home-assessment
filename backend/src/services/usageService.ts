import { loadUsageData } from "../data/loadUsageData";
import { mapUsageResponse } from "../mappers/usageMapper";
import type { UsageRecord } from "../data/loadUsageData";
import type { UsageApiResponse, UsageMetrics, UsageServiceInterface } from "./usageService.interface";

export class UsageService implements UsageServiceInterface {
  async getUsageData(service?: string): Promise<UsageApiResponse> {
    const records = await loadUsageData();
    
    const filteredRecords = typeof service === "string"
      ? records.filter((record) => record.service.toLowerCase() === service.toLowerCase())
      : records;
    const metrics = this.calculateUsageMetrics(filteredRecords);

    return mapUsageResponse(filteredRecords, metrics);
  }

  private calculateUsageMetrics(records: UsageRecord[]): UsageMetrics {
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
}

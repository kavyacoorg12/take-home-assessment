import type { UsageRecord } from "../data/loadUsageData";
import type {
  DailyUsage,
  UsageData,
  UsageDataQuality,
  UsageMetrics,
  UsagePagination,
} from "../services/usage.service.interface";

export function mapUsageResponse(
  records: UsageRecord[],
  metrics: UsageMetrics,
  pagination: UsagePagination,
  dailyUsage: DailyUsage[],
  availableServices: string[],
  dataQuality: UsageDataQuality,
): UsageData {
  return { records, metrics, pagination, dailyUsage, availableServices, dataQuality };
}

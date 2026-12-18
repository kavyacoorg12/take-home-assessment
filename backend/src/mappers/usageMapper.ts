import type { UsageRecord } from "../data/loadUsageData";
import type {
  DailyUsage,
  UsageData,
  UsageMetrics,
  UsagePagination,
} from "../services/usage.service.interface";

export function mapUsageResponse(
  records: UsageRecord[],
  metrics: UsageMetrics,
  pagination: UsagePagination,
  dailyUsage: DailyUsage[],
  availableServices: string[],
): UsageData {
  return { records, metrics, pagination, dailyUsage, availableServices };
}

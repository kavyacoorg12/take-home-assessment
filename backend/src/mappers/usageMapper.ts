import type { UsageRecord } from "../data/loadUsageData";
import type { UsageApiResponse, UsageMetrics } from "../services/usageService.interface";

export function mapUsageResponse(
  records: UsageRecord[],
  metrics: UsageMetrics,
): UsageApiResponse {
  return { records, metrics };
}

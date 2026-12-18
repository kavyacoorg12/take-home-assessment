import type { UsageRecord } from "../data/loadUsageData";
import type { UsageData, UsageMetrics } from "../services/usage.service.interface";

export function mapUsageResponse(
  records: UsageRecord[],
  metrics: UsageMetrics,
): UsageData {
  return { records, metrics };
}

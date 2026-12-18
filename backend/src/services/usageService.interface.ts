import type { UsageRecord } from "../data/loadUsageData";

export interface UsageMetrics {
  totalRequests: number;
  totalErrors: number;
  errorRatePercentage: number;
  totalCostUsd: number;
}

export interface UsageApiResponse {
  records: UsageRecord[];
  metrics: UsageMetrics;
}

export interface UsageServiceInterface {
  getUsageData(service?: string): Promise<UsageApiResponse>;
}

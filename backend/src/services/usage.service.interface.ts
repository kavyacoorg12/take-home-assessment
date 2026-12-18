import type { UsageRecord } from "../data/loadUsageData";

export interface UsageMetrics {
  totalRequests: number;
  totalErrors: number;
  errorRatePercentage: number;
  totalCostUsd: number;
}

export interface UsageApiResponse {
  success: boolean;
  message: string;
  data: UsageData | null;
}

export interface UsageData {
  records: UsageRecord[];
  metrics: UsageMetrics;
}

export interface UsageInterface {
  getUsageData(service?: string): Promise<UsageData>;
}

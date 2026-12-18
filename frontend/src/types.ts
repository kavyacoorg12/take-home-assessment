export interface UsageRecord {
  date: string;
  service: string;
  region: string;
  requests: number;
  errors: number;
  p95_ms: number | null;
  cost_usd: number;
}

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

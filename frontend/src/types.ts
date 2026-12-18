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
  records: UsageRecord[];
  metrics: UsageMetrics;
}

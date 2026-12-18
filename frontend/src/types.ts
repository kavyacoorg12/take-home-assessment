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
  pagination: UsagePagination;
  dailyUsage: DailyUsage[];
  availableServices: string[];
  dataQuality?: UsageDataQuality;
}

export interface UsageDataQuality {
  duplicateRecordsRemoved: number;
  negativeCostRecords: NegativeCostAnomaly[];
}

export interface NegativeCostAnomaly {
  date: string;
  service: string;
  region: string;
  cost_usd: number;
}

export interface UsagePagination {
  currentPage: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export interface DailyUsage {
  date: string;
  requests: number;
  errors: number;
  errorRatePercentage: number;
}

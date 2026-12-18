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
  pagination: UsagePagination;
  dailyUsage: DailyUsage[];
  availableServices: string[];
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

export interface UsageInterface {
  getUsageData(service?: string, page?: number, limit?: number): Promise<UsageData>;
}

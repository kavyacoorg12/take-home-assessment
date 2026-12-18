import type { UsageRecord } from "../data/loadUsageData.js";

export interface UsageMetrics {
  totalRequests: number;
  totalErrors: number;
  errorRatePercentage: number;
  totalCostUsd: number;
}

export function calculateUsageMetrics(records: UsageRecord[]): UsageMetrics {
  const totalRequests = records.reduce((total, record) => total + record.requests, 0);
  const totalErrors = records.reduce((total, record) => total + record.errors, 0);
  const totalCostUsd = records.reduce(
    (total, record) => total + (record.cost_usd < 0 ? 0 : record.cost_usd),
    0,
  );
  const errorRatePercentage = totalRequests === 0
    ? 0
    : (totalErrors / totalRequests) * 100;

  return {
    totalRequests,
    totalErrors,
    errorRatePercentage,
    totalCostUsd,
  };
}

import type { UsageMetrics } from "../types";

interface MetricCardsProps {
  metrics: UsageMetrics;
  recordCount: number;
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function MetricCards({ metrics, recordCount }: MetricCardsProps) {
  const cards = [
    { label: "Total records", value: recordCount.toLocaleString() },
    { label: "Total requests", value: metrics.totalRequests.toLocaleString() },
    { label: "Total errors", value: metrics.totalErrors.toLocaleString() },
    { label: "Error rate", value: `${metrics.errorRatePercentage.toFixed(2)}%` },
    { label: "Total cost", value: currencyFormatter.format(metrics.totalCostUsd) },
  ];

  return (
    <section aria-label="Usage metrics" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <article key={card.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium text-slate-500">{card.label}</h2>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{card.value}</p>
        </article>
      ))}
    </section>
  );
}

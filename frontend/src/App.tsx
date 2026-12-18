import { useEffect, useState } from "react";
import axios from "axios";
import type { UsageApiResponse } from "./types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function App() {
  const [usage, setUsage] = useState<UsageApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsage() {
      try {
        const response = await axios.get<UsageApiResponse>("/api/usage", {
          signal: controller.signal,
        });
        setUsage(response.data);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : "An unexpected error occurred.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchUsage();
    return () => controller.abort();
  }, []);

  if (loading) {
    return <main className="min-h-screen bg-slate-50 p-8 text-slate-600">Loading usage data…</main>;
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 p-8 text-red-700" role="alert">
        {error}
      </main>
    );
  }

  if (!usage) {
    return null;
  }

  const cards = [
    { label: "Total records", value: usage.records.length.toLocaleString() },
    { label: "Total requests", value: usage.metrics.totalRequests.toLocaleString() },
    { label: "Total errors", value: usage.metrics.totalErrors.toLocaleString() },
    { label: "Error rate", value: `${usage.metrics.errorRatePercentage.toFixed(2)}%` },
    { label: "Total cost", value: currencyFormatter.format(usage.metrics.totalCostUsd) },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold tracking-tight">Service Usage Dashboard</h1>
        <section aria-label="Usage metrics" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <article key={card.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-medium text-slate-500">{card.label}</h2>
              <p className="mt-2 text-2xl font-semibold tabular-nums">{card.value}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}



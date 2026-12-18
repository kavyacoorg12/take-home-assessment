import { useEffect, useState } from "react";
import axios from "axios";
import MetricCards from "./components/MetricCards";
import ServiceFilter from "./components/ServiceFilter";
import UsageTable from "./components/UsageTable";
import UsageTrendChart from "./components/UsageTrendChart";
import type { UsageApiResponse, UsageData } from "./types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function App() {
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [selectedService, setSelectedService] = useState("");
  const [availableServices, setAvailableServices] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function fetchUsage() {
      try {
        const response = await axios.get<UsageApiResponse>("/api/usage", {
          params: {
            service: selectedService || undefined,
            page: currentPage,
            limit: pageSize,
          },
          signal: controller.signal,
        });

        if (controller.signal.aborted) {
          return;
        }

        if (!response.data.success || !response.data.data) {
          throw new Error(response.data.message);
        }

        const usageData = response.data.data;
        setUsage(usageData);
        setCurrentPage(usageData.pagination.currentPage);
        setAvailableServices(usageData.availableServices);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setUsage(null);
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
  }, [selectedService, currentPage, pageSize]);

  function handleServiceChange(service: string) {
    setSelectedService(service);
    setCurrentPage(1);
  }

  function handlePageSizeChange(nextPageSize: number) {
    setPageSize(nextPageSize);
    setCurrentPage(1);
  }

  if (loading && !usage) {
    return <main className="min-h-screen bg-slate-50 p-8 text-slate-600">Loading usage data…</main>;
  }

  if (error && !usage) {
    return (
      <main className="min-h-screen bg-slate-50 p-8 text-red-700" role="alert">
        {error}
      </main>
    );
  }

  if (!usage) {
    return null;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto w-full">
        <h1 className="text-3xl font-semibold tracking-tight">Service Usage Dashboard</h1>
        <ServiceFilter
          availableServices={availableServices}
          selectedService={selectedService}
          onChange={handleServiceChange}
        />
        {usage.dataQuality && (
          usage.dataQuality.duplicateRecordsRemoved > 0 ||
          usage.dataQuality.negativeCostRecords.length > 0
        ) && (
          <aside
            aria-label="Data quality notices"
            role="status"
            className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            {usage.dataQuality.duplicateRecordsRemoved > 0 && (
              <p>
                {usage.dataQuality.duplicateRecordsRemoved.toLocaleString()} exact duplicate{" "}
                {usage.dataQuality.duplicateRecordsRemoved === 1 ? "record was" : "records were"} removed before metrics were calculated.
              </p>
            )}
            {usage.dataQuality.negativeCostRecords.length > 0 && (
              <div className={usage.dataQuality.duplicateRecordsRemoved > 0 ? "mt-2" : undefined}>
                <p>
                  {usage.dataQuality.negativeCostRecords.length === 1
                    ? "A negative cost was detected"
                    : `${usage.dataQuality.negativeCostRecords.length.toLocaleString()} negative costs were detected`}. Negative cost values are excluded from the gross total cost.
                </p>
                <ul className="mt-1 list-inside list-disc">
                  {usage.dataQuality.negativeCostRecords.map((record) => (
                    <li key={`${record.date}-${record.service}-${record.region}-${record.cost_usd}`}>
                      {record.service} · {record.date} · {currencyFormatter.format(record.cost_usd)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
        {loading && <p className="mt-4 text-sm text-slate-500" role="status">Updating usage data…</p>}
        {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
        <MetricCards metrics={usage.metrics} recordCount={usage.pagination.totalRecords} />
        <UsageTrendChart dailyUsage={usage.dailyUsage} />
        <UsageTable
          records={usage.records}
          pagination={usage.pagination}
          onPageChange={setCurrentPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </main>
  );
}




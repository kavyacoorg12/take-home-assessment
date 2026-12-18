import { useEffect, useState } from "react";
import axios from "axios";
import MetricCards from "./components/MetricCards";
import ServiceFilter from "./components/ServiceFilter";
import UsageTable from "./components/UsageTable";
import UsageTrendChart from "./components/UsageTrendChart";
import type { UsageApiResponse, UsageData } from "./types";

export default function App() {
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [selectedService, setSelectedService] = useState("");
  const [availableServices, setAvailableServices] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function fetchUsage() {
      try {
        const response = await axios.get<UsageApiResponse>("/api/usage", {
          params: selectedService ? { service: selectedService } : undefined,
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

        if (!selectedService) {
          const services = [...new Set(usageData.records.map((record) => record.service))];
          setAvailableServices(services.sort((a, b) => a.localeCompare(b)));
        }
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
  }, [selectedService]);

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
          onChange={setSelectedService}
        />
        {loading && <p className="mt-4 text-sm text-slate-500" role="status">Updating usage data…</p>}
        {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
        <MetricCards metrics={usage.metrics} recordCount={usage.records.length} />
        <UsageTrendChart records={usage.records} />
        <UsageTable records={usage.records} />
      </div>
    </main>
  );
}




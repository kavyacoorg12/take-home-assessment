import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { UsageRecord } from "../types";

interface UsageTrendChartProps {
  records: UsageRecord[];
}

interface DailyUsage {
  date: string;
  requests: number;
  errors: number;
  errorRatePercentage: number;
}

function formatDate(date: string): string {
  return `${date.slice(5, 7)}/${date.slice(8, 10)}`;
}

export default function UsageTrendChart({ records }: UsageTrendChartProps) {
  const totalsByDate = new Map<string, { date: string; requests: number; errors: number }>();

  for (const record of records) {
    const dailyTotal = totalsByDate.get(record.date);

    if (dailyTotal) {
      dailyTotal.requests += record.requests;
      dailyTotal.errors += record.errors;
    } else {
      totalsByDate.set(record.date, {
        date: record.date,
        requests: record.requests,
        errors: record.errors,
      });
    }
  }

  const dailyUsage: DailyUsage[] = Array.from(totalsByDate.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((day) => ({
      ...day,
      errorRatePercentage: day.requests === 0 ? 0 : (day.errors / day.requests) * 100,
    }));

  if (dailyUsage.length === 0) {
    return (
      <section aria-label="Daily usage trends" className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Daily usage trends</h2>
        <p className="mt-2 text-sm text-slate-500">No usage data available for this selection.</p>
      </section>
    );
  }

  return (
    <section aria-label="Daily usage trends" className="mt-6 grid gap-6 xl:grid-cols-2">
      <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <header className="mb-5">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">Daily requests</h2>
          <p className="mt-1 text-sm text-slate-500">Total requests per day</p>
        </header>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyUsage} margin={{ top: 8, right: 12, bottom: 4, left: 8 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tickLine={false}
                axisLine={{ stroke: "#cbd5e1" }}
                tick={{ fill: "#64748b", fontSize: 12 }}
                minTickGap={24}
              />
              <YAxis
                tickFormatter={(value) => Number(value).toLocaleString()}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                width={72}
                label={{ value: "Requests", angle: -90, position: "insideLeft", fill: "#64748b", fontSize: 12 }}
              />
              <Tooltip
                labelFormatter={(label) => `Date: ${formatDate(String(label))}`}
                formatter={(value) => [Number(value).toLocaleString(), "Requests"]}
                contentStyle={{ borderRadius: 12, borderColor: "#e2e8f0", boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}
              />
              <Line
                type="monotone"
                dataKey="requests"
                name="Requests"
                stroke="#2563eb"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#2563eb", stroke: "#ffffff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <header className="mb-5">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">Daily error rate</h2>
          <p className="mt-1 text-sm text-slate-500">Errors as a percentage of requests per day</p>
        </header>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyUsage} margin={{ top: 8, right: 12, bottom: 4, left: 8 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tickLine={false}
                axisLine={{ stroke: "#cbd5e1" }}
                tick={{ fill: "#64748b", fontSize: 12 }}
                minTickGap={24}
              />
              <YAxis
                tickFormatter={(value) => `${Number(value).toFixed(1)}%`}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                width={64}
                label={{ value: "Error rate (%)", angle: -90, position: "insideLeft", fill: "#64748b", fontSize: 12 }}
              />
              <Tooltip
                labelFormatter={(label) => `Date: ${formatDate(String(label))}`}
                formatter={(value) => [`${Number(value).toFixed(2)}%`, "Error rate"]}
                contentStyle={{ borderRadius: 12, borderColor: "#e2e8f0", boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}
              />
              <Line
                type="monotone"
                dataKey="errorRatePercentage"
                name="Error rate"
                stroke="#f97316"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#f97316", stroke: "#ffffff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
}

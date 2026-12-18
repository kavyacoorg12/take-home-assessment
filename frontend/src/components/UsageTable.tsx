import { useEffect, useState } from "react";
import type { UsageRecord } from "../types";

interface UsageTableProps {
  records: UsageRecord[];
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const pageSizeOptions = [10, 25, 50];

export default function UsageTable({ records }: UsageTableProps) {
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [records, pageSize]);

  if (records.length === 0) {
    return (
      <section aria-label="Usage records" className="mt-6 w-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm">
        <h2 className="text-base font-semibold text-slate-800">Usage records</h2>
        <p className="mt-2 text-sm text-slate-500">No usage records found.</p>
      </section>
    );
  }

  const totalPages = Math.max(1, Math.ceil(records.length / pageSize));
  const firstRecordIndex = (currentPage - 1) * pageSize;
  const pageRecords = records.slice(firstRecordIndex, firstRecordIndex + pageSize);
  const firstRecordNumber = firstRecordIndex + 1;
  const lastRecordNumber = Math.min(firstRecordIndex + pageSize, records.length);

  return (
    <section aria-label="Usage records" className="mt-6 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <header className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">Usage records</h2>
          <p className="mt-1 text-sm text-slate-500">Daily service activity and performance details</p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-200">
          {records.length.toLocaleString()} records
        </span>
      </header>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left text-sm">
          <thead className="bg-slate-900 text-slate-100">
            <tr>
              <th className="border-b border-slate-700 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-300">Date</th>
              <th className="border-b border-slate-700 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-300">Service</th>
              <th className="border-b border-slate-700 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-300">Region</th>
              <th className="border-b border-slate-700 px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-300">Requests</th>
              <th className="border-b border-slate-700 px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-300">Errors</th>
              <th className="border-b border-slate-700 px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-300">Error rate</th>
              <th className="border-b border-slate-700 px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-300">P95 latency (ms)</th>
              <th className="border-b border-slate-700 px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-300">Cost (USD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {pageRecords.map((record, index) => {
              const errorRate = record.requests === 0
                ? 0
                : (record.errors / record.requests) * 100;

              return (
                <tr
                  key={`${record.date}-${record.service}-${record.region}-${record.requests}-${record.errors}-${record.p95_ms}-${record.cost_usd}-${firstRecordIndex + index}`}
                  className="bg-white transition-colors duration-150 even:bg-slate-50/70 hover:bg-blue-50/80"
                >
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-600">{record.date}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">{record.service}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">{record.region}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right font-medium tabular-nums">{record.requests.toLocaleString()}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{record.errors.toLocaleString()}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{errorRate.toFixed(2)}%</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{record.p95_ms ?? "—"}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right font-medium tabular-nums">{currencyFormatter.format(record.cost_usd)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <footer className="flex flex-col gap-4 border-t border-slate-200 bg-slate-50/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-slate-600">
          Showing <span className="font-semibold text-slate-900">{firstRecordNumber}–{lastRecordNumber}</span> of {" "}
          <span className="font-semibold text-slate-900">{records.length.toLocaleString()}</span> records
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="usage-page-size" className="mr-1 text-sm font-medium text-slate-600">
            Rows per page
          </label>
          <select
            id="usage-page-size"
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="min-w-[6.5rem] text-center text-sm text-slate-600 tabular-nums">
            Page <span className="font-semibold text-slate-900">{currentPage}</span> of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </footer>
    </section>
  );
}

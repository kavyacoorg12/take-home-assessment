import { readFile } from "node:fs/promises";

export interface UsageRecord {
  date: string;
  service: string;
  region: string;
  requests: number;
  errors: number;
  p95_ms: number | null;
  cost_usd: number;
}

const dataFile = new URL("../../service-usage.json", import.meta.url);

export async function loadUsageData(): Promise<UsageRecord[]> {
  const contents = await readFile(dataFile, "utf8");
  const records = JSON.parse(contents) as UsageRecord[];
  const uniqueRecords = new Map<string, UsageRecord>();

  for (const record of records) {
    const key = JSON.stringify([
      record.date,
      record.service,
      record.region,
      record.requests,
      record.errors,
      record.p95_ms,
      record.cost_usd,
    ]);

    if (!uniqueRecords.has(key)) {
      uniqueRecords.set(key, record);
    }
  }

  return Array.from(uniqueRecords.values());
}

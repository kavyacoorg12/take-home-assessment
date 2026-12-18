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
  return JSON.parse(contents) as UsageRecord[];
}

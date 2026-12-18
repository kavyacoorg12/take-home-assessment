import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { INVALID_USAGE_DATA_STRUCTURE_ERROR, INVALID_USAGE_RECORD_ERROR } from "../constants/error-messages";

export interface UsageRecord {
  date: string;
  service: string;
  region: string;
  requests: number;
  errors: number;
  p95_ms: number | null;
  cost_usd: number;
}

const dataFile = resolve(__dirname, "../../service-usage.json");

function isUsageRecord(value: unknown): value is UsageRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.date === "string" && record.date.trim().length > 0 &&
    typeof record.service === "string" && record.service.trim().length > 0 &&
    typeof record.region === "string" && record.region.trim().length > 0 &&
    typeof record.requests === "number" && Number.isFinite(record.requests) &&
    typeof record.errors === "number" && Number.isFinite(record.errors) &&
    typeof record.cost_usd === "number" && Number.isFinite(record.cost_usd) &&
    (record.p95_ms === null ||
      (typeof record.p95_ms === "number" && Number.isFinite(record.p95_ms)))
  );
}

export async function loadUsageData(): Promise<UsageRecord[]> {
  const contents = await readFile(dataFile, "utf8");
  const parsed: unknown = JSON.parse(contents);

  if (!Array.isArray(parsed)) {
    throw new Error(INVALID_USAGE_DATA_STRUCTURE_ERROR);
  }

  const records: UsageRecord[] = [];

  for (const [index, record] of parsed.entries()) {
    if (!isUsageRecord(record)) {
      throw new Error(INVALID_USAGE_RECORD_ERROR(index));
    }

    records.push(record);
  }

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



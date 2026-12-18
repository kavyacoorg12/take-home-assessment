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

export interface UsageDataLoadResult {
  records: UsageRecord[];
  duplicateRecordsRemoved: number;
}

const dataFile = resolve(__dirname, "../../service-usage.json");

function isIsoCalendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
}

function isUsageRecord(value: unknown): value is UsageRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    isIsoCalendarDate(record.date) &&
    typeof record.service === "string" && record.service.trim().length > 0 &&
    typeof record.region === "string" && record.region.trim().length > 0 &&
    typeof record.requests === "number" && Number.isInteger(record.requests) && record.requests >= 0 &&
    typeof record.errors === "number" && Number.isInteger(record.errors) && record.errors >= 0 &&
    typeof record.cost_usd === "number" && Number.isFinite(record.cost_usd) &&
    (record.p95_ms === null ||
      (typeof record.p95_ms === "number" && Number.isFinite(record.p95_ms) && record.p95_ms >= 0))
  );
}

export function parseUsageData(parsed: unknown): UsageDataLoadResult {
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

  return {
    records: Array.from(uniqueRecords.values()),
    duplicateRecordsRemoved: records.length - uniqueRecords.size,
  };
}

export async function loadUsageData(): Promise<UsageDataLoadResult> {
  const contents = await readFile(dataFile, "utf8");
  const parsed: unknown = JSON.parse(contents);

  return parseUsageData(parsed);
}



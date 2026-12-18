import {
  INVALID_USAGE_LIMIT_QUERY_ERROR,
  INVALID_USAGE_PAGE_QUERY_ERROR,
  INVALID_USAGE_SERVICE_QUERY_ERROR,
} from "../constants/error-messages";

export interface UsageQueryParameters {
  service?: unknown;
  page?: unknown;
  limit?: unknown;
}

interface ValidUsageQuery {
  valid: true;
  service: string | undefined;
  page: number;
  limit: number;
}

interface InvalidUsageQuery {
  valid: false;
  message: string;
}

type UsageQueryValidationResult = ValidUsageQuery | InvalidUsageQuery;

function parsePositiveInteger(value: unknown): number | undefined {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    return undefined;
  }

  const parsedValue = Number(value);
  return Number.isSafeInteger(parsedValue) && parsedValue > 0
    ? parsedValue
    : undefined;
}

export function validateUsageQuery(
  query: UsageQueryParameters,
): UsageQueryValidationResult {
  if (
    query.service !== undefined
    && (typeof query.service !== "string" || query.service.trim().length === 0)
  ) {
    return {
      valid: false,
      message: INVALID_USAGE_SERVICE_QUERY_ERROR,
    };
  }

  const page = query.page === undefined ? 1 : parsePositiveInteger(query.page);
  if (page === undefined) {
    return {
      valid: false,
      message: INVALID_USAGE_PAGE_QUERY_ERROR,
    };
  }

  const limit = query.limit === undefined ? 10 : parsePositiveInteger(query.limit);
  if (limit === undefined) {
    return {
      valid: false,
      message: INVALID_USAGE_LIMIT_QUERY_ERROR,
    };
  }

  return {
    valid: true,
    service: typeof query.service === "string" ? query.service : undefined,
    page,
    limit,
  };
}

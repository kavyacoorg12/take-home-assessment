export const USAGE_DATA_LOAD_ERROR = "Failed to load usage data";
export const INVALID_USAGE_DATA_STRUCTURE_ERROR = "Invalid usage data: expected a JSON array.";
export const INVALID_USAGE_RECORD_ERROR = (index: number): string =>
  `Invalid usage data: record at index ${index} does not match the expected fields and types.`;


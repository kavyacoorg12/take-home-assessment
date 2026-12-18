import axios from "axios";
import type { UsageApiResponse } from "../types";

interface UsageQueryParameters {
  service?: string;
  page: number;
  limit: number;
}

export async function fetchUsageData(
  params: UsageQueryParameters,
  signal?: AbortSignal,
): Promise<UsageApiResponse> {
  const response = await axios.get<UsageApiResponse>("/api/usage", {
    params,
    signal,
  });

  return response.data;
}

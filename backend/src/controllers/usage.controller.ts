import type { RequestHandler } from "express";
import { USAGE_DATA_LOAD_ERROR } from "../constants/error-messages";
import { USAGE_DATA_RETRIEVED_SUCCESSFULLY } from "../constants/success-messages";
import { HttpStatusCode } from "../constants/status-codes";
import type { UsageApiResponse, UsageInterface } from "../services/usage.service.interface";

function parsePositiveInteger(value: unknown, fallback: number): number {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    return fallback;
  }

  const parsedValue = Number(value);
  return Number.isSafeInteger(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}

export class UsageController {
  constructor(private readonly _usageService: UsageInterface) {}

  readonly getUsage: RequestHandler = async (request, response) => {
    try {
      const service = typeof request.query.service === "string"
        ? request.query.service
        : undefined;
      const page = parsePositiveInteger(request.query.page, 1);
      const limit = parsePositiveInteger(request.query.limit, 10);
      const data = await this._usageService.getUsageData(service, page, limit);

      const usageResponse: UsageApiResponse = {
        success: true,
        message: USAGE_DATA_RETRIEVED_SUCCESSFULLY,
        data,
      };

      response.status(HttpStatusCode.Ok).json(usageResponse);
    } catch (error) {
      console.error(`${USAGE_DATA_LOAD_ERROR}:`, error);
      const errorResponse: UsageApiResponse = {
        success: false,
        message: USAGE_DATA_LOAD_ERROR,
        data: null,
      };

      response.status(HttpStatusCode.InternalServerError).json(errorResponse);
    }
  };
}

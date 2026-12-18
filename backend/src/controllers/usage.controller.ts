import type { RequestHandler } from "express";
import { USAGE_DATA_LOAD_ERROR } from "../constants/error-messages";
import { USAGE_DATA_RETRIEVED_SUCCESSFULLY } from "../constants/success-messages";
import { HttpStatusCode } from "../constants/status-codes";
import type { UsageApiResponse, UsageInterface } from "../services/usage.service.interface";

export class UsageController {
  constructor(private readonly _usageService: UsageInterface) {}

  readonly getUsage: RequestHandler = async (request, response) => {
    try {
      const service = typeof request.query.service === "string"
        ? request.query.service
        : undefined;
      const data = await this._usageService.getUsageData(service);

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

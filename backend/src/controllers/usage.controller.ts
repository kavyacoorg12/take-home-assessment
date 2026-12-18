import type { RequestHandler } from "express";
import { USAGE_DATA_LOAD_ERROR } from "../constants/error-messages";
import { USAGE_DATA_RETRIEVED_SUCCESSFULLY } from "../constants/success-messages";
import { HttpStatusCode } from "../constants/status-codes";
import type { UsageApiResponse, UsageInterface } from "../services/usage.service.interface";
import { validateUsageQuery } from "../utils/usageQueryValidator";

export class UsageController {
  constructor(private readonly _usageService: UsageInterface) {}

  readonly getUsage: RequestHandler = async (request, response) => {
    try {
      const queryValidation = validateUsageQuery(request.query);
      if (!queryValidation.valid) {
        const errorResponse: UsageApiResponse = {
          success: false,
          message: queryValidation.message,
          data: null,
        };

        response.status(HttpStatusCode.BadRequest).json(errorResponse);
        return;
      }

      const data = await this._usageService.getUsageData(
        queryValidation.service,
        queryValidation.page,
        queryValidation.limit,
      );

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

import type { RequestHandler } from "express";
import { USAGE_DATA_LOAD_ERROR } from "../constants/error-messages";
import { HttpStatusCode } from "../constants/status-codes";
import type { UsageServiceInterface } from "../services/usageService.interface";

export class UsageController {
  constructor(private readonly usageService: UsageServiceInterface) {}

  readonly getUsage: RequestHandler = async (request, response) => {
    try {
      const service = typeof request.query.service === "string"
        ? request.query.service
        : undefined;
      const usageResponse = await this.usageService.getUsageData(service);

      response.json(usageResponse);
    } catch (error) {
      console.error(`${USAGE_DATA_LOAD_ERROR}:`, error);
      response.status(HttpStatusCode.InternalServerError).json({ error: USAGE_DATA_LOAD_ERROR });
    }
  };
}

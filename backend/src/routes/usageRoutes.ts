import { Router } from "express";
import { loadUsageData } from "../data/loadUsageData.js";
import { calculateUsageMetrics } from "../services/usageService.js";
import { USAGE_DATA_LOAD_ERROR } from "../constants/error-messages.js";
import { INTERNAL_SERVER_ERROR_STATUS } from "../constants/status-codes.js";

const usageRoutes = Router();

usageRoutes.get("/", async (request, response) => {
  try {
    const records = await loadUsageData();
    const service = request.query.service;
    const filteredRecords = typeof service === "string"
      ? records.filter((record) => record.service.toLowerCase() === service.toLowerCase())
      : records;

    const metrics = calculateUsageMetrics(filteredRecords);
    response.json({ records: filteredRecords, metrics });
  } catch (error) {
    console.error(`${USAGE_DATA_LOAD_ERROR}:`, error);
    response.status(INTERNAL_SERVER_ERROR_STATUS).json({ error: USAGE_DATA_LOAD_ERROR });
  }
});

export default usageRoutes;






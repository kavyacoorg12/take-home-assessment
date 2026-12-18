import { Router } from "express";
import { loadUsageData } from "../data/loadUsageData.js";
import { USAGE_DATA_LOAD_ERROR } from "../constants/error-messages.js";
import { INTERNAL_SERVER_ERROR_STATUS } from "../constants/status-codes.js";

const usageRoutes = Router();

usageRoutes.get("/", async (_request, response) => {
  try {
    const records = await loadUsageData();
    response.json(records);
  } catch (error) {
    console.error(`${USAGE_DATA_LOAD_ERROR}:`, error);
    response.status(INTERNAL_SERVER_ERROR_STATUS).json({ error: USAGE_DATA_LOAD_ERROR });
  }
});

export default usageRoutes;




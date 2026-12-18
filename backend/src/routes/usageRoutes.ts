import { Router } from "express";
import { UsageController } from "../controllers/usageController";
import { UsageService } from "../services/usageService";

const usageRoutes = Router();
const usageController = new UsageController(new UsageService());

usageRoutes.get("/", usageController.getUsage);

export default usageRoutes;

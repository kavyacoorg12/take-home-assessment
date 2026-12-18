import { Router } from "express";
import { UsageController } from "../controllers/usage.controller";
import { UsageService } from "../services/usage.service";

const usageRoutes = Router();
const usageController = new UsageController(new UsageService());

usageRoutes.get("/", usageController.getUsage);

export default usageRoutes;

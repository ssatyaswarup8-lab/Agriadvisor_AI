import express from "express";
import { getFarmAIInsights, getOverviewAIInsights } from "../controllers/aiAnalyticsController.js";
import { protect } from "../middleware/authMiddleware.js";
import { rateLimit } from "../middleware/rateLimiter.js";

const router = express.Router();

router.use(protect);
router.get("/farm/:farmId", rateLimit(10, 60_000), getFarmAIInsights);
router.get("/overview", rateLimit(10, 60_000), getOverviewAIInsights);

export default router;
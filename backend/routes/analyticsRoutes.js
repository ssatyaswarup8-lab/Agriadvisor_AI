import express from "express";
import {
  getFarmAnalytics,
  getOverviewAnalytics,
  getFarmDeepAnalytics,
} from "../controllers/analyticsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/overview", getOverviewAnalytics);
router.get("/farm/:farmId", getFarmAnalytics);
router.get("/farm/:farmId/deep", getFarmDeepAnalytics);

export default router;
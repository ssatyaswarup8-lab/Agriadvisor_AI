import express from "express";
import {
  getRecommendationHistory,
  getRecommendationById,
  updateRecommendationStatus,
} from "../controllers/recommendationHistoryController.js";
import { generateRecommendation } from "../controllers/recommendationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.post("/generate/:farmId", generateRecommendation);
router.get("/:farmId", getRecommendationHistory);
router.get("/entry/:id", getRecommendationById);
router.patch("/entry/:id/status", updateRecommendationStatus);

export default router;
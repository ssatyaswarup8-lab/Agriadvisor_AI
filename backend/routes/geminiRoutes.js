import express from "express";

import {
  generateExplanation,
  askFarmerQuestion,
  chatWithGemini,
  checkGeminiHealth,
} from "../controllers/geminiController.js";

import { protect } from "../middleware/authMiddleware.js";
import { rateLimit } from "../middleware/rateLimiter.js";

const router = express.Router();

router.get("/health", protect, checkGeminiHealth);

router.use(protect);

router.post(
  "/explain/:recommendationId",
  rateLimit(15, 60_000),
  generateExplanation
);

router.post(
  "/ask/:farmId",
  rateLimit(20, 60_000),
  askFarmerQuestion
);

router.post(
  "/chat",
  rateLimit(20, 60_000),
  chatWithGemini
);

export default router;
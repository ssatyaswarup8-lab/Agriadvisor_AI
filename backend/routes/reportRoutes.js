import express from "express";
import { downloadRecommendationPDF, emailRecommendationPDF } from "../controllers/reportController.js";
import { protect } from "../middleware/authMiddleware.js";
import { rateLimit } from "../middleware/rateLimiter.js";

const router = express.Router();

router.use(protect);
router.get("/recommendation/:id/pdf", downloadRecommendationPDF);
router.post("/recommendation/:id/email", rateLimit(5, 60_000), emailRecommendationPDF);

export default router;
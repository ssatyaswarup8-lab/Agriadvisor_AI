import express from "express";
import { exportCropHistoryCSV, exportRecommendationsCSV } from "../controllers/exportController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/crop-history/:farmId", exportCropHistoryCSV);
router.get("/recommendations/:farmId", exportRecommendationsCSV);

export default router;
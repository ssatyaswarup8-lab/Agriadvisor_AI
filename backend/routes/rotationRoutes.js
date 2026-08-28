import express from "express";
import { generateRotationPlan } from "../controllers/rotationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.post("/generate/:recommendationId", generateRotationPlan);

export default router;
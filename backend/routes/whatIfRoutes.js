import express from "express";
import { runWhatIfSimulation } from "../controllers/whatIfController.js";
import { protect } from "../middleware/authMiddleware.js";
import { rateLimit } from "../middleware/rateLimiter.js";

const router = express.Router();

router.use(protect);
router.post("/:farmId", rateLimit(20, 60_000), runWhatIfSimulation);

export default router;
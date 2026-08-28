import express from "express";
import { getFarmWeather, getFarmWeatherHistory } from "../controllers/weatherController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/:farmId", getFarmWeather);
router.get("/:farmId/history", getFarmWeatherHistory);

export default router;

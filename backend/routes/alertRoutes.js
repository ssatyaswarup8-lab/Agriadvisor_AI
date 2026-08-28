import express from "express";
import { getFarmAlerts } from "../controllers/alertController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/:farmId", getFarmAlerts);

export default router;


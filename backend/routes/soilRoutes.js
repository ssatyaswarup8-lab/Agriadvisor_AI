import express from "express";
import { addSoilRecord, getSoilHistory } from "../controllers/soilController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/:farmId").post(addSoilRecord).get(getSoilHistory);

export default router;
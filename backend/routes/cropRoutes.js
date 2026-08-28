import express from "express";
import {
  getAllCrops,
  getCropByName,
  seedCropDatabase,
  addCrop,
} from "../controllers/cropDatabaseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public read access to knowledge base could be allowed; kept protected for consistency
router.get("/", protect, getAllCrops);
router.get("/:name", protect, getCropByName);
router.post("/seed", protect, seedCropDatabase);
router.post("/", protect, addCrop);

export default router;
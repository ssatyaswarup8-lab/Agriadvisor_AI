import express from "express";

import {
  addCropHistory,
  getCropHistory,
  updateCropHistory,
  deleteCropHistory,
} from "../controllers/cropHistoryController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router
  .route("/:farmId")
  .post(addCropHistory)
  .get(getCropHistory);

router
  .route("/entry/:id")
  .put(updateCropHistory)
  .delete(deleteCropHistory);

export default router;
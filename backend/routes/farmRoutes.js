import express from "express";

import {
  createFarm,
  getFarms,
  getFarmById,
  updateFarm,
  deleteFarm,
} from "../controllers/farmController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .post(createFarm)
  .get(getFarms);

router
  .route("/:id")
  .get(getFarmById)
  .put(updateFarm)
  .delete(deleteFarm);

export default router;
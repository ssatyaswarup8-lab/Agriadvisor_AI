import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { registerUser, loginUser, getProfile, updatePreferredLanguage } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.put("/language", protect, updatePreferredLanguage);

export default router;
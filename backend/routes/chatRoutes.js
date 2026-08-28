import express from "express";
import {
  getChatSessions,
  getChatSession,
  sendChatMessage,
  deleteChatSession,
} from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";
import { rateLimit } from "../middleware/rateLimiter.js";

const router = express.Router();

router.use(protect);
router.get("/:farmId", getChatSessions);
router.get("/session/:id", getChatSession);
router.post("/:farmId/message", rateLimit(30, 60_000), sendChatMessage);
router.delete("/session/:id", deleteChatSession);

export default router;
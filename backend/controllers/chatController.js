import ChatSession from "../models/ChatSession.js";
import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";
import { continueChatConversation } from "../services/geminiService.js";

// @desc Get all chat sessions for a farm
// @route GET /api/chat/:farmId
export const getChatSessions = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const sessions = await ChatSession.find({ farm: farm._id }).sort({ updatedAt: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get a single chat session (with full history)
// @route GET /api/chat/session/:id
export const getChatSession = async (req, res) => {
  try {
    const session = await ChatSession.findOne({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Chat session not found" });
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Send a message in a chat session (creates session if none provided)
// @route POST /api/chat/:farmId/message
// body: { sessionId?, question, language? }
export const sendChatMessage = async (req, res) => {
  try {
    const { sessionId, question, language } = req.body;
    if (!question) return res.status(400).json({ message: "Question is required" });

    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    let session;
    if (sessionId) {
      session = await ChatSession.findOne({ _id: sessionId, user: req.user._id, farm: farm._id });
      if (!session) return res.status(404).json({ message: "Chat session not found" });
    } else {
      session = await ChatSession.create({
        user: req.user._id,
        farm: farm._id,
        title: question.slice(0, 50),
        messages: [],
      });
    }

    const soilRecord = await SoilRecord.findOne({ farm: farm._id }).sort({ createdAt: -1 });

    const answer = await continueChatConversation({
      history: session.messages,
      question,
      farmContext: {
        farmName: farm.farmName,
        farmSize: farm.farmSize,
        waterAvailability: farm.waterAvailability,
        soilType: soilRecord?.soilType,
        pH: soilRecord?.pH,
        previousCrop: farm.previousCrop,
      },
      language: language || req.user.preferredLanguage || "en",
    });

    session.messages.push({ role: "user", text: question });
    session.messages.push({ role: "ai", text: answer });
    await session.save();

    res.json({ sessionId: session._id, answer, messages: session.messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete a chat session
// @route DELETE /api/chat/session/:id
export const deleteChatSession = async (req, res) => {
  try {
    const session = await ChatSession.findOne({ _id: req.params.id, user: req.user._id });
    if (!session) return res.status(404).json({ message: "Chat session not found" });
    await session.deleteOne();
    res.json({ message: "Chat session deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
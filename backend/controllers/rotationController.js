import Recommendation from "../models/Recommendation.js";
import Farm from "../models/Farm.js";
import CropDatabase from "../models/CropDatabase.js";
import CropHistory from "../models/CropHistory.js";
import { buildRotationSequence } from "../services/rotationEngine.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc Generate rotation plan for a recommendation and get Gemini's narrative explanation
// @route POST /api/rotation/generate/:recommendationId
export const generateRotationPlan = async (req, res) => {
  try {
    const rec = await Recommendation.findOne({ _id: req.params.recommendationId, user: req.user._id });
    if (!rec) return res.status(404).json({ message: "Recommendation not found" });

    const farm = await Farm.findById(rec.farm);
    const allCrops = await CropDatabase.find();
    const cropHistory = await CropHistory.find({ farm: farm._id });

    const topCrop = allCrops.find((c) => c.cropName === rec.recommendedCrop);
    if (!topCrop) return res.status(400).json({ message: "Recommended crop not found in knowledge base" });

    const sequence = buildRotationSequence(topCrop, allCrops, cropHistory, 3);

    // Gemini narrates the rotation plan in farmer-friendly language
    const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-1.5-flash" });
    const prompt = `
You are an agricultural advisor. A rotation engine has computed this 3-season crop rotation sequence based on soil health and pest-cycle rules:

${JSON.stringify(sequence, null, 2)}

Write a short, farmer-friendly paragraph (3-5 sentences) explaining the logic of this rotation plan and why following this sequence benefits the farm long-term. Respond with plain text only.
`;
    const result = await model.generateContent(prompt);
    const narrative = result.response.text().trim();

    rec.rotationPlan = sequence.map((s) => `${s.season}: ${s.cropName} — ${s.reason}`);
    await rec.save();

    res.json({ sequence, narrative, recommendation: rec });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
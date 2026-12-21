// backend/src/controllers/geminiController.js

import Recommendation from "../models/Recommendation.js";
import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";

import {
  explainRecommendation,
  answerFarmerQuestion,
  chatWithGemini as generateChatResponse,
  testGeminiConnection,
} from "../services/geminiService.js";


// ============================================================
// GENERATE AI EXPLANATION
// POST /api/gemini/explain/:recommendationId
// ============================================================

export const generateExplanation = async (req, res) => {
  try {
    const rec = await Recommendation.findOne({
      _id: req.params.recommendationId,
      user: req.user._id,
    });

    if (!rec) {
      return res.status(404).json({
        message: "Recommendation not found",
      });
    }

    const farm = await Farm.findById(rec.farm);

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    const language =
      req.body.language ||
      req.user.preferredLanguage ||
      "en";

    const aiResult = await explainRecommendation({
      farmContext: {
        farmName: farm.farmName,
        farmSize: farm.farmSize,
        ...rec.inputsSnapshot,
      },
      rankings: rec.rankings,
      recommendedCrop: rec.recommendedCrop,
      language,
    });

    rec.aiExplanation = aiResult.explanation;
    rec.risks = aiResult.risks;

    await rec.save();

    return res.json({
      recommendation: rec,
      actionPlan: aiResult.actionPlan,
      language,
    });

  } catch (error) {
    console.error(
      "generateExplanation error:",
      error.message
    );

    return res.status(500).json({
      message:
        error.message ||
        "Failed to generate AI explanation",
    });
  }
};


// ============================================================
// ASK FARMER QUESTION
// POST /api/gemini/ask/:farmId
// ============================================================

export const askFarmerQuestion = async (req, res) => {
  try {
    const { question, language } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    const farm = await Farm.findOne({
      _id: req.params.farmId,
      user: req.user._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    const soilRecord = await SoilRecord.findOne({
      farm: farm._id,
    }).sort({ createdAt: -1 });

    const recentRecommendation =
      await Recommendation.findOne({
        farm: farm._id,
      }).sort({ createdAt: -1 });

    const answer = await answerFarmerQuestion({
      question: question.trim(),

      farmContext: {
        farmName: farm.farmName,
        farmSize: farm.farmSize,
        waterAvailability: farm.waterAvailability,
        soilType: soilRecord?.soilType,
        pH: soilRecord?.pH,
        previousCrop: farm.previousCrop,
      },

      recentRecommendation: recentRecommendation
        ? {
            recommendedCrop:
              recentRecommendation.recommendedCrop,
            alternatives:
              recentRecommendation.alternatives,
          }
        : null,

      language:
        language ||
        req.user.preferredLanguage ||
        "en",
    });

    return res.json({
      question: question.trim(),
      answer,
    });

  } catch (error) {
    console.error(
      "askFarmerQuestion error:",
      error.message
    );

    return res.status(500).json({
      message:
        error.message ||
        "Failed to get AI answer",
    });
  }
};


// ============================================================
// GENERAL AI CHAT ASSISTANT
// POST /api/gemini/chat
// ============================================================

export const chatWithGemini = async (req, res) => {
  try {
    const {
      message,
      history = [],
      language,
    } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Message is required",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message:
          "GEMINI_API_KEY is not configured in backend .env",
      });
    }

    // Get user's latest farm
    const farm = await Farm.findOne({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    let farmContext = {};

    // Get farm information if available
    if (farm) {
      const soilRecord = await SoilRecord.findOne({
        farm: farm._id,
      }).sort({ createdAt: -1 });

      farmContext = {
        farmName: farm.farmName,
        farmSize: farm.farmSize,
        waterAvailability: farm.waterAvailability,
        soilType: soilRecord?.soilType,
        pH: soilRecord?.pH,
        previousCrop: farm.previousCrop,
      };
    }

    // Get latest recommendation
    let recentRecommendation = null;

    if (farm) {
      const recommendation =
        await Recommendation.findOne({
          farm: farm._id,
        }).sort({ createdAt: -1 });

      if (recommendation) {
        recentRecommendation = {
          recommendedCrop:
            recommendation.recommendedCrop,
          alternatives:
            recommendation.alternatives,
        };
      }
    }

    // Call Gemini chat service
    const answer = await generateChatResponse({
      message: message.trim(),
      history: Array.isArray(history)
        ? history
        : [],
      farmContext,
      recentRecommendation,
      language:
        language ||
        req.user.preferredLanguage ||
        "en",
    });

    return res.status(200).json({
      success: true,
      reply: answer,
    });

  } catch (error) {
    console.error(
      "chatWithGemini error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Gemini AI assistant is currently unavailable.",
    });
  }
};


// ============================================================
// GEMINI HEALTH CHECK
// GET /api/gemini/health
// ============================================================

export const checkGeminiHealth = async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        status: "error",
        message:
          "GEMINI_API_KEY is not set in environment variables",
      });
    }

    const reply = await testGeminiConnection();

    return res.json({
      status: "ok",
      message: reply,
      model:
        process.env.GEMINI_MODEL ||
        "gemini-3.8-flash",
    });

  } catch (error) {
    console.error(
      "Gemini health error:",
      error.message
    );

    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
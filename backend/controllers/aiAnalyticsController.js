import Farm from "../models/Farm.js";
import CropHistory from "../models/CropHistory.js";
import Recommendation from "../models/Recommendation.js";
import { computeCropPerformanceStats, computeRecommendationStats } from "../services/analyticsService.js";
import { generateAnalyticsInsights, generateMultiFarmInsights } from "../services/aiAnalyticsService.js";

// @desc Get AI-generated narrative insights for a single farm's analytics
// @route GET /api/ai-analytics/farm/:farmId
export const getFarmAIInsights = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const cropHistory = await CropHistory.find({ farm: farm._id });
    const recommendations = await Recommendation.find({ farm: farm._id });

    const cropPerformance = computeCropPerformanceStats(cropHistory);
    const recommendationStats = computeRecommendationStats(recommendations);

    const insights = await generateAnalyticsInsights({
      farmContext: {
        farmName: farm.farmName,
        farmSize: farm.farmSize,
        waterAvailability: farm.waterAvailability,
      },
      cropPerformance,
      recommendationStats,
    });

    res.json({
      cropPerformance,
      recommendationStats,
      insights,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get AI-generated insights comparing all of the farmer's farms
// @route GET /api/ai-analytics/overview
export const getOverviewAIInsights = async (req, res) => {
  try {
    const farms = await Farm.find({ user: req.user._id });

    if (!farms.length) {
      return res.status(400).json({ message: "No farms found for this farmer" });
    }

    const farmsSummary = await Promise.all(
      farms.map(async (farm) => {
        const cropHistory = await CropHistory.find({ farm: farm._id });
        const recommendations = await Recommendation.find({ farm: farm._id });
        return {
          farmName: farm.farmName,
          farmSize: farm.farmSize,
          cropPerformance: computeCropPerformanceStats(cropHistory),
          recommendationStats: computeRecommendationStats(recommendations),
        };
      })
    );

    const insights = await generateMultiFarmInsights({ farmsSummary });

    res.json({ farmsSummary, insights });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
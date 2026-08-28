import Farm from "../models/Farm.js";
import CropHistory from "../models/CropHistory.js";
import Recommendation from "../models/Recommendation.js";
import {
  computeCropPerformanceStats,
  computeRecommendationStats,
  computeYieldTrend,
  computeSeasonDistribution,
  computeScoreTrend,
  computeIssueFrequency,
} from "../services/analyticsService.js";

// @desc Get analytics summary for a single farm
// @route GET /api/analytics/farm/:farmId
export const getFarmAnalytics = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const cropHistory = await CropHistory.find({ farm: farm._id });
    const recommendations = await Recommendation.find({ farm: farm._id });

    res.json({
      cropPerformance: computeCropPerformanceStats(cropHistory),
      recommendationStats: computeRecommendationStats(recommendations),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get overall analytics across all of the farmer's farms
// @route GET /api/analytics/overview
export const getOverviewAnalytics = async (req, res) => {
  try {
    const farms = await Farm.find({ user: req.user._id });
    const farmIds = farms.map((f) => f._id);

    const cropHistory = await CropHistory.find({ farm: { $in: farmIds } });
    const recommendations = await Recommendation.find({ user: req.user._id });

    res.json({
      totalFarms: farms.length,
      totalFarmSize: farms.reduce((sum, f) => sum + f.farmSize, 0),
      cropPerformance: computeCropPerformanceStats(cropHistory),
      recommendationStats: computeRecommendationStats(recommendations),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get deep analytics (trends, distributions) for a single farm
// @route GET /api/analytics/farm/:farmId/deep
export const getFarmDeepAnalytics = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const cropHistory = await CropHistory.find({ farm: farm._id });
    const recommendations = await Recommendation.find({ farm: farm._id });

    res.json({
      yieldTrend: computeYieldTrend(cropHistory),
      seasonDistribution: computeSeasonDistribution(cropHistory),
      scoreTrend: computeScoreTrend(recommendations),
      issueFrequency: computeIssueFrequency(cropHistory),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

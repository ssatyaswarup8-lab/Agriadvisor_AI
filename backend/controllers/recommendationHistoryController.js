import Recommendation from "../models/Recommendation.js";
import Farm from "../models/Farm.js";

// @desc Get all recommendations for a farm (history/analytics)
// @route GET /api/recommendations/:farmId
export const getRecommendationHistory = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const recs = await Recommendation.find({ farm: farm._id }).sort({ createdAt: -1 });
    res.json(recs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get single recommendation
// @route GET /api/recommendations/entry/:id
export const getRecommendationById = async (req, res) => {
  try {
    const rec = await Recommendation.findOne({ _id: req.params.id, user: req.user._id });
    if (!rec) return res.status(404).json({ message: "Recommendation not found" });
    res.json(rec);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update recommendation status (Accepted/Rejected)
// @route PATCH /api/recommendations/entry/:id/status
export const updateRecommendationStatus = async (req, res) => {
  try {
    const rec = await Recommendation.findOne({ _id: req.params.id, user: req.user._id });
    if (!rec) return res.status(404).json({ message: "Recommendation not found" });

    rec.status = req.body.status;
    await rec.save();
    res.json(rec);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
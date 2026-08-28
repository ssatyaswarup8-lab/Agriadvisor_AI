import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";
import CropHistory from "../models/CropHistory.js";
import CropDatabase from "../models/CropDatabase.js";
import Recommendation from "../models/Recommendation.js";
import { getCurrentAndForecast } from "../services/weatherService.js";
import { rankCrops, inferSeasonFromDate } from "../services/recommendationEngine.js";

// @desc Generate a new crop recommendation for a farm
// @route POST /api/recommendations/generate/:farmId
export const generateRecommendation = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const soilRecord = await SoilRecord.findOne({ farm: farm._id }).sort({ createdAt: -1 });
    if (!soilRecord) {
      return res.status(400).json({ message: "Add a soil record before generating a recommendation" });
    }

    const { lat, lng } = farm.location || {};
    if (!lat || !lng) {
      return res.status(400).json({ message: "Farm location coordinates required for weather evidence" });
    }

    const weather = await getCurrentAndForecast(lat, lng);
    const avgForecastTemp =
      weather.forecast.reduce((sum, d) => sum + (d.tempMax + d.tempMin) / 2, 0) / weather.forecast.length;

    const cropHistory = await CropHistory.find({ farm: farm._id });
    const allCrops = await CropDatabase.find();

    if (!allCrops.length) {
      return res.status(400).json({ message: "Crop knowledge base is empty. Seed it first." });
    }

    const currentSeason = req.body.season || inferSeasonFromDate();

    const context = {
      farmSoilType: soilRecord.soilType,
      farmPH: soilRecord.pH,
      avgForecastTemp,
      farmWaterAvailability: farm.waterAvailability,
      currentSeason,
      previousCrop: farm.previousCrop,
      cropHistory,
    };

    const rankings = rankCrops(allCrops, context);
    const recommendedCrop = rankings[0]?.cropName;
    const alternatives = rankings.slice(1, 4).map((r) => r.cropName);

    const recommendation = await Recommendation.create({
      farm: farm._id,
      user: req.user._id,
      inputsSnapshot: {
        soilType: soilRecord.soilType,
        pH: soilRecord.pH,
        waterAvailability: farm.waterAvailability,
        previousCrop: farm.previousCrop,
        season: currentSeason,
        weatherSummary: `Avg forecast temp ${avgForecastTemp.toFixed(1)}°C`,
      },
      rankings,
      recommendedCrop,
      alternatives,
    });

    res.status(201).json(recommendation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
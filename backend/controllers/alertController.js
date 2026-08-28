import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";
import CropDatabase from "../models/CropDatabase.js";
import Recommendation from "../models/Recommendation.js";
import { getCurrentAndForecast } from "../services/weatherService.js";
import { detectWeatherRisks, detectCropSpecificRisks } from "../services/riskAlertService.js";

// @desc Get all active alerts for a farm (weather + crop-specific)
// @route GET /api/alerts/:farmId
export const getFarmAlerts = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const { lat, lng } = farm.location || {};
    if (!lat || !lng) return res.status(400).json({ message: "Farm location coordinates required" });

    const weather = await getCurrentAndForecast(lat, lng);
    const weatherAlerts = detectWeatherRisks(weather.forecast);

    const soilRecord = await SoilRecord.findOne({ farm: farm._id }).sort({ createdAt: -1 });
    const latestRec = await Recommendation.findOne({ farm: farm._id }).sort({ createdAt: -1 });

    let cropAlerts = [];
    if (latestRec?.recommendedCrop) {
      const crop = await CropDatabase.findOne({ cropName: latestRec.recommendedCrop });
      if (crop) {
        cropAlerts = detectCropSpecificRisks(crop, weather.forecast, soilRecord);
      }
    }

    res.json({
      weatherAlerts,
      cropAlerts,
      totalAlerts: weatherAlerts.length + cropAlerts.length,
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
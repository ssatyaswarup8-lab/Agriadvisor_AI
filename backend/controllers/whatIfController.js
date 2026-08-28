import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";
import CropDatabase from "../models/CropDatabase.js";
import CropHistory from "../models/CropHistory.js";
import { rankCrops, inferSeasonFromDate } from "../services/recommendationEngine.js";
import { explainWhatIf } from "../services/geminiService.js";

// @desc Simulate how changing one input affects crop ranking (no persistence)
// @route POST /api/whatif/:farmId
// body: { soilType?, pH?, waterAvailability?, previousCrop?, season?, avgForecastTemp? }
export const runWhatIfSimulation = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const soilRecord = await SoilRecord.findOne({ farm: farm._id }).sort({ createdAt: -1 });
    if (!soilRecord) return res.status(400).json({ message: "Add a soil record first" });

    const cropHistory = await CropHistory.find({ farm: farm._id });
    const allCrops = await CropDatabase.find();
    if (!allCrops.length) return res.status(400).json({ message: "Crop knowledge base is empty" });

    // --- Baseline (actual) context ---
    const baselineContext = {
      farmSoilType: soilRecord.soilType,
      farmPH: soilRecord.pH,
      avgForecastTemp: req.body.baselineAvgTemp ?? 28, // fallback if not supplied by client
      farmWaterAvailability: farm.waterAvailability,
      currentSeason: inferSeasonFromDate(),
      previousCrop: farm.previousCrop,
      cropHistory,
    };

    // --- Simulated (what-if) context — override only supplied fields ---
    const simulatedContext = {
      ...baselineContext,
      farmSoilType: req.body.soilType ?? baselineContext.farmSoilType,
      farmPH: req.body.pH !== undefined ? Number(req.body.pH) : baselineContext.farmPH,
      avgForecastTemp: req.body.avgForecastTemp !== undefined ? Number(req.body.avgForecastTemp) : baselineContext.avgForecastTemp,
      farmWaterAvailability: req.body.waterAvailability ?? baselineContext.farmWaterAvailability,
      currentSeason: req.body.season ?? baselineContext.currentSeason,
      previousCrop: req.body.previousCrop ?? baselineContext.previousCrop,
    };

    const baselineRankings = rankCrops(allCrops, baselineContext);
    const simulatedRankings = rankCrops(allCrops, simulatedContext);

    const originalTop = baselineRankings[0]?.cropName;
    const newTop = simulatedRankings[0]?.cropName;

    let narrative = "";
    try {
      narrative = await explainWhatIf({
        originalContext: baselineContext,
        changedContext: simulatedContext,
        originalTop,
        newRankings: simulatedRankings.slice(0, 3),
      });
    } catch (e) {
      narrative = `Changing the input shifted the top recommendation ${originalTop === newTop ? "did not change" : `from ${originalTop} to ${newTop}`}.`;
    }

    res.json({
      baseline: { context: baselineContext, rankings: baselineRankings.slice(0, 5) },
      simulated: { context: simulatedContext, rankings: simulatedRankings.slice(0, 5) },
      changed: originalTop !== newTop,
      narrative,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
import { WEIGHTS } from "../utils/scoringWeights.js";

// --- Individual scoring functions (each returns 0-100) ---

const scoreSoilCompatibility = (crop, farmSoilType, farmPH) => {
  let score = 0;

  // Soil type match
  if (crop.idealSoilTypes.includes(farmSoilType)) {
    score += 60;
  } else {
    score += 20; // partial credit — not ideal but not impossible
  }

  // pH match
  const { min, max } = crop.pHRange;
  if (farmPH >= min && farmPH <= max) {
    score += 40;
  } else {
    const distance = farmPH < min ? min - farmPH : farmPH - max;
    score += Math.max(0, 40 - distance * 15); // penalty scaling with distance
  }

  return Math.min(100, Math.round(score));
};

const scoreWeatherCompatibility = (crop, avgForecastTemp) => {
  const { min, max } = crop.idealTempRange;
  if (avgForecastTemp >= min && avgForecastTemp <= max) {
    return 100;
  }
  const distance = avgForecastTemp < min ? min - avgForecastTemp : avgForecastTemp - max;
  return Math.max(0, Math.round(100 - distance * 6));
};

const scoreWaterRequirement = (crop, farmWaterAvailability) => {
  const levels = { Low: 1, Medium: 2, High: 3 };
  const cropNeed = levels[crop.waterRequirement];
  const farmSupply = levels[farmWaterAvailability];

  if (cropNeed === farmSupply) return 100;
  if (farmSupply > cropNeed) return 80; // more water than needed — mildly wasteful, not harmful
  const gap = cropNeed - farmSupply;
  return Math.max(0, 100 - gap * 40); // insufficient water — significant penalty
};

const scoreSeasonCompatibility = (crop, currentSeason) => {
  return crop.growingSeasons.includes(currentSeason) ? 100 : 25;
};

const scoreRotationCompatibility = (crop, previousCrop) => {
  if (!previousCrop) return 70; // neutral if no history

  if (crop.rotationAvoidWith?.some((c) => c.toLowerCase() === previousCrop.toLowerCase())) {
    return 20;
  }
  if (crop.cropName.toLowerCase() === previousCrop.toLowerCase()) {
    return 15; // monocropping penalty
  }
  if (crop.rotationCompatibleWith?.some((c) => c.toLowerCase() === previousCrop.toLowerCase())) {
    return 100;
  }
  return 60; // neutral/unknown compatibility
};

const scoreHistoricalPerformance = (crop, cropHistoryForFarm) => {
  const pastEntries = cropHistoryForFarm.filter(
    (h) => h.cropName.toLowerCase() === crop.cropName.toLowerCase()
  );

  if (pastEntries.length === 0) return 60; // neutral — no data

  const ratingScores = { Poor: 20, "Below Average": 40, Average: 60, Good: 80, Excellent: 100 };
  const avg =
    pastEntries.reduce((sum, e) => sum + (ratingScores[e.performanceRating] ?? 60), 0) /
    pastEntries.length;

  return Math.round(avg);
};

// --- Main scoring function ---

export const scoreCrop = (crop, context) => {
  const { farmSoilType, farmPH, avgForecastTemp, farmWaterAvailability, currentSeason, previousCrop, cropHistory } = context;

  const breakdown = {
    soilCompatibility: scoreSoilCompatibility(crop, farmSoilType, farmPH),
    weatherCompatibility: scoreWeatherCompatibility(crop, avgForecastTemp),
    waterRequirement: scoreWaterRequirement(crop, farmWaterAvailability),
    seasonCompatibility: scoreSeasonCompatibility(crop, currentSeason),
    rotationCompatibility: scoreRotationCompatibility(crop, previousCrop),
    historicalPerformance: scoreHistoricalPerformance(crop, cropHistory),
  };

  const finalScore =
    breakdown.soilCompatibility * WEIGHTS.soilCompatibility +
    breakdown.weatherCompatibility * WEIGHTS.weatherCompatibility +
    breakdown.waterRequirement * WEIGHTS.waterRequirement +
    breakdown.seasonCompatibility * WEIGHTS.seasonCompatibility +
    breakdown.rotationCompatibility * WEIGHTS.rotationCompatibility +
    breakdown.historicalPerformance * WEIGHTS.historicalPerformance;

  return {
    cropName: crop.cropName,
    score: Math.round(finalScore),
    breakdown,
  };
};

// --- Rank all candidate crops ---

export const rankCrops = (crops, context) => {
  const scored = crops.map((crop) => scoreCrop(crop, context));
  return scored.sort((a, b) => b.score - a.score);
};

// --- Determine current season from month (India-centric heuristic) ---

export const inferSeasonFromDate = (date = new Date()) => {
  const month = date.getMonth() + 1; // 1-12
  if (month >= 6 && month <= 10) return "Kharif";
  if (month >= 11 || month <= 3) return "Rabi";
  return "Zaid"; // April-May
};
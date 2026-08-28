import { weatherCodeToText } from "./weatherService.js";

// Rule-based risk detection from forecast + crop + soil + farm data (deterministic, no AI)
export const detectWeatherRisks = (forecast) => {
  const alerts = [];

  const heavyRainDays = forecast.filter((d) => d.precipitation >= 40);
  if (heavyRainDays.length > 0) {
    alerts.push({
      type: "Heavy Rainfall",
      severity: "High",
      message: `Heavy rainfall (${heavyRainDays[0].precipitation}mm+) expected on ${heavyRainDays.map((d) => d.date).join(", ")}. Risk of waterlogging/flooding.`,
    });
  }

  const heatDays = forecast.filter((d) => d.tempMax >= 40);
  if (heatDays.length > 0) {
    alerts.push({
      type: "Extreme Heat",
      severity: "High",
      message: `Temperatures exceeding 40°C expected on ${heatDays.map((d) => d.date).join(", ")}. Risk of crop heat stress.`,
    });
  }

  const coldDays = forecast.filter((d) => d.tempMin <= 5);
  if (coldDays.length > 0) {
    alerts.push({
      type: "Frost Risk",
      severity: "Medium",
      message: `Low temperatures near ${Math.min(...coldDays.map((d) => d.tempMin))}°C expected. Frost damage possible for sensitive crops.`,
    });
  }

  const dryStretch = forecast.filter((d) => d.precipitation === 0);
  if (dryStretch.length >= 5) {
    alerts.push({
      type: "Dry Spell",
      severity: "Medium",
      message: `No rainfall expected for ${dryStretch.length} of the next ${forecast.length} days. Monitor soil moisture and irrigation needs.`,
    });
  }

  const stormDays = forecast.filter((d) => d.weatherCode === 95);
  if (stormDays.length > 0) {
    alerts.push({
      type: "Thunderstorm",
      severity: "High",
      message: `Thunderstorms expected on ${stormDays.map((d) => d.date).join(", ")}. Secure equipment and delay spraying operations.`,
    });
  }

  return alerts;
};

// Crop-specific risk cross-check using the crop's known common risks + current conditions
export const detectCropSpecificRisks = (crop, forecast, soilRecord) => {
  const risks = [];

  const avgTemp = forecast.reduce((s, d) => s + (d.tempMax + d.tempMin) / 2, 0) / forecast.length;

  if (avgTemp > crop.idealTempRange.max + 3) {
    risks.push({
      type: "Temperature Stress",
      severity: "Medium",
      message: `Forecast average temperature (${avgTemp.toFixed(1)}°C) is above ${crop.cropName}'s ideal range (${crop.idealTempRange.min}-${crop.idealTempRange.max}°C).`,
    });
  }

  if (crop.commonRisks?.length > 0) {
    risks.push({
      type: "Known Crop Risks",
      severity: "Info",
      message: `${crop.cropName} is commonly affected by: ${crop.commonRisks.join(", ")}. Monitor regularly.`,
    });
  }

  if (soilRecord && (soilRecord.pH < crop.pHRange.min || soilRecord.pH > crop.pHRange.max)) {
    risks.push({
      type: "Soil pH Mismatch",
      severity: "Medium",
      message: `Current soil pH (${soilRecord.pH}) is outside ${crop.cropName}'s ideal range (${crop.pHRange.min}-${crop.pHRange.max}).`,
    });
  }

  return risks;
};
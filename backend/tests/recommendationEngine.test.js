import { scoreCrop, rankCrops, inferSeasonFromDate } from "../services/recommendationEngine.js";

describe("recommendationEngine", () => {
  const mockCrop = {
    cropName: "Rice",
    idealSoilTypes: ["Clayey", "Alluvial", "Loamy"],
    pHRange: { min: 5.5, max: 7.0 },
    waterRequirement: "High",
    idealTempRange: { min: 20, max: 35 },
    growingSeasons: ["Kharif"],
    rotationCompatibleWith: ["Pulses", "Mustard"],
    rotationAvoidWith: ["Rice"],
  };

  const baseContext = {
    farmSoilType: "Loamy",
    farmPH: 6.4,
    avgForecastTemp: 28,
    farmWaterAvailability: "High",
    currentSeason: "Kharif",
    previousCrop: "Mustard",
    cropHistory: [],
  };

  test("scores a well-matched crop highly", () => {
    const result = scoreCrop(mockCrop, baseContext);
    expect(result.score).toBeGreaterThan(70);
    expect(result.breakdown.soilCompatibility).toBeGreaterThan(50);
  });

  test("penalizes water mismatch", () => {
    const result = scoreCrop(mockCrop, { ...baseContext, farmWaterAvailability: "Low" });
    expect(result.breakdown.waterRequirement).toBeLessThan(50);
  });

  test("penalizes off-season crops", () => {
    const result = scoreCrop(mockCrop, { ...baseContext, currentSeason: "Rabi" });
    expect(result.breakdown.seasonCompatibility).toBe(25);
  });

  test("penalizes monocropping (same crop as previous)", () => {
    const result = scoreCrop(mockCrop, { ...baseContext, previousCrop: "Rice" });
    expect(result.breakdown.rotationCompatibility).toBeLessThanOrEqual(20);
  });

  test("rewards rotation-compatible previous crop", () => {
    const result = scoreCrop(mockCrop, { ...baseContext, previousCrop: "Mustard" });
    expect(result.breakdown.rotationCompatibility).toBe(100);
  });

  test("rankCrops sorts by descending score", () => {
    const crop2 = { ...mockCrop, cropName: "Wheat", growingSeasons: ["Rabi"] };
    const ranked = rankCrops([mockCrop, crop2], baseContext);
    expect(ranked[0].score).toBeGreaterThanOrEqual(ranked[1].score);
  });

  test("inferSeasonFromDate returns valid season for known months", () => {
    expect(inferSeasonFromDate(new Date("2026-07-15"))).toBe("Kharif");
    expect(inferSeasonFromDate(new Date("2026-12-15"))).toBe("Rabi");
    expect(inferSeasonFromDate(new Date("2026-04-15"))).toBe("Zaid");
  });
});
import Farm from "../models/Farm.js";
import CropHistory from "../models/CropHistory.js";
import Recommendation from "../models/Recommendation.js";

const toCSV = (rows, headers) => {
  const escape = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const headerRow = headers.map(escape).join(",");
  const dataRows = rows.map((row) => headers.map((h) => escape(row[h])).join(","));
  return [headerRow, ...dataRows].join("\n");
};

// @desc Export crop history as CSV
// @route GET /api/export/crop-history/:farmId
export const exportCropHistoryCSV = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const history = await CropHistory.find({ farm: farm._id }).lean();
    const rows = history.map((h) => ({
      cropName: h.cropName,
      season: h.season,
      sownDate: h.sownDate ? new Date(h.sownDate).toLocaleDateString() : "",
      harvestDate: h.harvestDate ? new Date(h.harvestDate).toLocaleDateString() : "",
      yieldAmount: h.yieldAmount,
      yieldUnit: h.yieldUnit,
      performanceRating: h.performanceRating,
      issuesFaced: (h.issuesFaced || []).join("; "),
      notes: h.notes,
    }));

    const csv = toCSV(rows, [
      "cropName", "season", "sownDate", "harvestDate", "yieldAmount",
      "yieldUnit", "performanceRating", "issuesFaced", "notes",
    ]);

    res.set({
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="crop-history-${farm.farmName}.csv"`,
    });
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Export recommendation history as CSV
// @route GET /api/export/recommendations/:farmId
export const exportRecommendationsCSV = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const recs = await Recommendation.find({ farm: farm._id }).lean();
    const rows = recs.map((r) => ({
      date: new Date(r.createdAt).toLocaleDateString(),
      recommendedCrop: r.recommendedCrop,
      topScore: r.rankings?.[0]?.score,
      alternatives: (r.alternatives || []).join("; "),
      status: r.status,
    }));

    const csv = toCSV(rows, ["date", "recommendedCrop", "topScore", "alternatives", "status"]);

    res.set({
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="recommendations-${farm.farmName}.csv"`,
    });
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
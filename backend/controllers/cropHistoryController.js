import CropHistory from "../models/CropHistory.js";
import Farm from "../models/Farm.js";

// ============================================================
// ADD CROP HISTORY
// POST /api/crop-history/:farmId
// ============================================================

export const addCropHistory = async (req, res) => {
  try {
    const farm = await Farm.findOne({
      _id: req.params.farmId,
      user: req.user._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    const {
      cropName,
      season,
      sownDate,
      harvestDate,
      yieldAmount,
      yieldUnit,
      performanceRating,
      issuesFaced,
      notes,
    } = req.body;

    if (!cropName || !season) {
      return res.status(400).json({
        message: "Crop name and season are required",
      });
    }

    const entry = await CropHistory.create({
      farm: farm._id,
      cropName,
      season,
      sownDate: sownDate || undefined,
      harvestDate: harvestDate || undefined,
      yieldAmount:
        yieldAmount !== "" && yieldAmount !== undefined
          ? Number(yieldAmount)
          : undefined,
      yieldUnit: yieldUnit || "quintal/acre",
      performanceRating:
        performanceRating || undefined,
      issuesFaced: Array.isArray(issuesFaced)
        ? issuesFaced
        : [],
      notes: notes || "",
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error("addCropHistory error:", error);

    res.status(500).json({
      message: error.message || "Failed to add crop history",
    });
  }
};

// ============================================================
// GET CROP HISTORY
// GET /api/crop-history/:farmId
// ============================================================

export const getCropHistory = async (req, res) => {
  try {
    const farm = await Farm.findOne({
      _id: req.params.farmId,
      user: req.user._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    const history = await CropHistory.find({
      farm: farm._id,
    }).sort({
      sownDate: -1,
      createdAt: -1,
    });

    res.json(history);
  } catch (error) {
    console.error("getCropHistory error:", error);

    res.status(500).json({
      message: error.message || "Failed to get crop history",
    });
  }
};

// ============================================================
// UPDATE CROP HISTORY
// PUT /api/crop-history/entry/:id
// ============================================================

export const updateCropHistory = async (req, res) => {
  try {
    const entry = await CropHistory.findById(
      req.params.id
    ).populate("farm");

    if (
      !entry ||
      String(entry.farm.user) !== String(req.user._id)
    ) {
      return res.status(404).json({
        message: "Entry not found",
      });
    }

    Object.assign(entry, req.body);

    const updated = await entry.save();

    res.json(updated);
  } catch (error) {
    console.error("updateCropHistory error:", error);

    res.status(500).json({
      message: error.message || "Failed to update crop history",
    });
  }
};

// ============================================================
// DELETE CROP HISTORY
// DELETE /api/crop-history/entry/:id
// ============================================================

export const deleteCropHistory = async (req, res) => {
  try {
    const entry = await CropHistory.findById(
      req.params.id
    ).populate("farm");

    if (
      !entry ||
      String(entry.farm.user) !== String(req.user._id)
    ) {
      return res.status(404).json({
        message: "Entry not found",
      });
    }

    await entry.deleteOne();

    res.json({
      message: "Entry removed",
    });
  } catch (error) {
    console.error("deleteCropHistory error:", error);

    res.status(500).json({
      message: error.message || "Failed to delete crop history",
    });
  }
};
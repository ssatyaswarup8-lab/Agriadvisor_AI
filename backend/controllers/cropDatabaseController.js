import CropDatabase from "../models/CropDatabase.js";
import { cropSeedData } from "../data/cropKnowledgeBase.js";
import { cropDbCache } from "../services/cacheService.js";

// @desc Get all crops in knowledge base
// @route GET /api/crops
export const getAllCrops = async (req, res) => {
  try {
    const cached = cropDbCache.get("all-crops");
    if (cached) return res.json(cached);

    const crops = await CropDatabase.find().sort({ cropName: 1 });
    cropDbCache.set("all-crops", crops, 30 * 60 * 1000); // 30 min — knowledge base rarely changes
    res.json(crops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get single crop details
// @route GET /api/crops/:name
export const getCropByName = async (req, res) => {
  try {
    const crop = await CropDatabase.findOne({
      cropName: new RegExp(`^${req.params.name}$`, "i"),
    });
    if (!crop) return res.status(404).json({ message: "Crop not found in knowledge base" });
    res.json(crop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Seed the crop knowledge base (dev/admin utility)
// @route POST /api/crops/seed
export const seedCropDatabase = async (req, res) => {
  try {
    const count = await CropDatabase.countDocuments();
    if (count > 0) return res.status(400).json({ message: "Crop database already seeded", count });
    const inserted = await CropDatabase.insertMany(cropSeedData);
    cropDbCache.delete("all-crops");
    res.status(201).json({ message: "Crop database seeded", count: inserted.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add a new crop to knowledge base
// @route POST /api/crops
export const addCrop = async (req, res) => {
  try {
    const crop = await CropDatabase.create(req.body);
    cropDbCache.delete("all-crops");
    res.status(201).json(crop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
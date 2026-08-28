import SoilRecord from "../models/SoilRecord.js";
import Farm from "../models/Farm.js";

// @desc Add/update soil record for a farm
// @route POST /api/soil/:farmId
export const addSoilRecord = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const { soilType, pH, nitrogen, phosphorus, potassium, organicCarbon } = req.body;

    if (!soilType || pH === undefined) {
      return res.status(400).json({ message: "Soil type and pH are required" });
    }

    const soilRecord = await SoilRecord.create({
      farm: farm._id,
      soilType,
      pH,
      nitrogen,
      phosphorus,
      potassium,
      organicCarbon,
    });

    res.status(201).json(soilRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get soil history for a farm
// @route GET /api/soil/:farmId
export const getSoilHistory = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const records = await SoilRecord.find({ farm: farm._id }).sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
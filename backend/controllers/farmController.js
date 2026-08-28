import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";

// @desc Create a new farm
// @route POST /api/farms
export const createFarm = async (req, res) => {
  try {
    const {
      farmName,
      location,
      farmSize,
      waterAvailability,
      irrigationType,
      previousCrop,
    } = req.body;

    if (!farmName || !farmSize || !waterAvailability) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const farm = await Farm.create({
      user: req.user._id,
      farmName,
      location,
      farmSize,
      waterAvailability,
      irrigationType,
      previousCrop,
    });

    res.status(201).json(farm);
  } catch (error) {
    console.error("Create farm error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc Get all farms for logged-in farmer
// @route GET /api/farms
export const getFarms = async (req, res) => {
  try {
    const farms = await Farm.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json(farms);
  } catch (error) {
    console.error("Get farms error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc Get single farm with latest soil record
// @route GET /api/farms/:id
export const getFarmById = async (req, res) => {
  try {
    const farm = await Farm.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    const soilRecord = await SoilRecord.findOne({
      farm: farm._id,
    }).sort({
      createdAt: -1,
    });

    res.json({
      farm,
      soilRecord,
    });
  } catch (error) {
    console.error("Get farm error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc Update farm
// @route PUT /api/farms/:id
export const updateFarm = async (req, res) => {
  try {
    const farm = await Farm.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    Object.assign(farm, req.body);

    const updated = await farm.save();

    res.json(updated);
  } catch (error) {
    console.error("Update farm error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc Delete farm
// @route DELETE /api/farms/:id
export const deleteFarm = async (req, res) => {
  try {
    const farm = await Farm.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found",
      });
    }

    await SoilRecord.deleteMany({
      farm: farm._id,
    });

    await farm.deleteOne();

    res.json({
      message: "Farm removed",
    });
  } catch (error) {
    console.error("Delete farm error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
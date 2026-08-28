import mongoose from "mongoose";

const cropDatabaseSchema = new mongoose.Schema(
  {
    cropName: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      enum: ["Cereal", "Pulse", "Oilseed", "Vegetable", "Fruit", "Cash Crop", "Fiber"],
      required: true,
    },
    idealSoilTypes: [{ type: String, enum: ["Sandy", "Loamy", "Clayey", "Silty", "Black", "Red", "Alluvial"] }],
    pHRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },
    waterRequirement: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },
    idealTempRange: {
      min: { type: Number, required: true }, // Celsius
      max: { type: Number, required: true },
    },
    growingSeasons: [{ type: String, enum: ["Kharif", "Rabi", "Zaid", "Summer", "Winter"] }],
    durationDays: { type: Number }, // days to maturity
    rotationCompatibleWith: [{ type: String, trim: true }], // crops good to follow
    rotationAvoidWith: [{ type: String, trim: true }], // crops to avoid repeating/following
    avgYieldPerAcre: { type: Number }, // quintals/acre benchmark
    description: { type: String, trim: true },
    commonRisks: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model("CropDatabase", cropDatabaseSchema);
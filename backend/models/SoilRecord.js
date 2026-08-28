import mongoose from "mongoose";

const soilRecordSchema = new mongoose.Schema(
  {
    farm: { type: mongoose.Schema.Types.ObjectId, ref: "Farm", required: true },
    soilType: {
      type: String,
      enum: ["Sandy", "Loamy", "Clayey", "Silty", "Black", "Red", "Alluvial"],
      required: true,
    },
    pH: { type: Number, required: true, min: 0, max: 14 },
    nitrogen: { type: Number }, // kg/ha
    phosphorus: { type: Number },
    potassium: { type: Number },
    organicCarbon: { type: Number },
    testedOn: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("SoilRecord", soilRecordSchema);
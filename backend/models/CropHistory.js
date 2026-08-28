import mongoose from "mongoose";

const cropHistorySchema = new mongoose.Schema(
  {
    farm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farm",
      required: true,
    },

    cropName: {
      type: String,
      required: true,
      trim: true,
    },

    season: {
      type: String,
      enum: ["Kharif", "Rabi", "Zaid", "Summer", "Winter"],
      required: true,
    },

    sownDate: {
      type: Date,
    },

    harvestDate: {
      type: Date,
    },

    yieldAmount: {
      type: Number,
    },

    yieldUnit: {
      type: String,
      default: "quintal/acre",
    },

    performanceRating: {
      type: String,
      enum: [
        "Poor",
        "Below Average",
        "Average",
        "Good",
        "Excellent",
      ],
    },

    issuesFaced: [
      {
        type: String,
        trim: true,
      },
    ],

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

cropHistorySchema.index({
  farm: 1,
  sownDate: -1,
});

export default mongoose.model("CropHistory", cropHistorySchema);
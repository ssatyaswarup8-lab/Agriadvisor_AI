import mongoose from "mongoose";

const recommendationSchema = new mongoose.Schema(
  {
    farm: { type: mongoose.Schema.Types.ObjectId, ref: "Farm", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    inputsSnapshot: {
      soilType: String,
      pH: Number,
      waterAvailability: String,
      previousCrop: String,
      season: String,
      weatherSummary: String,
    },
    rankings: [
      {
        cropName: String,
        score: Number,
        breakdown: {
          soilCompatibility: Number,
          weatherCompatibility: Number,
          waterRequirement: Number,
          seasonCompatibility: Number,
          rotationCompatibility: Number,
          historicalPerformance: Number,
        },
      },
    ],
    recommendedCrop: { type: String },
    alternatives: [{ type: String }],
    aiExplanation: { type: String }, // Gemini-generated text (Day 7)
    risks: [{ type: String }],
    rotationPlan: [{ type: String }], // Gemini-generated (Day 8)
    status: {
      type: String,
      enum: ["Generated", "Reviewed", "Accepted", "Rejected"],
      default: "Generated",
    },
  },
  { timestamps: true }
);
// add after schema definition, before export:
recommendationSchema.index({ farm: 1, createdAt: -1 });
recommendationSchema.index({ user: 1, createdAt: -1 });
export default mongoose.model("Recommendation", recommendationSchema);
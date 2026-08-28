import mongoose from "mongoose";

const farmSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    farmName: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      village: {
        type: String,
        trim: true,
      },

      district: {
        type: String,
        trim: true,
      },

      state: {
        type: String,
        trim: true,
      },

      lat: {
        type: Number,
      },

      lng: {
        type: Number,
      },
    },

    farmSize: {
      type: Number,
      required: true,
    },

    waterAvailability: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },

    irrigationType: {
      type: String,
      enum: [
        "Rainfed",
        "Canal",
        "Borewell",
        "Drip",
        "Sprinkler",
        "Other",
      ],
      default: "Rainfed",
    },

    previousCrop: {
      type: String,
      trim: true,
    },
  },

  {
    timestamps: true,
  }
);

farmSchema.index({
  user: 1,
  createdAt: -1,
});

export default mongoose.model("Farm", farmSchema);
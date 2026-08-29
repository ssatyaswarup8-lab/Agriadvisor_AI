import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("🔍 MONGO_URI exists:", !!process.env.MONGO_URI);

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    const uri = process.env.MONGO_URI;

    // Show only safe information
    console.log(
      "🔍 MongoDB host:",
      uri.match(/@([^/?]+)/)?.[1] || "unknown"
    );

    console.log(
      "🔍 MongoDB username:",
      decodeURIComponent(
        uri.split("://")[1].split(":")[0]
      )
    );

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });

    console.log(`✅ MongoDB connected: ${conn.connection.host}`);

  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
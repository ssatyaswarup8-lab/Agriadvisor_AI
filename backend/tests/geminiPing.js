import dotenv from "dotenv";
dotenv.config();
import { GoogleGenerativeAI } from "@google/generative-ai";

const run = async () => {
  console.log("Using API key:", process.env.GEMINI_API_KEY ? "✅ set" : "❌ MISSING");
  console.log("Using model:", process.env.GEMINI_MODEL || "gemini-1.5-flash (default)");

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-1.5-flash" });
    const result = await model.generateContent("Say hello in Hindi.");
    console.log("✅ SUCCESS:", result.response.text());
  } catch (error) {
    console.error("❌ FAILED:", error.message);
  }
};

run();
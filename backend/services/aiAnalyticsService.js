import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getModel = () =>
  genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-1.5-flash" });

const cleanJSON = (text) => text.replace(/```json|```/g, "").trim();

// --- Generate a narrative summary of farm performance over time ---
export const generateAnalyticsInsights = async ({ farmContext, cropPerformance, recommendationStats }) => {
  const model = getModel();

  const prompt = `
You are an agricultural data analyst AI. You are given computed statistics (already calculated by the analytics engine — do NOT recompute or invent numbers) about a farmer's historical crop performance and recommendation acceptance patterns.

Farm context:
${JSON.stringify(farmContext, null, 2)}

Crop performance history (computed):
${JSON.stringify(cropPerformance, null, 2)}

Recommendation acceptance stats (computed):
${JSON.stringify(recommendationStats, null, 2)}

Analyze this data and respond ONLY with a JSON object in this exact format, no preamble, no markdown fences:
{
  "summary": "2-4 sentence plain-language summary of overall farm performance trends",
  "strengths": ["strength 1 grounded in the data", "strength 2"],
  "concerns": ["concern 1 grounded in the data", "concern 2"],
  "suggestions": ["actionable suggestion 1", "suggestion 2", "suggestion 3"]
}

If there is insufficient data (e.g. no crop history or fewer than 2 entries), say so honestly in the summary and keep strengths/concerns/suggestions arrays short or general.
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    return JSON.parse(cleanJSON(text));
  } catch (e) {
    return {
      summary: text.slice(0, 500),
      strengths: [],
      concerns: [],
      suggestions: [],
    };
  }
};

// --- Compare performance across multiple farms (for farmers with several plots) ---
export const generateMultiFarmInsights = async ({ farmsSummary }) => {
  const model = getModel();

  const prompt = `
You are an agricultural data analyst AI. You are given computed summary statistics for multiple farms belonging to the same farmer.

Farms data (computed):
${JSON.stringify(farmsSummary, null, 2)}

Respond ONLY with a JSON object, no preamble, no markdown fences:
{
  "summary": "2-3 sentence comparison across the farms",
  "bestPerformingFarm": "farm name or null if not enough data",
  "recommendations": ["suggestion 1 for improving overall portfolio performance", "suggestion 2"]
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    return JSON.parse(cleanJSON(text));
  } catch (e) {
    return { summary: text.slice(0, 500), bestPerformingFarm: null, recommendations: [] };
  }
};
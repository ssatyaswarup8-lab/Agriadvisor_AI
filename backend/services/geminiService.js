import { GoogleGenerativeAI } from "@google/generative-ai";
import { SUPPORTED_LANGUAGES, resolveLanguage } from "../utils/languages.js";

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY is missing from environment variables.");
  console.error("❌ Value:", process.env.GEMINI_API_KEY);
  console.error("❌ Type:", typeof process.env.GEMINI_API_KEY);
} else {
  console.log("✅ GEMINI_API_KEY is loaded.");
  console.log(
    `🔑 Gemini API Key: ${process.env.GEMINI_API_KEY.slice(0, 6)}...${process.env.GEMINI_API_KEY.slice(-4)}`
  );
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getModel = () =>
  genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-3.7-flash",
  });

const cleanJSON = (text) => {
  // Strip markdown fences AND any leading/trailing text Gemini sometimes adds
  let cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }
  return cleaned;
};

// Wraps every Gemini call with consistent error handling so failures are clear, not silent
const safeGenerate = async (prompt, label = "Gemini call") => {
  try {
    const model = getModel();
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    if (!text || !text.trim()) {
      throw new Error("Gemini returned an empty response");
    }
    return text;
  } catch (error) {
    console.error(`[${label}] Gemini error:`, error.message);

    if (error.message?.includes("503") || error.message?.includes("high demand")) {
      throw new Error(
        "Gemini is temporarily unavailable due to high demand. Please try again."
      );
    }

    if (error.message?.includes("API key not valid")) {
      throw new Error("Invalid Gemini API key. Check GEMINI_API_KEY in .env");
    }

    if (error.message?.includes("quota")) {
      throw new Error(
        "Gemini API quota exceeded. Check your Google AI Studio usage/billing."
      );
    }

    if (error.message?.includes("model")) {
      throw new Error(
        `Gemini model "${process.env.GEMINI_MODEL || "gemini-3.7-flash"}" not found or unavailable.`
      );
    }

    throw new Error(`${label} failed: ${error.message}`);
  }
};

// --- Explain the recommendation result ---
export const explainRecommendation = async ({
  farmContext,
  rankings,
  recommendedCrop,
  language = "en",
}) => {
  const langCode = resolveLanguage(language);
  const languageName = SUPPORTED_LANGUAGES[langCode];

  const prompt = `
You are an agricultural advisor AI. A recommendation engine has already computed explainable suitability scores for candidate crops using farm evidence. Your job is ONLY to explain these results in clear, farmer-friendly language — do NOT invent new scores or rankings.

CRITICAL LANGUAGE INSTRUCTION: You MUST write your ENTIRE response in ${languageName} (${langCode}). Do not use English at all unless the target language IS English. Every string value in the JSON must be in ${languageName}, including the risks and action plan. This is mandatory, not optional.

Farm context:
${JSON.stringify(farmContext, null, 2)}

Computed crop rankings (already scored by the engine, 0-100):
${JSON.stringify(rankings, null, 2)}

Recommended crop: ${recommendedCrop}

Respond ONLY with a valid JSON object in this exact format. No preamble, no markdown fences, no explanation outside the JSON:
{
  "explanation": "2-4 sentence farmer-friendly explanation written entirely in ${languageName}",
  "risks": ["risk 1 in ${languageName}", "risk 2 in ${languageName}", "risk 3 in ${languageName}"],
  "actionPlan": ["step 1 in ${languageName}", "step 2 in ${languageName}", "step 3 in ${languageName}", "step 4 in ${languageName}"]
}
`;

  const text = await safeGenerate(prompt, "explainRecommendation");

  try {
    return JSON.parse(cleanJSON(text));
  } catch (e) {
    console.error("Failed to parse Gemini JSON response:", text);
    return {
      explanation: text.slice(0, 500),
      risks: [],
      actionPlan: [],
    };
  }
};

// --- Single-shot farmer Q&A (Day 7 version) ---
export const answerFarmerQuestion = async ({
  question,
  farmContext,
  recentRecommendation,
  language = "en",
}) => {
  const langCode = resolveLanguage(language);
  const languageName = SUPPORTED_LANGUAGES[langCode];

  const prompt = `
You are AgriAdvisor AI, an agricultural advisory assistant. Answer the farmer's question using the farm context and recent recommendation data provided. Be concise, practical, and specific.

CRITICAL LANGUAGE INSTRUCTION: Respond ENTIRELY in ${languageName} (${langCode}). Do not mix in English unless the target language is English. This is mandatory.

Farm context:
${JSON.stringify(farmContext, null, 2)}

Recent recommendation (if any):
${JSON.stringify(recentRecommendation || {}, null, 2)}

Farmer's question: "${question}"

Respond with a helpful, plain-text answer in ${languageName} only (no JSON, no markdown headers), 2-5 sentences.
`;

  const text = await safeGenerate(prompt, "answerFarmerQuestion");
  return text.trim();
};

// --- General AI chat assistant ---
export const chatWithGemini = async ({
  message,
  history = [],
  language = "en",
}) => {
  const langCode = resolveLanguage(language);
  const languageName = SUPPORTED_LANGUAGES[langCode];

  const conversationHistory = history
    .map((item) => {
      const role = item.role === "user" ? "Farmer" : "AgriAdvisor AI";
      return `${role}: ${item.text}`;
    })
    .join("\n");

  const prompt = `
You are AgriAdvisor AI, a helpful agricultural assistant.

You help farmers with:
- crops
- soil
- fertilizers
- irrigation
- pests and diseases
- weather-related farming decisions
- crop yield
- farming practices

Answer the farmer clearly and practically.

CRITICAL LANGUAGE INSTRUCTION:
Respond entirely in ${languageName} (${langCode}).
Do not mix languages unless the target language is English.

Previous conversation:
${conversationHistory || "No previous conversation."}

Farmer's current question:
${message}

Give a helpful answer in ${languageName}.
Keep the answer clear and reasonably concise.
`;

  const text = await safeGenerate(prompt, "chatWithGemini");

  return text.trim();
};

// --- Multi-turn conversational Q&A (Day 14 version) ---
export const continueChatConversation = async ({
  history,
  question,
  farmContext,
  language = "en",
}) => {
  const langCode = resolveLanguage(language);
  const languageName = SUPPORTED_LANGUAGES[langCode];
  const model = getModel();

  const chatHistory = history.map((m) => ({
    role: m.role === "user" ? "user" : "model",
    parts: [{ text: m.text }],
  }));

  try {
    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [
            {
              text: `You are AgriAdvisor AI, an agricultural advisory assistant for this farm. Farm context: ${JSON.stringify(
                farmContext
              )}. CRITICAL: You must respond ENTIRELY in ${languageName} (${langCode}) for every message in this conversation, no matter what language the question is asked in, unless the target language is English. Keep answers concise (2-5 sentences) and practical.`,
            },
          ],
        },
        {
          role: "model",
          parts: [
            {
              text:
                langCode === "en"
                  ? "Understood, I will respond in English."
                  : `Understood, I will respond entirely in ${languageName}.`,
            },
          ],
        },
        ...chatHistory,
      ],
    });

    const result = await chat.sendMessage(question);
    const text = result.response.text();
    if (!text?.trim()) throw new Error("Empty response from Gemini");
    return text.trim();
  } catch (error) {
    console.error("[continueChatConversation] Gemini error:", error.message);
    throw new Error(`Chat failed: ${error.message}`);
  }
};

// --- What-If simulation explanation ---
export const explainWhatIf = async ({
  originalContext,
  changedContext,
  originalTop,
  newRankings,
  language = "en",
}) => {
  const langCode = resolveLanguage(language);
  const languageName = SUPPORTED_LANGUAGES[langCode];

  const prompt = `
You are an agricultural advisor AI. A farmer changed one input in a "what-if" simulation. Explain in 2-3 sentences how and why the result changed.

CRITICAL: Respond entirely in ${languageName} (${langCode}).

Original context: ${JSON.stringify(originalContext)}
Changed context: ${JSON.stringify(changedContext)}
Original top crop: ${originalTop}
New rankings: ${JSON.stringify(newRankings)}

Respond with plain text only, in ${languageName}, no JSON.
`;

  const text = await safeGenerate(prompt, "explainWhatIf");
  return text.trim();
};

// --- Simple connectivity test (used by the health-check route below) ---
export const testGeminiConnection = async () => {
  const text = await safeGenerate(
    'Reply with exactly: "Gemini is connected."',
    "testGeminiConnection"
  );
  return text.trim();
};
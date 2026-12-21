
import { GoogleGenAI } from "@google/genai";

import {
  SUPPORTED_LANGUAGES,
  resolveLanguage,
} from "../utils/languages.js";

// ============================================================
// GEMINI CONFIGURATION
// ============================================================

const API_KEY = process.env.GEMINI_API_KEY;

const MODEL =
  process.env.GEMINI_MODEL || "gemini-3.8-flash";

if (!API_KEY) {
  console.error(
    "❌ GEMINI_API_KEY is missing from backend environment variables."
  );
} else {
  console.log("✅ GEMINI_API_KEY is loaded.");
  console.log(`🤖 Gemini model: ${MODEL}`);
}

// Create Gemini client
const ai = API_KEY
  ? new GoogleGenAI({
      apiKey: API_KEY,
    })
  : null;


// ============================================================
// LANGUAGE HELPER
// ============================================================

const getLanguage = (language = "en") => {
  const langCode = resolveLanguage(language);

  const languageName =
    SUPPORTED_LANGUAGES[langCode] || "English";

  return {
    langCode,
    languageName,
  };
};


// ============================================================
// GEMINI REQUEST HELPER
// ============================================================

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const safeGenerate = async (
  prompt,
  label = "Gemini call"
) => {

  if (!API_KEY) {
    throw new Error(
      "GEMINI_API_KEY is not configured in backend .env"
    );
  }

  if (!ai) {
    throw new Error(
      "Gemini client could not be initialized."
    );
  }

  const MAX_ATTEMPTS = 3;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      console.log("");
      console.log("======================================");
      console.log(`🤖 Gemini request: ${label}`);
      console.log(`🤖 Model: ${MODEL}`);
      console.log(`🔄 Attempt: ${attempt}/${MAX_ATTEMPTS}`);
      console.log("======================================");

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
      });

      const text = response.text;

      if (!text || !text.trim()) {
        throw new Error(
          "Gemini returned an empty response."
        );
      }

      console.log(`✅ ${label} successful.`);

      return text.trim();

    } catch (error) {

      console.error("");
      console.error("======================================");
      console.error(`❌ GEMINI ERROR: ${label}`);
      console.error("======================================");

      console.error("Message:", error?.message);
      console.error("Status:", error?.status);
      console.error("Status Code:", error?.statusCode);
      console.error("Code:", error?.code);

      console.error("Full error:", error);

      console.error("======================================");
      console.error("");

      const message =
        error?.message || String(error);

      const lowerMessage =
        message.toLowerCase();

      const status =
        Number(error?.status || error?.statusCode) ||
        Number(
          message.match(/\b(400|401|403|404|429|500|502|503|504)\b/)?.[0]
        );

      // ========================================================
      // INVALID API KEY / AUTHENTICATION
      // ========================================================

      if (
        lowerMessage.includes("api key") ||
        lowerMessage.includes("api_key") ||
        lowerMessage.includes("unauthenticated") ||
        status === 401 ||
        status === 403
      ) {
        throw new Error(
          "Gemini API key is invalid or does not have access to the Gemini API."
        );
      }

      // ========================================================
      // RATE LIMIT / QUOTA
      // ========================================================

      if (
        lowerMessage.includes("quota") ||
        lowerMessage.includes("resource exhausted") ||
        status === 429
      ) {
        throw new Error(
          "Gemini API quota or rate limit exceeded. Check your Google AI Studio usage and quota."
        );
      }

      // ========================================================
      // MODEL NOT FOUND
      // ========================================================

      if (
        status === 404 ||
        lowerMessage.includes("not found") ||
        lowerMessage.includes("not_found") ||
        (
          lowerMessage.includes("model") &&
          lowerMessage.includes("available")
        )
      ) {
        throw new Error(
          `Gemini model "${MODEL}" was not found or is not available for this API key.`
        );
      }

      // ========================================================
      // TEMPORARY SERVER ERROR WITH RETRY
      // ========================================================

      const temporaryError =
        [500, 502, 503, 504].includes(status) ||
        lowerMessage.includes("unavailable") ||
        lowerMessage.includes("high demand") ||
        lowerMessage.includes("overloaded");

      if (temporaryError && attempt < MAX_ATTEMPTS) {

        const delay = attempt * 1500;

        console.log(
          `⏳ Gemini temporarily unavailable. Retrying in ${delay / 1000} seconds...`
        );

        await sleep(delay);

        continue;
      }

      if (temporaryError) {
        throw new Error(
          "Gemini service is temporarily unavailable. Please try again shortly."
        );
      }

      // ========================================================
      // GENERIC ERROR
      // ========================================================

      throw new Error(
        `${label} failed: ${message}`
      );
    }
  }
};


// ============================================================
// CLEAN GEMINI JSON
// ============================================================

const cleanJSON = (text) => {

  let cleaned = String(text)
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const firstBrace =
    cleaned.indexOf("{");

  const lastBrace =
    cleaned.lastIndexOf("}");

  if (
    firstBrace !== -1 &&
    lastBrace !== -1 &&
    lastBrace > firstBrace
  ) {
    cleaned =
      cleaned.slice(
        firstBrace,
        lastBrace + 1
      );
  }

  return cleaned;
};


// ============================================================
// EXPLAIN RECOMMENDATION
// ============================================================

export const explainRecommendation = async ({
  farmContext,
  rankings,
  recommendedCrop,
  language = "en",
}) => {

  const {
    langCode,
    languageName,
  } = getLanguage(language);


  const prompt = `
You are AgriAdvisor AI, an agricultural advisor.

Your task is ONLY to explain the recommendation already calculated by the application.

Do NOT create new scores.
Do NOT change the ranking.
Do NOT invent farm data.

IMPORTANT LANGUAGE RULE:

Write the ENTIRE response in ${languageName} (${langCode}).

Farm context:

${JSON.stringify(
  farmContext,
  null,
  2
)}

Crop rankings:

${JSON.stringify(
  rankings,
  null,
  2
)}

Recommended crop:

${recommendedCrop}

Return ONLY valid JSON.

Use exactly this structure:

{
  "explanation": "2-4 sentence explanation",
  "risks": [
    "risk 1",
    "risk 2",
    "risk 3"
  ],
  "actionPlan": [
    "step 1",
    "step 2",
    "step 3",
    "step 4"
  ]
}

Every string must be written in ${languageName}.
`;


  const text =
    await safeGenerate(
      prompt,
      "explainRecommendation"
    );


  try {

    return JSON.parse(
      cleanJSON(text)
    );

  } catch (error) {

    console.error(
      "❌ Failed to parse Gemini JSON response."
    );

    console.error(
      "Gemini response:",
      text
    );

    return {
      explanation:
        text.slice(0, 500),

      risks: [],

      actionPlan: [],
    };
  }
};


// ============================================================
// ANSWER FARMER QUESTION
// ============================================================

export const answerFarmerQuestion = async ({
  question,
  farmContext,
  recentRecommendation,
  language = "en",
}) => {

  const {
    langCode,
    languageName,
  } = getLanguage(language);


  const prompt = `
You are AgriAdvisor AI, an agricultural assistant.

Help the farmer with:

- crops
- soil
- fertilizers
- irrigation
- pests
- diseases
- weather
- crop yield
- farming practices

IMPORTANT:

Respond ENTIRELY in ${languageName} (${langCode}).

Farm context:

${JSON.stringify(
  farmContext,
  null,
  2
)}

Recent recommendation:

${JSON.stringify(
  recentRecommendation || {},
  null,
  2
)}

Farmer question:

${question}

Give a practical answer in ${languageName}.

Keep the answer between 2 and 5 sentences.

Do not use JSON.
Do not add a heading.
`;


  const text =
    await safeGenerate(
      prompt,
      "answerFarmerQuestion"
    );


  return text.trim();
};


// ============================================================
// GENERAL AI CHAT
// ============================================================

export const chatWithGemini = async ({
  message,
  history = [],
  language = "en",
  farmContext = {},
  recentRecommendation = null,
}) => {

  const {
    langCode,
    languageName,
  } = getLanguage(language);


  const conversationHistory =
    Array.isArray(history)

      ? history
          .map((item) => {

            const role =
              item.role === "user"
                ? "Farmer"
                : "AgriAdvisor AI";

            return `${role}: ${
              item.text ||
              item.content ||
              ""
            }`;

          })
          .join("\n")

      : "";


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

IMPORTANT LANGUAGE RULE:

Respond entirely in ${languageName} (${langCode}).

Do not mix languages unless the target language is English.

Farm context:

${JSON.stringify(
  farmContext,
  null,
  2
)}

Recent recommendation:

${JSON.stringify(
  recentRecommendation || {},
  null,
  2
)}

Previous conversation:

${
  conversationHistory ||
  "No previous conversation."
}

Farmer's current question:

${message}

Give a helpful and practical answer.

Keep the answer reasonably concise.
`;


  const text =
    await safeGenerate(
      prompt,
      "chatWithGemini"
    );


  return text.trim();
};


// ============================================================
// CONTINUE CHAT CONVERSATION
// ============================================================

export const continueChatConversation = async ({
  history = [],
  question,
  farmContext = {},
  language = "en",
}) => {

  const {
    langCode,
    languageName,
  } = getLanguage(language);


  const conversationHistory =
    Array.isArray(history)

      ? history
          .map((item) => {

            const role =
              item.role === "user"
                ? "Farmer"
                : "AgriAdvisor AI";

            return `${role}: ${
              item.text ||
              item.content ||
              ""
            }`;

          })
          .join("\n")

      : "";


  const prompt = `
You are AgriAdvisor AI.

You are continuing a conversation with a farmer.

IMPORTANT:

Respond entirely in ${languageName} (${langCode}).

Farm context:

${JSON.stringify(
  farmContext,
  null,
  2
)}

Previous conversation:

${
  conversationHistory ||
  "No previous conversation."
}

Farmer's new question:

${question}

Answer practically and clearly.

Keep the response between 2 and 5 sentences.
`;


  const text =
    await safeGenerate(
      prompt,
      "continueChatConversation"
    );


  return text.trim();
};


// ============================================================
// WHAT-IF SIMULATION
// ============================================================

export const explainWhatIf = async ({
  originalContext,
  changedContext,
  originalTop,
  newRankings,
  language = "en",
}) => {

  const {
    langCode,
    languageName,
  } = getLanguage(language);


  const prompt = `
You are an agricultural advisor AI.

A farmer changed one input in a "what-if" simulation.

Explain how and why the result changed.

IMPORTANT:

Respond entirely in ${languageName} (${langCode}).

Original context:

${JSON.stringify(
  originalContext,
  null,
  2
)}

Changed context:

${JSON.stringify(
  changedContext,
  null,
  2
)}

Original top crop:

${originalTop}

New rankings:

${JSON.stringify(
  newRankings,
  null,
  2
)}

Give a 2-3 sentence explanation.

Return plain text only.
`;


  const text =
    await safeGenerate(
      prompt,
      "explainWhatIf"
    );


  return text.trim();
};


// ============================================================
// GEMINI CONNECTION TEST
// ============================================================

export const testGeminiConnection =
  async () => {

    const text =
      await safeGenerate(
        'Reply with exactly: "Gemini is connected."',
        "testGeminiConnection"
      );

    return text.trim();
  };

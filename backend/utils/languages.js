export const SUPPORTED_LANGUAGES = {
  en: "English",
  hi: "Hindi",
  or: "Odia",
  ta: "Tamil",
  te: "Telugu",
  bn: "Bengali",
  mr: "Marathi",
  pa: "Punjabi",
  gu: "Gujarati",
  kn: "Kannada",
};

export const isSupportedLanguage = (code) => Object.keys(SUPPORTED_LANGUAGES).includes(code);

export const resolveLanguage = (code) => {
  if (isSupportedLanguage(code)) return code;
  return "en"; // safe fallback
};
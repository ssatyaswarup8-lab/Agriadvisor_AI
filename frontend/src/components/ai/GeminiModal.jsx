// frontend/src/components/common/GeminiModal.jsx

import { useEffect, useRef, useState } from "react";

import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaSpinner,
  FaLeaf,
} from "react-icons/fa";

import api from "../../services/api";

const GeminiModal = ({ open, onClose }) => {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm AgriAdvisor AI. Ask me anything about crops, soil, weather, irrigation, fertilizers, pests or farming decisions.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Close with Escape key
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) {
      return;
    }

    // Save previous conversation before adding current message
    const previousHistory = messages
      .filter((item) => item.role === "user" || item.role === "assistant")
      .map((item) => ({
        role: item.role,
        text: item.text,
      }));

    // Show user message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: trimmedMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/gemini/chat", {
        message: trimmedMessage,
        history: previousHistory,
      });

      const reply =
        response?.data?.reply ||
        response?.data?.answer ||
        response?.data?.text;

      if (!reply) {
        throw new Error("No response received from AI.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply,
        },
      ]);
    } catch (error) {
      console.error("AgriAdvisor AI error:", error);

      const status = error?.response?.status;

      let errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "AI assistant is currently unavailable.";

      if (status === 401) {
        errorMessage =
          "Your session has expired. Please login again.";
      } else if (status === 403) {
        errorMessage =
          "You are not authorized to use the AI assistant.";
      } else if (status === 404) {
        errorMessage =
          "AI chat endpoint was not found. Please check the backend route.";
      } else if (status === 429) {
        errorMessage =
          "Too many requests. Please wait a moment and try again.";
      } else if (status === 503) {
        errorMessage =
          "Gemini is temporarily unavailable. Please try again in a few seconds.";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "error",
          text: errorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    "Which crop is best for my soil?",
    "How can I improve crop yield?",
    "What fertilizer should I use?",
    "How often should I irrigate my crop?",
  ];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg h-[650px] max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">

        {/* HEADER */}
        <div className="shrink-0 bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 text-white px-5 py-4">
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                <FaRobot size={20} />
              </div>

              <div>
                <h2 className="font-bold text-lg">
                  AgriAdvisor AI
                </h2>

                <div className="flex items-center gap-2 text-xs text-green-100">
                  <span className="w-2 h-2 rounded-full bg-lime-300" />
                  Smart Farming Assistant
                </div>
              </div>

            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            >
              <FaTimes size={14} />
            </button>

          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-5 bg-[#f7faf6]">

          <div className="space-y-4">

            {messages.map((item, index) => {
              const isUser = item.role === "user";
              const isError = item.role === "error";

              return (
                <div
                  key={index}
                  className={`flex ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? "bg-green-600 text-white rounded-br-md"
                        : isError
                        ? "bg-red-50 border border-red-100 text-red-600 rounded-bl-md"
                        : "bg-white border border-gray-100 text-gray-700 shadow-sm rounded-bl-md"
                    }`}
                  >

                    {!isUser && !isError && (
                      <div className="flex items-center gap-2 mb-1.5 text-green-600 font-semibold text-xs">
                        <FaLeaf size={10} />
                        AgriAdvisor AI
                      </div>
                    )}

                    {isError && (
                      <div className="flex items-center gap-2 mb-1.5 text-red-500 font-semibold text-xs">
                        <FaRobot size={10} />
                        AI Error
                      </div>
                    )}

                    {item.text}

                  </div>

                </div>
              );
            })}

            {/* LOADING */}
            {loading && (
              <div className="flex justify-start">

                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3">

                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <FaSpinner
                      className="animate-spin"
                      size={13}
                    />
                    Thinking...
                  </div>

                </div>

              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

        </div>

        {/* QUICK QUESTIONS */}
        {messages.length === 1 && (
          <div className="px-5 py-3 bg-white border-t border-gray-100">

            <p className="text-[10px] uppercase tracking-wide font-bold text-gray-400 mb-2">
              Quick questions
            </p>

            <div className="flex flex-wrap gap-2">

              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => setMessage(question)}
                  className="text-xs px-3 py-2 rounded-xl bg-green-50 text-green-700 border border-green-100 hover:bg-green-100 transition"
                >
                  {question}
                </button>
              ))}

            </div>

          </div>
        )}

        {/* INPUT */}
        <form
          onSubmit={handleSubmit}
          className="shrink-0 bg-white border-t border-gray-100 p-4"
        >

          <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-2xl p-2 focus-within:border-green-400 focus-within:ring-4 focus-within:ring-green-500/10">

            <textarea
              rows={1}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey
                ) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder="Ask about farming..."
              disabled={loading}
              className="flex-1 resize-none bg-transparent px-2 py-2 outline-none text-sm text-gray-800 placeholder:text-gray-400 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={
                loading ||
                !message.trim()
              }
              className="shrink-0 w-10 h-10 rounded-xl bg-green-600 hover:bg-green-700 text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition"
            >

              {loading ? (
                <FaSpinner
                  className="animate-spin"
                  size={15}
                />
              ) : (
                <FaPaperPlane size={14} />
              )}

            </button>

          </div>

          <p className="text-[10px] text-gray-400 text-center mt-2">
            AI-generated answers may not always be accurate.
          </p>

        </form>

      </div>
    </div>
  );
};

export default GeminiModal;
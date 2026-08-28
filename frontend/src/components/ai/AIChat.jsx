import { useState, useRef, useEffect } from "react";
import { FaRobot, FaPaperPlane, FaUser, FaHistory, FaPlus } from "react-icons/fa";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const AIChat = ({ farmId }) => {
  const { user } = useAuth();
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadSessions = async () => {
    const { data } = await api.get(`/chat/${farmId}`);
    setSessions(data);
  };

  useEffect(() => {
    loadSessions();
  }, [farmId]);

  const loadSession = async (id) => {
    const { data } = await api.get(`/chat/session/${id}`);
    setSessionId(data._id);
    setMessages(data.messages);
    setShowHistory(false);
  };

  const startNewChat = () => {
    setSessionId(null);
    setMessages([]);
    setShowHistory(false);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const question = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const currentLanguage = user?.preferredLanguage || "en";

      const { data } = await api.post(`/chat/${farmId}/message`, {
        sessionId,
        question,
        language: currentLanguage,
      });

      setSessionId(data.sessionId);
      setMessages(data.messages);
      loadSessions();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Sorry, I couldn't process that. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-96 relative">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <FaRobot size={14} />
          </div>
          <h3 className="font-semibold text-earth-900 text-sm">
            AgriAdvisor Chat
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={startNewChat}
            title="New chat"
            className="text-gray-400 hover:text-primary-600"
          >
            <FaPlus size={13} />
          </button>

          <button
            onClick={() => setShowHistory(!showHistory)}
            title="History"
            className="text-gray-400 hover:text-primary-600"
          >
            <FaHistory size={13} />
          </button>
        </div>
      </div>

      {showHistory && (
        <div className="absolute top-14 right-4 z-10 bg-white border border-gray-100 rounded-lg shadow-lg w-56 max-h-64 overflow-y-auto">
          {sessions.length === 0 ? (
            <p className="text-xs text-gray-400 p-3">No previous chats</p>
          ) : (
            sessions.map((s) => (
              <button
                key={s._id}
                onClick={() => loadSession(s._id)}
                className="w-full text-left text-xs px-3 py-2 hover:bg-gray-50 border-b border-gray-50 truncate"
              >
                {s.title}
              </button>
            ))
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-xs text-gray-400 text-center mt-8">
            Ask me anything about your farm, crops, or weather.
          </p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex gap-2 ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {m.role === "ai" && (
              <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FaRobot size={10} />
              </div>
            )}

            <div
              className={`max-w-[80%] text-sm px-3 py-2 rounded-2xl ${
                m.role === "user"
                  ? "bg-primary-600 text-white rounded-br-sm"
                  : "bg-gray-100 text-earth-900 rounded-bl-sm"
              }`}
            >
              {m.text}
            </div>

            {m.role === "user" && (
              <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FaUser size={10} />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FaRobot size={10} />
            </div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-3 py-2 text-sm text-gray-400">
              Thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={sendMessage}
        className="flex items-center gap-2 px-4 py-3 border-t border-gray-100"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a follow-up question..."
          className="flex-1 text-sm px-3 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="w-9 h-9 flex items-center justify-center bg-primary-600 hover:bg-primary-700 text-white rounded-full transition disabled:opacity-50"
        >
          <FaPaperPlane size={12} />
        </button>
      </form>
    </div>
  );
};

export default AIChat;
import { useState } from "react";
import { FaRobot, FaExclamationTriangle, FaListUl } from "react-icons/fa";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const AIExplanation = ({ recommendationId }) => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchExplanation = async () => {
    setError("");
    setLoading(true);
    try {
      const currentLanguage = user?.preferredLanguage || "en";
      const { data } = await api.post(`/gemini/explain/${recommendationId}`, {
        language: currentLanguage,
      });
      setData(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to generate AI explanation"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <FaRobot size={16} />
          </div>
          <h3 className="font-semibold text-earth-900">AI Explanation</h3>
        </div>

        {!data && (
          <button
            onClick={fetchExplanation}
            disabled={loading}
            className="text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Thinking..." : "Explain with AI"}
          </button>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <p className="text-sm text-gray-600 leading-relaxed">
            {data.recommendation.aiExplanation}
          </p>

          {data.recommendation.risks?.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-amber-600 mb-2">
                <FaExclamationTriangle size={11} /> Risks to Watch
              </p>

              <ul className="space-y-1">
                {data.recommendation.risks.map((r, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-500 flex items-start gap-1.5"
                  >
                    <span className="text-amber-400 mt-0.5">•</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.actionPlan?.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-primary-700 mb-2">
                <FaListUl size={11} /> Action Plan
              </p>

              <ul className="space-y-1">
                {data.actionPlan.map((step, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-500 flex items-start gap-1.5"
                  >
                    <span className="text-primary-500 font-medium">
                      {i + 1}.
                    </span>{" "}
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIExplanation;
import { useState } from "react";
import {
  FaRobot,
  FaThumbsUp,
  FaExclamationCircle,
  FaLightbulb,
} from "react-icons/fa";
import api from "../../services/api";

const AIAnalyticsInsights = ({ scope = "overview", farmId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchInsights = async () => {
    setError("");
    setLoading(true);

    try {
      const url =
        scope === "farm"
          ? `/ai-analytics/farm/${farmId}`
          : "/ai-analytics/overview";

      const { data } = await api.get(url);
      setData(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to generate AI insights"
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
          <h3 className="font-semibold text-earth-900">AI Insights</h3>
        </div>

        {!data && (
          <button
            onClick={fetchInsights}
            disabled={loading}
            className="text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Generate Insights"}
          </button>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {data?.insights && (
        <div className="space-y-4">
          <p className="text-sm text-gray-600 leading-relaxed">
            {data.insights.summary}
          </p>

          {scope === "overview" && data.insights.bestPerformingFarm && (
            <p className="text-xs text-primary-700 bg-primary-50 border border-primary-100 rounded-lg px-3 py-2 inline-block">
              Best performing:{" "}
              <strong>{data.insights.bestPerformingFarm}</strong>
            </p>
          )}

          {scope === "farm" && data.insights.strengths?.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 mb-2">
                <FaThumbsUp size={11} /> Strengths
              </p>

              <ul className="space-y-1">
                {data.insights.strengths.map((s, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-500 flex items-start gap-1.5"
                  >
                    <span className="text-emerald-400 mt-0.5">•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scope === "farm" && data.insights.concerns?.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-amber-600 mb-2">
                <FaExclamationCircle size={11} /> Concerns
              </p>

              <ul className="space-y-1">
                {data.insights.concerns.map((c, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-500 flex items-start gap-1.5"
                  >
                    <span className="text-amber-400 mt-0.5">•</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(data.insights.suggestions?.length > 0 ||
            data.insights.recommendations?.length > 0) && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 mb-2">
                <FaLightbulb size={11} /> Suggestions
              </p>

              <ul className="space-y-1">
                {(data.insights.suggestions ||
                  data.insights.recommendations).map((s, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-500 flex items-start gap-1.5"
                  >
                    <span className="text-indigo-400 font-medium">
                      {i + 1}.
                    </span>
                    {s}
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

export default AIAnalyticsInsights;
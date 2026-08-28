import { useState } from "react";
import { FaSyncAlt, FaArrowRight } from "react-icons/fa";
import api from "../../services/api";

const seasonColor = {
  Kharif: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Rabi: "bg-blue-50 text-blue-700 border-blue-100",
  Zaid: "bg-amber-50 text-amber-700 border-amber-100",
  Summer: "bg-orange-50 text-orange-700 border-orange-100",
  Winter: "bg-sky-50 text-sky-700 border-sky-100",
};

const RotationPlanner = ({ recommendationId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post(`/rotation/generate/${recommendationId}`);
      setData(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate rotation plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
            <FaSyncAlt size={15} />
          </div>
          <h3 className="font-semibold text-earth-900">Crop Rotation Plan</h3>
        </div>
        {!data && (
          <button
            onClick={generate}
            disabled={loading}
            className="text-sm bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Planning..." : "Generate Plan"}
          </button>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {data && (
        <div className="space-y-5">
          <div className="flex items-center flex-wrap gap-2">
            {data.sequence.map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`px-3 py-2 rounded-lg border text-xs ${seasonColor[step.season] || "bg-gray-50 text-gray-600 border-gray-200"}`}>
                  <p className="font-semibold">{step.cropName}</p>
                  <p className="opacity-70">{step.season}</p>
                </div>
                {i < data.sequence.length - 1 && <FaArrowRight className="text-gray-300" size={12} />}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {data.sequence.map((step, i) => (
              <p key={i} className="text-xs text-gray-500">
                <span className="font-medium text-earth-900">{step.cropName}:</span> {step.reason}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-medium text-teal-700 mb-1">AI Summary</p>
            <p className="text-sm text-gray-600 leading-relaxed">{data.narrative}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RotationPlanner;
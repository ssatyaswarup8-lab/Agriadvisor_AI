import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaFlask, FaExchangeAlt } from "react-icons/fa";
import api from "../services/api";

const SOIL_TYPES = ["Sandy", "Loamy", "Clayey", "Silty", "Black", "Red", "Alluvial"];
const WATER_LEVELS = ["Low", "Medium", "High"];
const SEASONS = ["Kharif", "Rabi", "Zaid", "Summer", "Winter"];

const WhatIfSimulator = () => {
  const { farmId } = useParams();
  const [form, setForm] = useState({
    soilType: "",
    pH: "",
    waterAvailability: "",
    season: "",
    previousCrop: "",
    avgForecastTemp: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const runSimulation = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = Object.fromEntries(
        Object.entries(form).filter(([, v]) => v !== "")
      );
      const { data } = await api.post(`/whatif/${farmId}`, payload);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Simulation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Link to={`/farms/${farmId}`} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 mb-4">
          <FaArrowLeft size={12} /> Back to Farm
        </Link>

        <div className="flex items-center gap-2 mb-1">
          <FaFlask className="text-purple-600" size={18} />
          <h1 className="text-xl font-bold text-earth-900">"What If?" Simulator</h1>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Change one or more inputs to see how the recommendation would shift. Leave fields blank to keep the current value.
        </p>

        <form onSubmit={runSimulation} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Soil Type</label>
              <select name="soilType" value={form.soilType} onChange={handleChange} className="input">
                <option value="">— unchanged —</option>
                {SOIL_TYPES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">pH</label>
              <input type="number" step="0.1" name="pH" value={form.pH} onChange={handleChange} placeholder="e.g. 6.8" className="input" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Water Availability</label>
              <select name="waterAvailability" value={form.waterAvailability} onChange={handleChange} className="input">
                <option value="">— unchanged —</option>
                {WATER_LEVELS.map((w) => <option key={w}>{w}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Season</label>
              <select name="season" value={form.season} onChange={handleChange} className="input">
                <option value="">— unchanged —</option>
                {SEASONS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Previous Crop</label>
              <input name="previousCrop" value={form.previousCrop} onChange={handleChange} placeholder="e.g. Wheat" className="input" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Avg Forecast Temp (°C)</label>
              <input type="number" name="avgForecastTemp" value={form.avgForecastTemp} onChange={handleChange} placeholder="e.g. 32" className="input" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Simulating..." : "Run Simulation"}
          </button>
        </form>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-6">
            <div className={`rounded-xl p-4 border flex items-center gap-3 ${
              result.changed ? "bg-amber-50 border-amber-200" : "bg-emerald-50 border-emerald-200"
            }`}>
              <FaExchangeAlt className={result.changed ? "text-amber-500" : "text-emerald-500"} size={16} />
              <p className="text-sm text-earth-900">{result.narrative}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-semibold text-earth-900 mb-3 text-sm">Baseline Ranking</h3>
                <div className="space-y-2">
                  {result.baseline.rankings.map((r, i) => (
                    <div key={r.cropName} className="flex justify-between text-sm">
                      <span className={i === 0 ? "font-semibold text-earth-900" : "text-gray-500"}>{r.cropName}</span>
                      <span className="text-gray-400">{r.score}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-purple-100 shadow-sm p-6">
                <h3 className="font-semibold text-purple-700 mb-3 text-sm">Simulated Ranking</h3>
                <div className="space-y-2">
                  {result.simulated.rankings.map((r, i) => (
                    <div key={r.cropName} className="flex justify-between text-sm">
                      <span className={i === 0 ? "font-semibold text-purple-700" : "text-gray-500"}>{r.cropName}</span>
                      <span className="text-gray-400">{r.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatIfSimulator;
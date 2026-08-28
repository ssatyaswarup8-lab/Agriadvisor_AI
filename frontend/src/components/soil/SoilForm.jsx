import { useState } from "react";
import { FaFlask } from "react-icons/fa";
import api from "../../services/api";

const SoilForm = ({ farmId, onSaved }) => {
  const [form, setForm] = useState({
    soilType: "Loamy",
    pH: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    organicCarbon: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        soilType: form.soilType,
        pH: Number(form.pH),
        nitrogen: form.nitrogen ? Number(form.nitrogen) : undefined,
        phosphorus: form.phosphorus ? Number(form.phosphorus) : undefined,
        potassium: form.potassium ? Number(form.potassium) : undefined,
        organicCarbon: form.organicCarbon ? Number(form.organicCarbon) : undefined,
      };
      const { data } = await api.post(`/soil/${farmId}`, payload);
      onSaved(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save soil record");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
          <FaFlask size={16} />
        </div>
        <h2 className="font-semibold text-earth-900">Soil Record</h2>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
            <select name="soilType" value={form.soilType} onChange={handleChange} className="input">
              {["Sandy", "Loamy", "Clayey", "Silty", "Black", "Red", "Alluvial"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">pH Level</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="14"
              name="pH"
              required
              value={form.pH}
              onChange={handleChange}
              placeholder="6.4"
              className="input"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Nitrogen (kg/ha)</label>
            <input type="number" name="nitrogen" value={form.nitrogen} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Phosphorus</label>
            <input type="number" name="phosphorus" value={form.phosphorus} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Potassium</label>
            <input type="number" name="potassium" value={form.potassium} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Organic Carbon</label>
            <input type="number" step="0.01" name="organicCarbon" value={form.organicCarbon} onChange={handleChange} className="input" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save Soil Record"}
        </button>
      </form>
    </div>
  );
};

export default SoilForm;
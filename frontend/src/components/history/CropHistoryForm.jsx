import { useState } from "react";
import { FaSeedling } from "react-icons/fa";
import api from "../../services/api";

const ISSUES = ["Drought", "Pest Attack", "Flooding", "Disease", "Low Soil Fertility", "Frost"];

const CropHistoryForm = ({ farmId, onSaved }) => {
  const [form, setForm] = useState({
    cropName: "",
    season: "Kharif",
    sownDate: "",
    harvestDate: "",
    yieldAmount: "",
    yieldUnit: "quintal/acre",
    performanceRating: "Average",
    issuesFaced: [],
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleIssue = (issue) => {
    setForm((prev) => ({
      ...prev,
      issuesFaced: prev.issuesFaced.includes(issue)
        ? prev.issuesFaced.filter((i) => i !== issue)
        : [...prev.issuesFaced, issue],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = { ...form, yieldAmount: form.yieldAmount ? Number(form.yieldAmount) : undefined };
      const { data } = await api.post(`/crop-history/${farmId}`, payload);
      onSaved(data);
      setForm({
        cropName: "",
        season: "Kharif",
        sownDate: "",
        harvestDate: "",
        yieldAmount: "",
        yieldUnit: "quintal/acre",
        performanceRating: "Average",
        issuesFaced: [],
        notes: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save entry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
          <FaSeedling size={16} />
        </div>
        <h2 className="font-semibold text-earth-900">Add Crop History</h2>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Crop Name</label>
            <input name="cropName" required value={form.cropName} onChange={handleChange} placeholder="e.g. Rice" className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Season</label>
            <select name="season" value={form.season} onChange={handleChange} className="input">
              {["Kharif", "Rabi", "Zaid", "Summer", "Winter"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sown Date</label>
            <input type="date" name="sownDate" value={form.sownDate} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Harvest Date</label>
            <input type="date" name="harvestDate" value={form.harvestDate} onChange={handleChange} className="input" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Yield (quintal/acre)</label>
            <input type="number" step="0.1" name="yieldAmount" value={form.yieldAmount} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Performance</label>
            <select name="performanceRating" value={form.performanceRating} onChange={handleChange} className="input">
              {["Poor", "Below Average", "Average", "Good", "Excellent"].map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Issues Faced</label>
          <div className="flex flex-wrap gap-2">
            {ISSUES.map((issue) => (
              <button
                type="button"
                key={issue}
                onClick={() => toggleIssue(issue)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  form.issuesFaced.includes(issue)
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                {issue}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="input" placeholder="Any additional observations..." />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save Entry"}
        </button>
      </form>
    </div>
  );
};

export default CropHistoryForm;
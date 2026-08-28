import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaSeedling,
  FaSave,
} from "react-icons/fa";

import api from "../services/api";

const CropHistory = () => {
  const { farmId } = useParams();

  const [formData, setFormData] = useState({
    cropName: "",
    season: "Kharif",
    sownDate: "",
    harvestDate: "",
    yieldAmount: "",
    performanceRating: "Average",
    issuesFaced: [],
    notes: "",
  });

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const issues = [
    "Drought",
    "Pest Attack",
    "Flooding",
    "Disease",
    "Low Soil Fertility",
    "Frost",
  ];

  // ============================================================
  // GET EXISTING CROP HISTORY
  // ============================================================

  const loadHistory = async () => {
    try {
      const { data } = await api.get(
        `/crop-history/${farmId}`
      );

      setHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load crop history:", err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [farmId]);

  // ============================================================
  // INPUT CHANGE
  // ============================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ============================================================
  // ISSUE SELECT
  // ============================================================

  const toggleIssue = (issue) => {
    setFormData((prev) => ({
      ...prev,
      issuesFaced: prev.issuesFaced.includes(issue)
        ? prev.issuesFaced.filter(
            (item) => item !== issue
          )
        : [...prev.issuesFaced, issue],
    }));
  };

  // ============================================================
  // SAVE CROP HISTORY
  // ============================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.cropName.trim()) {
      setError("Please enter crop name.");
      return;
    }

    if (!formData.season) {
      setError("Please select a season.");
      return;
    }

    try {
      setLoading(true);

      await api.post(
        `/crop-history/${farmId}`,
        formData
      );

      setMessage("Crop history saved successfully.");

      // Reset form
      setFormData({
        cropName: "",
        season: "Kharif",
        sownDate: "",
        harvestDate: "",
        yieldAmount: "",
        performanceRating: "Average",
        issuesFaced: [],
        notes: "",
      });

      // Reload history
      await loadHistory();
    } catch (err) {
      console.error("Save crop history error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to save crop history."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8f4]">

      <div className="max-w-6xl mx-auto px-5 sm:px-7 py-7">

        {/* BACK */}
        <Link
          to={`/farms/${farmId}`}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-6"
        >
          <FaArrowLeft size={12} />
          Back to Farm
        </Link>

        {/* HEADER */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <FaSeedling />
            <span className="text-sm font-semibold">
              Crop History
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Add Crop History
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Track what you have grown and build better
            farming decisions over time.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="mb-5 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
            {message}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
        >

          {/* TWO COLUMNS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* CROP NAME */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Crop Name
              </label>

              <input
                type="text"
                name="cropName"
                value={formData.cropName}
                onChange={handleChange}
                placeholder="e.g. Rice"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* SEASON */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Season
              </label>

              <select
                name="season"
                value={formData.season}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              >
                <option value="Kharif">Kharif</option>
                <option value="Rabi">Rabi</option>
                <option value="Zaid">Zaid</option>
                <option value="Summer">Summer</option>
                <option value="Winter">Winter</option>
              </select>
            </div>

            {/* SOWN DATE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sown Date
              </label>

              <input
                type="date"
                name="sownDate"
                value={formData.sownDate}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* HARVEST DATE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Harvest Date
              </label>

              <input
                type="date"
                name="harvestDate"
                value={formData.harvestDate}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* YIELD */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Yield (quintal/acre)
              </label>

              <input
                type="number"
                name="yieldAmount"
                value={formData.yieldAmount}
                onChange={handleChange}
                placeholder="e.g. 25"
                min="0"
                step="0.01"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* PERFORMANCE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Performance
              </label>

              <select
                name="performanceRating"
                value={formData.performanceRating}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              >
                <option value="Poor">Poor</option>
                <option value="Below Average">
                  Below Average
                </option>
                <option value="Average">
                  Average
                </option>
                <option value="Good">Good</option>
                <option value="Excellent">
                  Excellent
                </option>
              </select>
            </div>

          </div>

          {/* ISSUES */}
          <div className="mt-6">

            <label className="block text-sm font-medium text-gray-700 mb-3">
              Issues Faced
            </label>

            <div className="flex flex-wrap gap-3">

              {issues.map((issue) => {
                const selected =
                  formData.issuesFaced.includes(issue);

                return (
                  <button
                    key={issue}
                    type="button"
                    onClick={() =>
                      toggleIssue(issue)
                    }
                    className={`px-4 py-2 rounded-xl text-sm border transition ${
                      selected
                        ? "bg-green-100 text-green-700 border-green-300"
                        : "bg-white text-gray-600 border-gray-200 hover:border-green-300"
                    }`}
                  >
                    {issue}
                  </button>
                );
              })}

            </div>
          </div>

          {/* NOTES */}
          <div className="mt-6">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>

            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Any additional observations..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-none focus:border-green-500"
            />

          </div>

          {/* SAVE BUTTON */}
          <div className="flex justify-end mt-7">

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <FaSave size={14} />

              {loading
                ? "Saving..."
                : "Save Crop History"}
            </button>

          </div>

        </form>

        {/* EXISTING HISTORY */}
        {history.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <h2 className="text-xl font-bold text-gray-900 mb-5">
              Previous Crop History
            </h2>

            <div className="space-y-3">

              {history.map((item) => (
                <div
                  key={item._id}
                  className="border border-gray-100 rounded-xl p-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.cropName}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {item.season}
                        {item.yieldAmount
                          ? ` • ${item.yieldAmount} ${item.yieldUnit || "quintal/acre"}`
                          : ""}
                      </p>
                    </div>

                    {item.performanceRating && (
                      <span className="text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
                        {item.performanceRating}
                      </span>
                    )}

                  </div>
                </div>
              ))}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default CropHistory;
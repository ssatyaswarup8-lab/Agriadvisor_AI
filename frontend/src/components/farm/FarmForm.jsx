import { useState } from "react";
import {
  FaTractor,
  FaMapMarkerAlt,
  FaTint,
  FaSeedling,
  FaWater,
  FaLocationArrow,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import api from "../../services/api";

const FarmForm = ({ onCreated }) => {
  const [form, setForm] = useState({
    farmName: "",
    village: "",
    district: "",
    state: "",
    lat: "",
    lng: "",
    farmSize: "",
    waterAvailability: "Medium",
    irrigationType: "Rainfed",
    previousCrop: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        farmName: form.farmName,
        farmSize: Number(form.farmSize),
        waterAvailability: form.waterAvailability,
        irrigationType: form.irrigationType,
        previousCrop: form.previousCrop,

        location: {
          village: form.village,
          district: form.district,
          state: form.state,
          lat: form.lat ? Number(form.lat) : undefined,
          lng: form.lng ? Number(form.lng) : undefined,
        },
      };

      const { data } = await api.post("/farms", payload);

      onCreated(data);

      setForm({
        farmName: "",
        village: "",
        district: "",
        state: "",
        lat: "",
        lng: "",
        farmSize: "",
        waterAvailability: "Medium",
        irrigationType: "Rainfed",
        previousCrop: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create farm"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white border border-green-100 shadow-xl shadow-green-900/5">

      {/* Top Decorative Background */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50 pointer-events-none" />

      {/* Decorative circles */}
      <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-green-100/40 pointer-events-none" />
      <div className="absolute right-20 top-10 w-20 h-20 rounded-full bg-lime-100/40 pointer-events-none" />

      <div className="relative z-10 p-6 sm:p-8">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div className="flex items-center gap-4">

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 text-white flex items-center justify-center shadow-lg shadow-green-600/25">
                <FaTractor size={24} />
              </div>

              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow">
                <FaSeedling className="text-green-600" size={10} />
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-green-600">
                Farm Management
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-0.5">
                Add New Farm
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Tell us about your land to unlock personalized insights.
              </p>
            </div>

          </div>

          <div className="hidden sm:flex items-center gap-2 bg-green-50 border border-green-100 rounded-full px-3 py-2">
            <FaCheckCircle className="text-green-600" size={13} />
            <span className="text-xs font-semibold text-green-700">
              AI Ready
            </span>
          </div>

        </div>

        {/* ================= ERROR ================= */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3">

            <FaTimesCircle
              className="text-red-500 mt-0.5 flex-shrink-0"
              size={16}
            />

            <div>
              <p className="text-sm font-semibold text-red-700">
                Unable to save farm
              </p>

              <p className="text-xs text-red-600 mt-0.5">
                {error}
              </p>
            </div>

          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* ================= BASIC INFORMATION ================= */}
          <div className="mb-8">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-9 h-9 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <FaTractor size={14} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Basic Information
                </h3>

                <p className="text-xs text-gray-500">
                  Give your farm a name and specify its size.
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Farm Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  FARM NAME
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <div className="relative">

                  <FaSeedling
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500"
                    size={14}
                  />

                  <input
                    name="farmName"
                    required
                    value={form.farmName}
                    onChange={handleChange}
                    placeholder="e.g. North Field"
                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500"
                  />

                </div>
              </div>

              {/* Farm Size */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  FARM SIZE
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <div className="relative">

                  <FaLocationArrow
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500"
                    size={13}
                  />

                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    name="farmSize"
                    required
                    value={form.farmSize}
                    onChange={handleChange}
                    placeholder="e.g. 2.5"
                    className="w-full pl-11 pr-16 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500"
                  />

                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                    ACRES
                  </span>

                </div>
              </div>

            </div>
          </div>

          {/* ================= LOCATION ================= */}
          <div className="mb-8">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FaMapMarkerAlt size={14} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Farm Location
                </h3>

                <p className="text-xs text-gray-500">
                  Add your farm's geographical information.
                </p>
              </div>

            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 sm:p-5">

              {/* Administrative Location */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">
                    VILLAGE
                  </label>

                  <input
                    name="village"
                    value={form.village}
                    onChange={handleChange}
                    placeholder="Village name"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">
                    DISTRICT
                  </label>

                  <input
                    name="district"
                    value={form.district}
                    onChange={handleChange}
                    placeholder="District"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2">
                    STATE
                  </label>

                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition"
                  />
                </div>

              </div>

              {/* Coordinates */}
              <div className="mt-5 pt-5 border-t border-gray-200">

                <div className="flex items-center gap-2 mb-3">

                  <FaLocationArrow
                    className="text-blue-500"
                    size={11}
                  />

                  <span className="text-xs font-bold text-gray-600">
                    GPS COORDINATES
                  </span>

                  <span className="text-[10px] text-gray-400">
                    (Optional)
                  </span>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <input
                      type="number"
                      step="any"
                      name="lat"
                      value={form.lat}
                      onChange={handleChange}
                      placeholder="Latitude  •  e.g. 20.2961"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition"
                    />
                  </div>

                  <div>
                    <input
                      type="number"
                      step="any"
                      name="lng"
                      value={form.lng}
                      onChange={handleChange}
                      placeholder="Longitude  •  e.g. 85.8245"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition"
                    />
                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* ================= WATER & IRRIGATION ================= */}
          <div className="mb-8">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                <FaWater size={14} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Water & Irrigation
                </h3>

                <p className="text-xs text-gray-500">
                  Help AI understand your farm's water conditions.
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Water Availability */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  WATER AVAILABILITY
                </label>

                <div className="relative">

                  <FaTint
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 pointer-events-none"
                    size={14}
                  />

                  <select
                    name="waterAvailability"
                    value={form.waterAvailability}
                    onChange={handleChange}
                    className="appearance-none w-full pl-11 pr-10 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-500/10 focus:border-cyan-500 transition cursor-pointer"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>

                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    ▼
                  </div>

                </div>

              </div>

              {/* Irrigation */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  IRRIGATION TYPE
                </label>

                <div className="relative">

                  <FaWater
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none"
                    size={13}
                  />

                  <select
                    name="irrigationType"
                    value={form.irrigationType}
                    onChange={handleChange}
                    className="appearance-none w-full pl-11 pr-10 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition cursor-pointer"
                  >
                    <option>Rainfed</option>
                    <option>Canal</option>
                    <option>Borewell</option>
                    <option>Drip</option>
                    <option>Sprinkler</option>
                    <option>Other</option>
                  </select>

                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    ▼
                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* ================= CROP HISTORY ================= */}
          <div className="mb-8">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <FaSeedling size={14} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Crop History
                </h3>

                <p className="text-xs text-gray-500">
                  Previous crop helps improve AI recommendations.
                </p>
              </div>

            </div>

            <div className="relative">

              <FaSeedling
                className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500"
                size={14}
              />

              <input
                name="previousCrop"
                value={form.previousCrop}
                onChange={handleChange}
                placeholder="e.g. Rice, Wheat, Maize"
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition"
              />

            </div>
          </div>

          {/* ================= AI INFO ================= */}
          <div className="rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 p-4 mb-6">

            <div className="flex items-start gap-3">

              <div className="w-9 h-9 rounded-xl bg-white text-green-600 flex items-center justify-center shadow-sm flex-shrink-0">
                <FaSeedling size={15} />
              </div>

              <div>
                <p className="text-sm font-bold text-green-900">
                  Why do we need this information?
                </p>

                <p className="text-xs text-green-700 leading-relaxed mt-1">
                  AgriAdvisor AI uses your farm size, location, water
                  availability and crop history to generate smarter,
                  farm-specific recommendations.
                </p>
              </div>

            </div>

          </div>

          {/* ================= BUTTONS ================= */}
          <div className="flex flex-col sm:flex-row gap-3">

            <button
              type="submit"
              disabled={loading}
              className="group flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-600/20 hover:shadow-xl hover:shadow-green-600/25 disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Saving Farm...
                </>
              ) : (
                <>
                  <FaCheckCircle size={14} />
                  Save Farm & Continue
                </>
              )}

            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default FarmForm;
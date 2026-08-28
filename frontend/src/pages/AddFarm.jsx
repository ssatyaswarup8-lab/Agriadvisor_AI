import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaSave,
  FaMapMarkerAlt,
} from "react-icons/fa";

import api from "../services/api";

const AddFarm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.farmName.trim() ||
      !formData.farmSize ||
      !formData.waterAvailability
    ) {
      setError(
        "Please fill Farm Name, Farm Size and Water Availability."
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        farmName: formData.farmName,
        location: {
          village: formData.village,
          district: formData.district,
          state: formData.state,
          lat: formData.lat
            ? Number(formData.lat)
            : undefined,
          lng: formData.lng
            ? Number(formData.lng)
            : undefined,
        },
        farmSize: Number(formData.farmSize),
        waterAvailability:
          formData.waterAvailability,
        irrigationType:
          formData.irrigationType,
        previousCrop:
          formData.previousCrop,
      };

      const { data } = await api.post(
        "/farms",
        payload
      );

      navigate(`/farms/${data._id}`);
    } catch (err) {
      console.error("Create farm error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create farm."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8f4]">

      <div className="max-w-4xl mx-auto px-5 py-7">

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-6"
        >
          <FaArrowLeft size={12} />
          Back to Dashboard
        </Link>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Add New Farm
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Add your farm details to get personalized
            crop recommendations.
          </p>
        </div>

        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
        >

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* FARM NAME */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Farm Name *
              </label>

              <input
                type="text"
                name="farmName"
                value={formData.farmName}
                onChange={handleChange}
                placeholder="e.g. My Green Farm"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* VILLAGE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Village
              </label>

              <input
                type="text"
                name="village"
                value={formData.village}
                onChange={handleChange}
                placeholder="Village name"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* DISTRICT */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                District
              </label>

              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                placeholder="District"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* STATE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* FARM SIZE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Farm Size (acres) *
              </label>

              <input
                type="number"
                name="farmSize"
                value={formData.farmSize}
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder="e.g. 5"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* WATER */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Water Availability *
              </label>

              <select
                name="waterAvailability"
                value={formData.waterAvailability}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* IRRIGATION */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Irrigation Type
              </label>

              <select
                name="irrigationType"
                value={formData.irrigationType}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              >
                <option value="Rainfed">
                  Rainfed
                </option>
                <option value="Canal">Canal</option>
                <option value="Borewell">
                  Borewell
                </option>
                <option value="Drip">Drip</option>
                <option value="Sprinkler">
                  Sprinkler
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* PREVIOUS CROP */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Previous Crop
              </label>

              <input
                type="text"
                name="previousCrop"
                value={formData.previousCrop}
                onChange={handleChange}
                placeholder="e.g. Rice"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* LAT */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude
              </label>

              <input
                type="number"
                name="lat"
                value={formData.lat}
                onChange={handleChange}
                step="any"
                placeholder="e.g. 20.2961"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

            {/* LNG */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude
              </label>

              <input
                type="number"
                name="lng"
                value={formData.lng}
                onChange={handleChange}
                step="any"
                placeholder="e.g. 85.8245"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500"
              />
            </div>

          </div>

          <div className="mt-6 bg-green-50 rounded-xl p-4 flex gap-3">
            <FaMapMarkerAlt className="text-green-600 mt-1" />

            <p className="text-sm text-green-700">
              Latitude and longitude are used for
              weather-based crop recommendations.
            </p>
          </div>

          {/* SAVE */}
          <div className="flex justify-end mt-7">

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition disabled:opacity-60"
            >
              <FaSave size={14} />

              {loading
                ? "Creating..."
                : "Create Farm"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default AddFarm;
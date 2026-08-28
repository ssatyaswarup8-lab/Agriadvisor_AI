import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaTint,
  FaSeedling,
  FaPlus,
  FaTimes,
  FaMagic,
  FaFlask,
  FaChartLine,
  FaTractor,
  FaWater,
  FaLeaf,
  FaCloudSun,
  FaBrain,
  FaDownload,
  FaChevronRight,
  FaCircle,
} from "react-icons/fa";

import api from "../services/api";

import SoilForm from "../components/soil/SoilForm";
import WeatherCard from "../components/weather/WeatherCard";
import ForecastChart from "../components/weather/ForecastChart";
import CropHistoryForm from "../components/history/CropHistoryForm";
import CropHistoryTimeline from "../components/history/CropHistoryTimeline";
import AIAnalyticsInsights from "../components/analytics/AIAnalyticsInsights";
import RiskAlerts from "../components/alerts/RiskAlerts";
import ExportButton from "../components/common/ExportButton";

const FarmDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [farm, setFarm] = useState(null);
  const [soilRecord, setSoilRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showSoilForm, setShowSoilForm] = useState(false);

  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState("");

  const [cropHistory, setCropHistory] = useState([]);
  const [showHistoryForm, setShowHistoryForm] = useState(false);

  // ================= FETCH FARM =================

  const fetchFarm = async () => {
    try {
      setLoading(true);

      const { data } = await api.get(`/farms/${id}`);

      setFarm(data.farm);
      setSoilRecord(data.soilRecord);
    } catch (err) {
      console.error("Failed to load farm:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFarm();
  }, [id]);

  // ================= FETCH WEATHER =================

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setWeatherError("");

        const { data } = await api.get(`/weather/${id}`);

        setWeather(data);
      } catch (err) {
        setWeatherError(
          err.response?.data?.message || "Weather information unavailable"
        );
      }
    };

    fetchWeather();
  }, [id]);

  // ================= FETCH CROP HISTORY =================

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await api.get(`/crop-history/${id}`);

        setCropHistory(data);
      } catch (err) {
        console.error("Failed to load crop history:", err);
      }
    };

    fetchHistory();
  }, [id]);

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f8f3] p-6">
        <div className="max-w-7xl mx-auto animate-pulse">

          <div className="h-5 w-32 bg-gray-200 rounded mb-6" />

          <div className="h-64 bg-white rounded-3xl mb-6" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-32 bg-white rounded-2xl"
              />
            ))}
          </div>

          <div className="h-64 bg-white rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!farm) {
    return (
      <div className="min-h-screen bg-[#f4f8f3] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10 text-center max-w-md">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mb-5">
            <FaTractor size={26} />
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            Farm not found
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            We couldn't find the farm you're looking for.
          </p>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 mt-6 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition"
          >
            <FaArrowLeft size={12} />
            Back to Dashboard
          </Link>

        </div>
      </div>
    );
  }

  const location =
    [
      farm.location?.village,
      farm.location?.district,
      farm.location?.state,
    ]
      .filter(Boolean)
      .join(", ") || "Location not specified";

  return (
    <div className="min-h-screen bg-[#f4f8f3]">

      {/* =====================================================
          TOP NAVIGATION
      ====================================================== */}

      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-green-100">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">

          <div className="flex items-center justify-between">

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700 transition"
            >
              <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                <FaArrowLeft size={12} />
              </div>

              <span className="hidden sm:inline">
                Back to Dashboard
              </span>
            </Link>

            <div className="flex items-center gap-2">

              <div className="hidden sm:flex items-center gap-2 bg-green-50 border border-green-100 rounded-full px-3 py-1.5">

                <FaCircle
                  className="text-green-500"
                  size={7}
                />

                <span className="text-xs font-medium text-green-700">
                  Farm Active
                </span>

              </div>

              <button
                onClick={() =>
                  navigate(`/farms/${farm._id}/deep-analytics`)
                }
                className="hidden sm:flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl text-xs font-semibold transition"
              >
                <FaChartLine size={11} />
                Analytics
              </button>

            </div>

          </div>

        </div>

      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7">

        {/* =====================================================
            HERO FARM HEADER
        ====================================================== */}

        <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#123c28] via-[#14532d] to-[#087f5b] text-white shadow-2xl mb-6">

          {/* Background decorations */}

          <div className="absolute -right-24 -top-28 w-80 h-80 rounded-full bg-white/5" />

          <div className="absolute right-24 -bottom-40 w-96 h-96 rounded-full bg-lime-300/10" />

          <div className="absolute left-1/2 top-0 w-40 h-40 rounded-full bg-green-300/5" />

          <div className="relative z-10 p-6 sm:p-9">

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">

              <div>

                {/* Badge */}

                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-full px-3 py-1.5 text-xs text-green-100 mb-5">

                  <FaLeaf />

                  Smart Farm

                </div>

                {/* Farm name */}

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">

                  {farm.farmName}

                </h1>

                {/* Location */}

                <div className="flex items-center gap-2 mt-3 text-green-100 text-sm">

                  <FaMapMarkerAlt />

                  <span>{location}</span>

                </div>

                <p className="mt-4 text-sm text-green-100 max-w-2xl leading-relaxed">

                  Your intelligent farming command center. Monitor your
                  land, soil, weather conditions and make data-driven
                  agricultural decisions.

                </p>

              </div>

              {/* Hero Actions */}

              <div className="flex flex-wrap gap-3">

                <button
                  onClick={() =>
                    navigate(
                      `/farms/${farm._id}/recommendations`
                    )
                  }
                  className="flex items-center gap-2 bg-white text-green-800 hover:bg-green-50 px-5 py-3 rounded-xl text-sm font-bold shadow-xl transition"
                >
                  <FaMagic size={13} />
                  Crop Recommendation
                </button>

                <button
                  onClick={() =>
                    navigate(`/farms/${farm._id}/whatif`)
                  }
                  className="flex items-center gap-2 bg-white/10 border border-white/20 hover:bg-white/20 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  <FaFlask size={13} />
                  What-If Simulator
                </button>

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            FARM OVERVIEW STATS
        ====================================================== */}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">

          {/* Farm Size */}

          <div className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <FaTractor />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Area
              </span>

            </div>

            <p className="text-2xl font-black text-gray-900 mt-4">
              {farm.farmSize}
              <span className="text-sm font-medium text-gray-400 ml-1">
                acres
              </span>
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Total cultivated land
            </p>

          </div>

          {/* Water */}

          <div className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FaWater />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Water
              </span>

            </div>

            <p className="text-xl font-black text-gray-900 mt-4">
              {farm.waterAvailability || "Unknown"}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Water availability
            </p>

          </div>

          {/* Irrigation */}

          <div className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                <FaTint />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                System
              </span>

            </div>

            <p className="text-xl font-black text-gray-900 mt-4">
              {farm.irrigationType || "Unknown"}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Irrigation method
            </p>

          </div>

          {/* Previous Crop */}

          <div className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-lime-50 text-lime-700 flex items-center justify-center">
                <FaSeedling />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                History
              </span>

            </div>

            <p className="text-xl font-black text-gray-900 mt-4 truncate">
              {farm.previousCrop || "None"}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Previous crop
            </p>

          </div>

        </section>

        {/* =====================================================
            QUICK ACTIONS
        ====================================================== */}

        <section className="mb-7">

          <div className="flex items-center justify-between mb-4">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-green-600">
                Farm intelligence
              </p>

              <h2 className="text-xl font-black text-gray-900 mt-1">
                Quick Actions
              </h2>

            </div>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Recommendation */}

            <button
              onClick={() =>
                navigate(
                  `/farms/${farm._id}/recommendations`
                )
              }
              className="group text-left bg-gradient-to-br from-green-600 to-emerald-700 text-white rounded-2xl p-5 shadow-lg shadow-green-700/15 hover:-translate-y-1 hover:shadow-xl transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <FaMagic />
                </div>

                <FaChevronRight
                  className="opacity-50 group-hover:translate-x-1 transition"
                  size={12}
                />

              </div>

              <h3 className="font-bold mt-5">
                AI Crop Recommendation
              </h3>

              <p className="text-xs text-green-100 mt-1 leading-relaxed">
                Find crops best suited to your farm conditions.
              </p>

            </button>

            {/* What If */}

            <button
              onClick={() =>
                navigate(`/farms/${farm._id}/whatif`)
              }
              className="group text-left bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-2xl p-5 shadow-lg shadow-purple-700/15 hover:-translate-y-1 hover:shadow-xl transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <FaFlask />
                </div>

                <FaChevronRight
                  className="opacity-50 group-hover:translate-x-1 transition"
                  size={12}
                />

              </div>

              <h3 className="font-bold mt-5">
                What-If Simulator
              </h3>

              <p className="text-xs text-purple-100 mt-1 leading-relaxed">
                Simulate different farming scenarios.
              </p>

            </button>

            {/* Analytics */}

            <button
              onClick={() =>
                navigate(`/farms/${farm._id}/deep-analytics`)
              }
              className="group text-left bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-xl transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <FaChartLine />
                </div>

                <FaChevronRight
                  className="text-gray-300 group-hover:text-sky-500 group-hover:translate-x-1 transition"
                  size={12}
                />

              </div>

              <h3 className="font-bold text-gray-900 mt-5">
                Deep Analytics
              </h3>

              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Analyze your farm data and performance.
              </p>

            </button>

            {/* AI */}

            <div className="group bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl transition">

              <div className="flex items-center justify-between">

                <div className="w-10 h-10 rounded-xl bg-white text-indigo-600 flex items-center justify-center shadow-sm">
                  <FaBrain />
                </div>

                <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-500 bg-white px-2 py-1 rounded-full">
                  AI
                </span>

              </div>

              <h3 className="font-bold text-gray-900 mt-5">
                Smart Insights
              </h3>

              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                AI-powered insights based on your farm data.
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            SOIL SECTION
        ====================================================== */}

        <section className="mb-7">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
                Soil intelligence
              </p>

              <h2 className="text-xl font-black text-gray-900 mt-1">
                Soil Health
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Monitor the condition of your agricultural soil.
              </p>

            </div>

            <div className="flex gap-2">

              {soilRecord && !showSoilForm && (
                <button
                  onClick={() => setShowSoilForm(true)}
                  className="px-4 py-2 bg-white border border-gray-200 hover:border-green-300 hover:text-green-700 rounded-xl text-xs font-semibold transition"
                >
                  Update Soil
                </button>
              )}

              <button
                onClick={() =>
                  navigate(`/farms/${farm._id}/deep-analytics`)
                }
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl text-xs font-semibold transition"
              >
                <FaChartLine size={11} />
                Analytics
              </button>

            </div>

          </div>

          {soilRecord && !showSoilForm ? (

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

              <div className="p-6">

                <div className="flex items-center gap-3 mb-6">

                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <FaLeaf size={20} />
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Current Soil Profile
                    </h3>

                    <p className="text-xs text-gray-500">
                      Latest available soil measurements
                    </p>

                  </div>

                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">

                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Soil Type
                    </p>
                    <p className="font-bold text-gray-900 mt-2">
                      {soilRecord.soilType || "—"}
                    </p>
                  </div>

                  <div className="bg-green-50 rounded-2xl p-4">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-green-600">
                      pH
                    </p>
                    <p className="font-bold text-gray-900 mt-2">
                      {soilRecord.pH ?? "—"}
                    </p>
                  </div>

                  <div className="bg-blue-50 rounded-2xl p-4">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-blue-600">
                      Nitrogen
                    </p>
                    <p className="font-bold text-gray-900 mt-2">
                      {soilRecord.nitrogen ?? "—"}
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded-2xl p-4">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-purple-600">
                      Phosphorus
                    </p>
                    <p className="font-bold text-gray-900 mt-2">
                      {soilRecord.phosphorus ?? "—"}
                    </p>
                  </div>

                  <div className="bg-orange-50 rounded-2xl p-4">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-orange-600">
                      Potassium
                    </p>
                    <p className="font-bold text-gray-900 mt-2">
                      {soilRecord.potassium ?? "—"}
                    </p>
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">
                      Organic Carbon
                    </p>
                    <p className="font-bold text-gray-900 mt-2">
                      {soilRecord.organicCarbon ?? "—"}
                    </p>
                  </div>

                </div>

              </div>

            </div>

          ) : (

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <SoilForm
                farmId={farm._id}
                onSaved={(rec) => {
                  setSoilRecord(rec);
                  setShowSoilForm(false);
                }}
              />
            </div>

          )}

        </section>

        {/* =====================================================
            WEATHER
        ====================================================== */}

        <section className="mb-7">

          <div className="flex items-end justify-between mb-4">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                Live conditions
              </p>

              <h2 className="text-xl font-black text-gray-900 mt-1">
                Weather Intelligence
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Current conditions and upcoming forecast for your farm.
              </p>

            </div>

            <div className="hidden sm:flex w-11 h-11 rounded-xl bg-sky-50 text-sky-600 items-center justify-center">
              <FaCloudSun size={20} />
            </div>

          </div>

          {weatherError ? (

            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-white text-amber-500 flex items-center justify-center">
                <FaCloudSun />
              </div>

              <div>

                <p className="font-semibold text-amber-800">
                  Weather unavailable
                </p>

                <p className="text-xs text-amber-700 mt-1">
                  {weatherError}
                </p>

              </div>

            </div>

          ) : weather ? (

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

              <div className="lg:col-span-1 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <WeatherCard current={weather.current} />
              </div>

              <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-2 overflow-hidden">
                <ForecastChart forecast={weather.forecast} />
              </div>

            </div>

          ) : (

            <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">

              <div className="w-12 h-12 mx-auto rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center mb-3 animate-pulse">
                <FaCloudSun />
              </div>

              <p className="text-sm text-gray-400">
                Loading weather intelligence...
              </p>

            </div>

          )}

        </section>

        {/* =====================================================
            RISK ALERTS
        ====================================================== */}

        <section className="mb-7">

          <RiskAlerts farmId={id} />

        </section>

        {/* =====================================================
            CROP HISTORY
        ====================================================== */}

        <section className="mb-7">

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-4">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-green-600">
                Farm records
              </p>

              <h2 className="text-xl font-black text-gray-900 mt-1">
                Crop History
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Track what you've grown and build better decisions over time.
              </p>

            </div>

            <div className="flex flex-wrap gap-2">

              <ExportButton
                endpoint={`/export/crop-history/${id}`}
                filename={`crop-history-${farm.farmName}.csv`}
                label="Export History"
              />

              <ExportButton
                endpoint={`/export/recommendations/${id}`}
                filename={`recommendations-${farm.farmName}.csv`}
                label="Export Recommendations"
              />

              <button
                onClick={() =>
                  setShowHistoryForm(!showHistoryForm)
                }
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition shadow-lg shadow-green-600/15"
              >
                {showHistoryForm ? (
                  <FaTimes size={11} />
                ) : (
                  <FaPlus size={11} />
                )}

                {showHistoryForm
                  ? "Cancel"
                  : "Add Crop"}
              </button>

            </div>

          </div>

          {showHistoryForm && (

            <div className="mb-5 bg-white rounded-3xl border border-green-100 shadow-sm p-6">

              <CropHistoryForm
                farmId={id}
                onSaved={(entry) => {
                  setCropHistory([
                    entry,
                    ...cropHistory,
                  ]);

                  setShowHistoryForm(false);
                }}
              />

            </div>

          )}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">

            {cropHistory.length > 0 ? (

              <CropHistoryTimeline
                history={cropHistory}
              />

            ) : (

              <div className="py-12 text-center">

                <div className="w-14 h-14 mx-auto rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mb-4">
                  <FaSeedling size={22} />
                </div>

                <h3 className="font-bold text-gray-900">
                  No crop history yet
                </h3>

                <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
                  Start recording your crops to build a
                  useful farming history.
                </p>

                <button
                  onClick={() =>
                    setShowHistoryForm(true)
                  }
                  className="mt-5 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition"
                >
                  <FaPlus size={11} />
                  Add First Crop
                </button>

              </div>

            )}

          </div>

        </section>

        {/* =====================================================
            AI ANALYTICS
        ====================================================== */}

        <section className="mb-10">

          <div className="flex items-end justify-between mb-4">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Artificial Intelligence
              </p>

              <h2 className="text-xl font-black text-gray-900 mt-1">
                AI Farm Insights
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Intelligent recommendations generated from your farm data.
              </p>

            </div>

            <div className="hidden sm:flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-600 px-3 py-2 rounded-xl text-xs font-semibold">

              <FaBrain />

              AI Powered

            </div>

          </div>

          <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-3xl border border-indigo-100 p-1">

            <AIAnalyticsInsights
              scope="farm"
              farmId={id}
            />

          </div>

        </section>

        {/* =====================================================
            FOOTER ACTION BAR
        ====================================================== */}

        <section className="rounded-3xl bg-gray-900 text-white p-6 sm:p-7 mb-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

            <div>

              <div className="flex items-center gap-2">

                <FaLeaf className="text-green-400" />

                <span className="text-xs font-bold uppercase tracking-widest text-green-400">
                  AgriAdvisor AI
                </span>

              </div>

              <h3 className="text-xl font-bold mt-2">
                Make smarter decisions for your farm.
              </h3>

              <p className="text-sm text-gray-400 mt-1">
                Use your farm data to improve productivity and plan ahead.
              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={() =>
                  navigate(
                    `/farms/${farm._id}/recommendations`
                  )
                }
                className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-gray-950 px-5 py-2.5 rounded-xl text-sm font-bold transition"
              >
                <FaMagic size={12} />
                Get Recommendation
              </button>

              <Link
                to="/dashboard"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 px-5 py-2.5 rounded-xl text-sm font-semibold transition"
              >
                Dashboard
                <FaChevronRight size={10} />
              </Link>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
};

export default FarmDetails;
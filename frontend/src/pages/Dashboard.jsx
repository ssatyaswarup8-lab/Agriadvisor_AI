// frontend/src/pages/Dashboard.jsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPlus,
  FaTimes,
  FaChartLine,
  FaSeedling,
  FaCloudSun,
  FaRobot,
  FaArrowRight,
  FaLeaf,
  FaLightbulb,
  FaChevronRight,
  FaBell,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import FarmForm from "../components/farm/FarmForm";
import FarmList from "../components/farm/FarmList";

import GeminiModal from "../components/ai/GeminiModal";
const Dashboard = () => {
  const { user, logout } = useAuth();

  const [farms, setFarms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchFarms = async () => {
    try {
      const { data } = await api.get("/farms");
      setFarms(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load farms:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFarms();
  }, []);

  const handleCreated = (farm) => {
    setFarms((prev) => [farm, ...prev]);
    setShowForm(false);
  };

  const firstName = user?.name?.split(" ")[0] || "Farmer";
  const initial = user?.name?.charAt(0)?.toUpperCase() || "F";

  return (
    <div className="min-h-screen bg-[#f4f7f1] text-[#202b20]">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#e2e9df] bg-white/90 backdrop-blur-xl">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] flex items-center justify-between">

            {/* LOGO */}
            <Link to="/dashboard" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-green-400 blur-lg opacity-20 group-hover:opacity-40 transition" />

                <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-[#35b957] to-[#08752e] flex items-center justify-center text-white shadow-lg shadow-green-900/20">
                  <FaLeaf size={20} />
                </div>
              </div>

              <div className="hidden sm:block">
                <h1 className="text-[17px] font-extrabold tracking-tight text-[#19351f]">
                  AgriAdvisor
                  <span className="text-green-600"> AI</span>
                </h1>

                <p className="text-[10px] text-gray-400 font-medium tracking-wide">
                  SMART FARMING PLATFORM
                </p>
              </div>
            </Link>

            {/* NAV LINKS */}
            <nav className="hidden lg:flex items-center gap-1">

              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-xl bg-green-50 text-green-700 text-sm font-semibold"
              >
                Dashboard
              </Link>

              <Link
                to="/crops"
                className="px-4 py-2 rounded-xl text-gray-500 hover:text-green-700 hover:bg-green-50 text-sm font-medium transition"
              >
                Crop Library
              </Link>

              <Link
                to="/analytics"
                className="px-4 py-2 rounded-xl text-gray-500 hover:text-green-700 hover:bg-green-50 text-sm font-medium transition"
              >
                Analytics
              </Link>

            </nav>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-2 sm:gap-3">

              {/* Notification */}
              <button
                className="hidden sm:flex relative w-10 h-10 items-center justify-center rounded-xl border border-gray-100 bg-white text-gray-500 hover:text-green-600 hover:border-green-200 transition"
                title="Notifications"
              >
                <FaBell size={14} />

                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-green-500 rounded-full ring-2 ring-white" />
              </button>

              {/* Profile */}
              <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-gray-200">

                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-green-700 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                  {initial}
                </div>

                <div className="hidden md:block leading-tight">
                  <p className="text-xs font-bold text-gray-800">
                    {user?.name || "Farmer"}
                  </p>

                  <p className="text-[10px] text-green-600 font-medium">
                    Farm Owner
                  </p>
                </div>

              </div>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 hover:text-red-600 px-3 py-2.5 rounded-xl hover:bg-red-50 transition"
              >
                <FaSignOutAlt size={13} />
                <span className="hidden sm:inline">Logout</span>
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-[28px] min-h-[330px] mb-7 shadow-[0_20px_60px_rgba(25,75,35,0.15)]">

          <div className="absolute inset-0 bg-gradient-to-br from-[#073b1c] via-[#0b632d] to-[#159447]" />

          <div className="absolute -top-32 -right-20 w-[420px] h-[420px] rounded-full bg-lime-300/10 blur-2xl" />

          <div className="absolute -bottom-40 right-[20%] w-[450px] h-[450px] rounded-full bg-green-300/10 blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />

          <FaLeaf
            className="absolute right-12 top-10 text-white/5 rotate-[-20deg]"
            size={170}
          />

          <FaLeaf
            className="absolute right-44 bottom-[-25px] text-white/[0.04] rotate-45"
            size={130}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-[330px] p-7 sm:p-10 lg:p-12">

            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-green-100 text-xs font-semibold mb-5">
                <span className="w-2 h-2 rounded-full bg-lime-300 animate-pulse" />
                AI-powered agriculture platform
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] font-extrabold tracking-tight text-white">
                Good evening{" "}
                <span className="text-lime-300">
                  {firstName}
                </span>
                <span className="ml-2">🌾</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-green-100/90 leading-relaxed max-w-xl">
                Make smarter farming decisions with AI-powered crop
                recommendations, soil insights, weather intelligence and
                farm analytics — all in one place.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">

                <button
                  onClick={() => setShowForm(true)}
                  className="group flex items-center gap-2.5 bg-white text-green-800 px-5 py-3 rounded-xl text-sm font-bold shadow-xl shadow-black/10 hover:-translate-y-0.5 hover:bg-green-50 transition"
                >
                  <span className="w-6 h-6 rounded-lg bg-green-100 flex items-center justify-center">
                    <FaPlus size={10} />
                  </span>

                  Add New Farm

                  <FaArrowRight
                    size={10}
                    className="group-hover:translate-x-1 transition"
                  />
                </button>

                <Link
                  to="/crops"
                  className="flex items-center gap-2.5 px-5 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md text-white text-sm font-semibold hover:bg-white/20 transition"
                >
                  <FaSeedling size={14} />
                  Explore Crops
                </Link>

              </div>
            </div>

            {/* HERO FARM CARD */}
            <div className="hidden lg:block relative w-[330px] mr-4">

              <div className="absolute inset-0 bg-lime-300/20 blur-3xl rounded-full" />

              <div className="relative rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl p-5 shadow-2xl">

                <div className="flex items-center justify-between mb-5">

                  <div>
                    <p className="text-[10px] text-green-100 uppercase tracking-wider">
                      Farm Overview
                    </p>

                    <p className="text-white font-bold mt-1">
                      Your Agriculture
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <FaLeaf className="text-lime-300" />
                  </div>

                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div className="rounded-2xl bg-black/10 border border-white/10 p-3">
                    <p className="text-[10px] text-green-100">
                      MY FARMS
                    </p>

                    <p className="text-2xl font-extrabold text-white mt-1">
                      {farms.length}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-black/10 border border-white/10 p-3">
                    <p className="text-[10px] text-green-100">
                      STATUS
                    </p>

                    <p className="text-sm font-bold text-lime-300 mt-2">
                      ● Active
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => setShowAI(true)}
                  className="mt-3 w-full rounded-2xl bg-white/10 border border-white/10 p-3 flex items-center gap-3 text-left hover:bg-white/20 transition"
                >

                  <div className="w-9 h-9 rounded-xl bg-lime-300/20 flex items-center justify-center">
                    <FaRobot className="text-lime-300" size={14} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-white">
                      AI Advisor Ready
                    </p>

                    <p className="text-[10px] text-green-100">
                      Ask your farming questions
                    </p>
                  </div>

                </button>

              </div>
            </div>

          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">

          <div className="group bg-white rounded-2xl border border-[#e6ece3] p-4 sm:p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:scale-110 transition">
                <FaLeaf />
              </div>

              <span className="text-[9px] font-bold uppercase tracking-wide text-green-700 bg-green-50 px-2 py-1 rounded-full">
                Active
              </span>

            </div>

            <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-5">
              {farms.length}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Registered Farms
            </p>

          </div>

          <Link
            to="/analytics"
            className="group bg-white rounded-2xl border border-[#e6ece3] p-4 sm:p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition">
                <FaChartLine />
              </div>

              <FaChevronRight
                className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition"
                size={12}
              />

            </div>

            <p className="text-base sm:text-lg font-extrabold text-gray-900 mt-5">
              Analytics
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Track farm performance
            </p>

          </Link>

          <Link
            to="/crops"
            className="group bg-white rounded-2xl border border-[#e6ece3] p-4 sm:p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition">
                <FaSeedling />
              </div>

              <FaChevronRight
                className="text-gray-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition"
                size={12}
              />

            </div>

            <p className="text-base sm:text-lg font-extrabold text-gray-900 mt-5">
              Crop Library
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Explore farming knowledge
            </p>

          </Link>

          <div className="group bg-white rounded-2xl border border-[#e6ece3] p-4 sm:p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex items-start justify-between">

              <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center group-hover:scale-110 transition">
                <FaCloudSun />
              </div>

              <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                LIVE
              </span>

            </div>

            <p className="text-base sm:text-lg font-extrabold text-gray-900 mt-5">
              Weather
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Farm-specific forecasts
            </p>

          </div>

        </section>

        {/* FARMS */}
        <section className="mb-8">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">

            <div>

              <div className="flex items-center gap-2 mb-1">

                <span className="w-2 h-6 rounded-full bg-green-500" />

                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  Your Farms
                </h2>

              </div>

              <p className="text-sm text-gray-500 ml-4">
                Monitor and manage your agricultural land
              </p>

            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="self-start sm:self-auto flex items-center justify-center gap-2 bg-[#16803d] hover:bg-[#116b32] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-green-700/20 hover:-translate-y-0.5 transition"
            >
              {showForm ? <FaTimes size={12} /> : <FaPlus size={12} />}
              {showForm ? "Close Form" : "Add Farm"}
            </button>

          </div>

          {showForm && (
            <div className="mb-6 bg-white rounded-3xl border border-green-100 p-5 sm:p-6 shadow-[0_15px_45px_rgba(30,80,40,0.08)]">
              <FarmForm onCreated={handleCreated} />
            </div>
          )}

          {loading ? (

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {[1, 2, 3].map((item) => (

                <div
                  key={item}
                  className="h-52 rounded-3xl bg-white border border-gray-100 overflow-hidden"
                >

                  <div className="h-24 bg-gray-100 animate-pulse" />

                  <div className="p-5 space-y-3">

                    <div className="h-4 bg-gray-100 rounded animate-pulse w-2/3" />

                    <div className="h-3 bg-gray-100 rounded animate-pulse w-1/2" />

                    <div className="h-8 bg-gray-100 rounded animate-pulse w-full mt-4" />

                  </div>

                </div>

              ))}

            </div>

          ) : farms.length > 0 ? (

            <FarmList farms={farms} />

          ) : (

            <div className="relative overflow-hidden bg-white rounded-[28px] border border-dashed border-green-200 p-10 sm:p-14 text-center">

              <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-green-50 -translate-x-1/2 -translate-y-1/2" />

              <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-lime-50 translate-x-1/3 translate-y-1/3" />

              <div className="relative">

                <div className="relative w-20 h-20 mx-auto rounded-[24px] bg-gradient-to-br from-green-50 to-emerald-100 text-green-600 flex items-center justify-center mb-5">

                  <FaSeedling size={30} />

                  <span className="absolute -right-1 -top-1 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center">
                    <FaPlus size={9} />
                  </span>

                </div>

                <h3 className="text-lg font-extrabold text-gray-900">
                  Your farm dashboard starts here
                </h3>

                <p className="text-sm text-gray-500 max-w-lg mx-auto mt-2 leading-relaxed">
                  Add your first farm to unlock personalized crop
                  recommendations, soil analysis, weather intelligence
                  and AI-powered farming insights.
                </p>

                <button
                  onClick={() => setShowForm(true)}
                  className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-green-600/20 transition"
                >
                  <FaPlus size={11} />
                  Add Your First Farm
                </button>

              </div>

            </div>

          )}

        </section>

        {/* SMART FARMING TOOLS */}
        <section className="mb-8">

          <div className="flex items-end justify-between mb-5">

            <div>

              <div className="flex items-center gap-2 mb-1">

                <div className="w-8 h-8 rounded-xl bg-yellow-50 text-yellow-500 flex items-center justify-center">
                  <FaLightbulb size={14} />
                </div>

                <h2 className="text-xl font-extrabold text-gray-900">
                  Smart Farming Tools
                </h2>

              </div>

              <p className="text-sm text-gray-500 ml-10">
                Technology that helps you make better decisions
              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-3 gap-5">

            {/* CROP KNOWLEDGE */}
            <Link
              to="/crops"
              className="group relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-6 hover:border-green-200 hover:shadow-[0_20px_45px_rgba(22,101,52,0.1)] hover:-translate-y-1 transition duration-300"
            >

              <div className="absolute right-[-30px] top-[-30px] w-28 h-28 rounded-full bg-green-50 group-hover:scale-150 transition duration-500" />

              <div className="relative flex items-center justify-between">

                <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition">
                  <FaSeedling size={19} />
                </div>

                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-green-50 transition">
                  <FaArrowRight
                    className="text-gray-300 group-hover:text-green-600 group-hover:translate-x-0.5 transition"
                    size={11}
                  />
                </div>

              </div>

              <h3 className="relative font-extrabold text-gray-900 mt-5">
                Crop Knowledge
              </h3>

              <p className="relative text-xs text-gray-500 mt-2 leading-relaxed">
                Discover crop requirements, growing conditions,
                seasonal information and farming practices.
              </p>

              <div className="relative flex items-center gap-2 mt-5 text-[11px] font-bold text-green-600">
                Explore crop library
                <FaChevronRight size={8} />
              </div>

            </Link>

            {/* ANALYTICS */}
            <Link
              to="/analytics"
              className="group relative overflow-hidden bg-white rounded-3xl border border-gray-100 p-6 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(37,99,235,0.08)] hover:-translate-y-1 transition duration-300"
            >

              <div className="absolute right-[-30px] top-[-30px] w-28 h-28 rounded-full bg-blue-50 group-hover:scale-150 transition duration-500" />

              <div className="relative flex items-center justify-between">

                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                  <FaChartLine size={18} />
                </div>

                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">

                  <FaArrowRight
                    className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition"
                    size={11}
                  />

                </div>

              </div>

              <h3 className="relative font-extrabold text-gray-900 mt-5">
                Farm Analytics
              </h3>

              <p className="relative text-xs text-gray-500 mt-2 leading-relaxed">
                Analyze farm performance, understand trends and
                make data-driven agricultural decisions.
              </p>

              <div className="relative flex items-center gap-2 mt-5 text-[11px] font-bold text-blue-600">
                View analytics
                <FaChevronRight size={8} />
              </div>

            </Link>

            {/* AI ASSISTANT */}
            <button
              onClick={() => setShowAI(true)}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#312e81] via-[#4338ca] to-[#6366f1] p-6 text-white shadow-lg shadow-indigo-900/10 text-left"
            >

              <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-white/10 group-hover:scale-125 transition duration-500" />

              <div className="absolute -bottom-20 -left-10 w-40 h-40 rounded-full bg-indigo-300/10" />

              <div className="relative flex items-center justify-between">

                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                  <FaRobot size={19} />
                </div>

                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[9px] font-bold uppercase tracking-wide">
                  AI Powered
                </span>

              </div>

              <h3 className="relative font-extrabold mt-5">
                AgriAdvisor AI
              </h3>

              <p className="relative text-xs text-indigo-100 mt-2 leading-relaxed">
                Get intelligent answers about crops, soil, weather
                and farming decisions from your AI assistant.
              </p>

              <div className="relative flex items-center gap-2 mt-5 text-[11px] font-bold text-white">
                AI Assistant
                <FaArrowRight size={9} />
              </div>

            </button>

          </div>

        </section>

        {/* FARMING TIP */}
        <section className="rounded-3xl bg-white border border-gray-100 p-5 sm:p-6 shadow-sm">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <FaLightbulb size={18} />
              </div>

              <div>

                <p className="text-[10px] uppercase tracking-wider font-bold text-green-600">
                  Farming Tip
                </p>

                <h3 className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">
                  Better data leads to better farming decisions.
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Keep your soil, crop history and farm information updated
                  for more accurate AI recommendations.
                </p>

              </div>

            </div>

            <Link
              to="/crops"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 hover:bg-green-50 text-gray-600 hover:text-green-700 text-xs font-bold transition whitespace-nowrap"
            >
              Learn More
              <FaArrowRight size={9} />
            </Link>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">

          <div className="flex items-center gap-2">

            <div className="w-7 h-7 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
              <FaLeaf size={12} />
            </div>

            <p className="text-xs text-gray-400">
              AgriAdvisor AI · Smart farming for a better tomorrow
            </p>

          </div>

          <p className="text-[10px] text-gray-400">
            AI-powered agricultural intelligence
          </p>

        </div>

      </footer>

      {/* AI MODAL */}
      <GeminiModal
        open={showAI}
        onClose={() => setShowAI(false)}
      />

    </div>
  );
};

export default Dashboard;
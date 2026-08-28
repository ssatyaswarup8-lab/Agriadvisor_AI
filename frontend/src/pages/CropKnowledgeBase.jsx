import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaSearch,
  FaSeedling,
  FaTint,
  FaThermometerHalf,
  FaLeaf,
  FaInfoCircle,
  FaChevronRight,
  FaSun,
  FaWater,
  FaTimes,
} from "react-icons/fa";

import { cachedGet } from "../services/api";

const CropKnowledgeBase = () => {
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const { data } = await cachedGet("/crops");

        setCrops(
          Array.isArray(data)
            ? data
            : data.crops || []
        );
      } catch (error) {
        console.error("Failed to fetch crops:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCrops();
  }, []);

  const cropTypes = useMemo(() => {
    const types = crops
      .map(
        (crop) =>
          crop.type ||
          crop.cropType ||
          crop.category
      )
      .filter(Boolean);

    return ["All", ...new Set(types)];
  }, [crops]);

  const filteredCrops = useMemo(() => {
    return crops.filter((crop) => {
      const name =
        crop.name ||
        crop.cropName ||
        crop.crop ||
        "";

      const type =
        crop.type ||
        crop.cropType ||
        crop.category ||
        "";

      const matchesSearch = name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "All" ||
        type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [crops, search, selectedType]);

  const clearFilters = () => {
    setSearch("");
    setSelectedType("All");
  };

  return (
    <div className="min-h-screen bg-[#f4f7f1] text-gray-900">

      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-green-100">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="h-16 flex items-center justify-between">

            {/* Brand */}
            <Link
              to="/dashboard"
              className="flex items-center gap-3 group"
            >

              <div className="relative">

                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center text-white shadow-lg shadow-green-600/20 group-hover:scale-105 transition">
                  <FaLeaf size={18} />
                </div>

                <div className="absolute -right-1 -top-1 w-3 h-3 bg-lime-400 rounded-full border-2 border-white" />

              </div>

              <div className="hidden sm:block">
                <p className="font-extrabold text-gray-900 leading-none">
                  AgriAdvisor
                </p>

                <p className="text-[10px] font-semibold text-green-600 mt-1 tracking-wide">
                  AI FARMING PLATFORM
                </p>
              </div>

            </Link>

            {/* Back */}
            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:text-green-700 hover:bg-green-50 transition"
            >
              <FaArrowLeft size={11} />
              Dashboard
            </Link>

          </div>

        </div>

      </header>

      {/* =====================================================
          MAIN
      ===================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* ===================================================
            HERO
        =================================================== */}
        <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#123d24] via-[#176b39] to-[#26964f] text-white shadow-2xl shadow-green-900/10">

          {/* Decorative shapes */}
          <div className="absolute -right-20 -top-24 w-80 h-80 rounded-full bg-white/[0.06]" />

          <div className="absolute right-24 -bottom-32 w-96 h-96 rounded-full bg-lime-300/[0.08]" />

          <div className="absolute left-1/2 top-0 w-40 h-40 rounded-full bg-white/[0.03]" />

          {/* Decorative leaves */}
          <FaLeaf
            className="absolute right-16 top-16 text-white/[0.08] rotate-12"
            size={120}
          />

          <FaSeedling
            className="absolute right-44 bottom-10 text-white/[0.06] -rotate-12"
            size={90}
          />

          <div className="relative z-10 px-7 py-9 sm:px-12 sm:py-12 lg:py-14">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold text-green-100">

              <span className="w-2 h-2 bg-lime-300 rounded-full animate-pulse" />

              Smart Agriculture Knowledge Base

            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-6 max-w-3xl leading-[1.05]">

              Grow smarter.
              <br />

              <span className="text-lime-300">
                Harvest better.
              </span>

            </h1>

            <p className="mt-5 max-w-2xl text-sm sm:text-base lg:text-lg text-green-100 leading-relaxed">

              Explore crop requirements, water needs, temperature
              ranges and essential farming knowledge — all in one
              intelligent crop library.

            </p>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-3 mt-7">

              <div className="flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-xl px-4 py-2.5">

                <FaSeedling className="text-lime-300" />

                <div>
                  <p className="text-[10px] text-green-200">
                    AVAILABLE
                  </p>

                  <p className="font-bold text-sm">
                    {crops.length || "—"} Crops
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-xl px-4 py-2.5">

                <FaLeaf className="text-lime-300" />

                <div>
                  <p className="text-[10px] text-green-200">
                    CATEGORIES
                  </p>

                  <p className="font-bold text-sm">
                    {Math.max(cropTypes.length - 1, 0)} Types
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ===================================================
            SEARCH PANEL
        =================================================== */}
        <section className="relative -mt-6 mx-3 sm:mx-8 z-20">

          <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-900/[0.06] p-3">

            <div className="flex flex-col lg:flex-row gap-3">

              {/* Search */}
              <div className="relative flex-1">

                <FaSearch
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={14}
                />

                <input
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search rice, wheat, maize, tomato..."
                  className="w-full h-12 pl-11 pr-10 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-500/10 outline-none text-sm transition"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    <FaTimes size={12} />
                  </button>
                )}

              </div>

              {/* Categories */}
              <div className="flex gap-2 overflow-x-auto">

                {cropTypes.map((type) => (

                  <button
                    key={type}
                    onClick={() =>
                      setSelectedType(type)
                    }
                    className={`h-12 px-5 whitespace-nowrap rounded-xl text-xs font-bold transition-all ${
                      selectedType === type
                        ? "bg-green-600 text-white shadow-lg shadow-green-600/20"
                        : "bg-gray-50 text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }`}
                  >
                    {type}
                  </button>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* ===================================================
            RESULTS HEADER
        =================================================== */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mt-10 mb-5">

          <div>

            <div className="flex items-center gap-2">

              <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                <FaSeedling size={14} />
              </div>

              <h2 className="text-xl font-extrabold">
                Crop Library
              </h2>

            </div>

            <p className="text-sm text-gray-500 mt-2">
              Showing{" "}
              <span className="font-bold text-gray-700">
                {filteredCrops.length}
              </span>{" "}
              crops matching your search.
            </p>

          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">

            <FaInfoCircle />

            Explore crop requirements

          </div>

        </div>

        {/* ===================================================
            LOADING
        =================================================== */}
        {loading && (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {[1, 2, 3, 4, 5, 6].map((item) => (

              <div
                key={item}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
              >

                <div className="h-44 bg-gray-100 animate-pulse" />

                <div className="p-5 space-y-3">

                  <div className="h-5 w-32 bg-gray-100 rounded animate-pulse" />

                  <div className="h-3 w-full bg-gray-100 rounded animate-pulse" />

                  <div className="h-3 w-4/5 bg-gray-100 rounded animate-pulse" />

                  <div className="grid grid-cols-2 gap-2">

                    <div className="h-16 bg-gray-100 rounded-xl animate-pulse" />

                    <div className="h-16 bg-gray-100 rounded-xl animate-pulse" />

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* ===================================================
            CROP CARDS
        =================================================== */}
        {!loading && filteredCrops.length > 0 && (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredCrops.map((crop, index) => {

              const name =
                crop.name ||
                crop.cropName ||
                crop.crop ||
                "Unknown Crop";

              const type =
                crop.type ||
                crop.cropType ||
                crop.category ||
                "Crop";

              const description =
                crop.description ||
                crop.details ||
                crop.about ||
                "Useful information about this crop and its growing requirements.";

              const water =
                crop.waterRequirement ||
                crop.water;

              const temperature =
                crop.temperature ||
                crop.temperatureRange;

              return (

                <article
                  key={
                    crop._id ||
                    crop.id ||
                    index
                  }
                  className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-green-900/[0.08] hover:-translate-y-2 hover:border-green-200 transition-all duration-500"
                >

                  {/* IMAGE */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-green-100 via-emerald-50 to-lime-50">

                    {/* Decorative */}
                    <div className="absolute -right-10 -top-14 w-44 h-44 rounded-full bg-green-300/20" />

                    <div className="absolute -left-10 -bottom-16 w-36 h-36 rounded-full bg-lime-300/20" />

                    {crop.image ? (

                      <img
                        src={crop.image}
                        alt={name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                    ) : (

                      <div className="w-full h-full flex items-center justify-center">

                        <div className="relative">

                          <div className="absolute inset-0 bg-green-300/30 blur-2xl rounded-full" />

                          <div className="relative w-24 h-24 rounded-[28px] bg-white/80 backdrop-blur-sm shadow-xl flex items-center justify-center text-green-600 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">

                            <FaSeedling size={42} />

                          </div>

                        </div>

                      </div>

                    )}

                    {/* Type */}
                    <div className="absolute top-4 left-4">

                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-sm text-[10px] font-extrabold uppercase tracking-wide text-green-700">

                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />

                        {type}

                      </span>

                    </div>

                    {/* Number */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-black/20 backdrop-blur-md text-white flex items-center justify-center text-[10px] font-bold">

                      {String(index + 1).padStart(2, "0")}

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="p-5">

                    <div className="flex items-start justify-between gap-3">

                      <div>

                        <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-green-700 transition-colors">

                          {name}

                        </h3>

                        <p className="text-xs text-gray-400 mt-1">
                          Farming knowledge guide
                        </p>

                      </div>

                      <div className="w-9 h-9 shrink-0 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">

                        <FaLeaf size={14} />

                      </div>

                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed mt-3 line-clamp-2 min-h-[40px]">

                      {description}

                    </p>

                    {/* REQUIREMENTS */}
                    {(water || temperature) && (

                      <div className="grid grid-cols-2 gap-2 mt-5">

                        {water && (

                          <div className="rounded-2xl bg-blue-50 border border-blue-100 p-3">

                            <div className="flex items-center gap-2 text-blue-600">

                              <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">

                                <FaTint size={11} />

                              </div>

                              <span className="text-[10px] font-bold uppercase tracking-wide">
                                Water
                              </span>

                            </div>

                            <p className="text-xs font-bold text-gray-700 mt-2 line-clamp-2">

                              {water}

                            </p>

                          </div>

                        )}

                        {temperature && (

                          <div className="rounded-2xl bg-orange-50 border border-orange-100 p-3">

                            <div className="flex items-center gap-2 text-orange-500">

                              <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">

                                <FaThermometerHalf size={11} />

                              </div>

                              <span className="text-[10px] font-bold uppercase tracking-wide">
                                Temp
                              </span>

                            </div>

                            <p className="text-xs font-bold text-gray-700 mt-2 line-clamp-2">

                              {temperature}

                            </p>

                          </div>

                        )}

                      </div>

                    )}

                    {/* FOOTER */}
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">

                      <div className="flex items-center gap-2 text-[11px] text-gray-400">

                        <FaInfoCircle />

                        Crop insights

                      </div>

                      <button className="flex items-center gap-2 text-xs font-bold text-green-600 group-hover:text-green-700">

                        Explore

                        <span className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">

                          <FaChevronRight size={9} />

                        </span>

                      </button>

                    </div>

                  </div>

                </article>

              );
            })}

          </div>

        )}

        {/* ===================================================
            EMPTY STATE
        =================================================== */}
        {!loading && filteredCrops.length === 0 && (

          <div className="relative overflow-hidden bg-white rounded-[32px] border border-gray-100 shadow-sm p-12 sm:p-16 text-center">

            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-green-50" />

            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-lime-50" />

            <div className="relative">

              <div className="w-20 h-20 mx-auto rounded-3xl bg-green-50 text-green-600 flex items-center justify-center">

                <FaSearch size={26} />

              </div>

              <h3 className="text-xl font-extrabold mt-6">
                No crops found
              </h3>

              <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                We couldn't find a crop matching your current
                search or category. Try another name.
              </p>

              <button
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-green-600/20 transition"
              >
                <FaTimes size={11} />
                Clear Filters
              </button>

            </div>

          </div>

        )}

        {/* ===================================================
            FOOTER CTA
        =================================================== */}
        {!loading && crops.length > 0 && (

          <section className="mt-10 rounded-3xl bg-gradient-to-r from-green-50 to-lime-50 border border-green-100 p-6 sm:p-8">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 shrink-0 rounded-2xl bg-green-600 text-white flex items-center justify-center shadow-lg shadow-green-600/20">

                  <FaSun size={18} />

                </div>

                <div>

                  <h3 className="font-extrabold text-gray-900">
                    Need a recommendation for your farm?
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Let AgriAdvisor AI analyze your soil,
                    weather and farm conditions.
                  </p>

                </div>

              </div>

              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-sm font-bold transition"
              >
                Go to Dashboard
                <FaChevronRight size={10} />
              </Link>

            </div>

          </section>

        )}

      </main>

    </div>
  );
};

export default CropKnowledgeBase;
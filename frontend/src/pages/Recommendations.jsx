import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaMagic,
  FaRobot,
  FaSeedling,
} from "react-icons/fa";

import api from "../services/api";

import RecommendedCropCard from "../components/recommendation/RecommendedCropCard";
import CropRanking from "../components/recommendation/CropRanking";
import SuitabilityBreakdown from "../components/recommendation/SuitabilityBreakdown";
import AIExplanation from "../components/ai/AIExplanation";
import AIChat from "../components/ai/AIChat";
import RotationPlanner from "../components/rotation/RotationPlanner";
import ReportActions from "../components/recommendation/ReportActions";

const Recommendations = () => {
  const { farmId } = useParams();

  const [recommendation, setRecommendation] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================================================
  // GENERATE RECOMMENDATION
  // ============================================================

  const generate = async () => {
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post(
        `/recommendations/generate/${farmId}`
      );

      console.log("Recommendation response:", data);

      setRecommendation(data);

      if (data?.rankings && data.rankings.length > 0) {
        setSelectedCrop(data.rankings[0]);
      } else {
        setSelectedCrop(null);
      }
    } catch (err) {
      console.error("Recommendation error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to generate recommendation"
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="min-h-screen bg-[#f6f8f4]">

      <div className="max-w-7xl mx-auto px-5 sm:px-7 py-7">

        {/* BACK TO FARM */}

        <Link
          to={`/farms/${farmId}`}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition mb-6"
        >
          <FaArrowLeft size={12} />
          Back to Farm
        </Link>

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="bg-gradient-to-br from-green-900 via-green-800 to-green-700 rounded-[1.75rem] p-7 md:p-9 text-white mb-7 relative overflow-hidden">

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>

              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 text-xs font-semibold">
                <FaRobot />
                AI CROP ADVISOR
              </div>

              <h1 className="text-3xl md:text-4xl font-black mt-4">
                Crop Recommendation
              </h1>

              <p className="text-green-100 text-sm mt-2 max-w-xl">
                Analyze your farm evidence and discover crops with
                the strongest suitability scores.
              </p>

            </div>

            <button
              onClick={generate}
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-white text-green-800 px-5 py-3 rounded-xl text-sm font-bold hover:bg-green-50 transition disabled:opacity-60"
            >
              <FaMagic size={14} />

              {loading
                ? "Analyzing..."
                : "Generate Recommendation"}
            </button>

          </div>

          <FaSeedling
            className="absolute -right-8 -bottom-14 text-[190px] text-white/5 rotate-12"
          />

        </div>

        {/* ======================================================
            ERROR
        ====================================================== */}

        {error && (
          <div className="mb-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        {/* ======================================================
            LOADING
        ====================================================== */}

        {loading && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center mb-7">

            <div className="flex justify-center mb-4">

              <div className="w-12 h-12 rounded-full border-4 border-green-100 border-t-green-600 animate-spin" />

            </div>

            <h3 className="font-bold text-gray-800">
              Analyzing your farm...
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Checking soil, weather, water availability and crop
              history.
            </p>

          </div>
        )}

        {/* ======================================================
            RECOMMENDATION RESULT
        ====================================================== */}

        {recommendation && !loading && (
          <div className="space-y-7">

            {/* ==================================================
                RECOMMENDED CROP
            ================================================== */}

            <div className="bg-white rounded-2xl border border-green-100 shadow-md p-1">

              <RecommendedCropCard
                recommendedCrop={
                  recommendation.recommendedCrop
                }
                alternatives={
                  recommendation.alternatives || []
                }
                score={
                  recommendation.rankings?.[0]?.score
                }
              />

            </div>

            {/* ==================================================
                REPORT ACTIONS
            ================================================== */}

            <ReportActions
              recommendationId={recommendation._id}
            />

            {/* ==================================================
                RANKING + SUITABILITY
            ================================================== */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

              {/* CROP RANKING */}

              <div>

                <CropRanking
                  rankings={
                    recommendation.rankings || []
                  }
                />

                {recommendation.rankings?.length > 0 && (
                  <p className="text-xs text-gray-400 mt-2 px-1">
                    Select the top crop to view its suitability
                    factors.
                  </p>
                )}

              </div>

              {/* SUITABILITY */}

              <SuitabilityBreakdown
                crop={selectedCrop}
              />

            </div>

            {/* ==================================================
                AI SECTION
            ================================================== */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

              <AIExplanation
                recommendationId={recommendation._id}
              />

              <AIChat
                farmId={farmId}
              />

            </div>

            {/* ==================================================
                ROTATION PLANNER
            ================================================== */}

            <RotationPlanner
              recommendationId={recommendation._id}
            />

          </div>
        )}

        {/* ======================================================
            NO RECOMMENDATION
        ====================================================== */}

        {!recommendation && !loading && (
          <div className="bg-white rounded-2xl border border-dashed border-green-200 p-14 text-center">

            <div className="w-16 h-16 mx-auto rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">

              <FaSeedling size={25} />

            </div>

            <h3 className="font-bold text-gray-900 mt-5">
              Ready to analyze your farm?
            </h3>

            <p className="text-sm text-gray-400 max-w-lg mx-auto mt-2">
              Click "Generate Recommendation" to run the
              evidence-based scoring engine using your soil,
              weather and crop history data.
            </p>

            <button
              onClick={generate}
              className="mt-5 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition"
            >
              <FaMagic size={12} />
              Analyze My Farm
            </button>

          </div>
        )}

      </div>

    </div>
  );
};

export default Recommendations;
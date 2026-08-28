import { FaCheckCircle, FaSeedling } from "react-icons/fa";

const RecommendedCropCard = ({
  recommendedCrop,
  alternatives = [],
  score,
}) => {
  return (
    <div className="w-full bg-gradient-to-br from-green-600 via-green-700 to-emerald-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl">

      {/* HEADER */}

      <div className="flex items-center gap-3 mb-3">

        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
          <FaCheckCircle
            size={20}
            className="text-white"
          />
        </div>

        <div>
          <p className="text-sm font-semibold text-green-100">
            Recommended Crop
          </p>

          <p className="text-xs text-green-200 mt-0.5">
            Best match for your farm
          </p>
        </div>

      </div>

      {/* RECOMMENDED CROP */}

      <div className="bg-white rounded-2xl p-5 mt-4">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <FaSeedling size={25} />
            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Recommended Crop
              </p>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {recommendedCrop || "No crop available"}
              </h2>

            </div>

          </div>

          {/* SCORE */}

          {score !== undefined && score !== null && (
            <div className="bg-green-50 border border-green-100 rounded-xl px-5 py-3 text-center">

              <p className="text-xs font-semibold text-green-600">
                Suitability Score
              </p>

              <p className="text-2xl font-extrabold text-green-700 mt-0.5">
                {score}
                <span className="text-sm font-semibold text-green-500">
                  /100
                </span>
              </p>

            </div>
          )}

        </div>

      </div>

      {/* ALTERNATIVES */}

      {alternatives && alternatives.length > 0 && (
        <div className="mt-5">

          <p className="text-sm font-semibold text-green-100 mb-3">
            Alternatives worth considering
          </p>

          <div className="flex flex-wrap gap-2">

            {alternatives.map((alternative, index) => (
              <div
                key={`${alternative}-${index}`}
                className="bg-white text-green-800 px-4 py-2 rounded-xl text-sm font-semibold shadow-sm"
              >
                {alternative}
              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
};

export default RecommendedCropCard;
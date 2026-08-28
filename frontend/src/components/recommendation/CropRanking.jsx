import { FaTrophy, FaMedal } from "react-icons/fa";

const scoreColor = (score) => {
  if (score >= 80) return "bg-emerald-500";
  if (score >= 60) return "bg-green-500";
  if (score >= 40) return "bg-amber-500";
  return "bg-red-400";
};

const CropRanking = ({ rankings = [] }) => {
  if (!rankings || rankings.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-900 text-lg mb-4">
          Crop Ranking
        </h3>

        <p className="text-sm text-gray-500">
          No crop ranking data available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

      {/* TITLE */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-gray-900 text-lg">
          Crop Ranking
        </h3>

        <span className="text-xs font-semibold bg-green-50 text-green-700 px-3 py-1 rounded-full">
          {rankings.length} Crops
        </span>
      </div>

      {/* RANKINGS */}
      <div className="space-y-4">

        {rankings.map((crop, index) => {

          const score = Number(crop?.score) || 0;

          return (
            <div
              key={`${crop?.cropName || "crop"}-${index}`}
              className="flex items-center gap-3"
            >

              {/* RANK ICON */}
              <div className="w-8 h-8 flex items-center justify-center shrink-0">

                {index === 0 ? (
                  <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center">
                    <FaTrophy
                      className="text-amber-500"
                      size={15}
                    />
                  </div>
                ) : index === 1 ? (
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <FaMedal
                      className="text-gray-500"
                      size={14}
                    />
                  </div>
                ) : index === 2 ? (
                  <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center">
                    <FaMedal
                      className="text-orange-500"
                      size={14}
                    />
                  </div>
                ) : (
                  <span className="text-sm font-bold text-gray-400">
                    #{index + 1}
                  </span>
                )}

              </div>

              {/* CROP + SCORE */}
              <div className="flex-1 min-w-0">

                <div className="flex items-center justify-between mb-2">

                  <span className="font-semibold text-gray-900 text-sm truncate">
                    {crop?.cropName || "Unknown Crop"}
                  </span>

                  <span className="text-sm font-bold text-gray-700 ml-3">
                    {score}/100
                  </span>

                </div>

                {/* PROGRESS BAR */}

                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">

                  <div
                    className={`h-full rounded-full ${scoreColor(
                      score
                    )} transition-all duration-500`}
                    style={{
                      width: `${Math.min(
                        Math.max(score, 0),
                        100
                      )}%`,
                    }}
                  />

                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default CropRanking;
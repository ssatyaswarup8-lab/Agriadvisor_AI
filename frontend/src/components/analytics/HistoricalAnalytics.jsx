import {
  FaChartBar,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
} from "react-icons/fa";

const HistoricalAnalytics = ({ analytics }) => {
  if (!analytics) return null;

  const { cropPerformance, recommendationStats } = analytics;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
          <FaCheckCircle
            className="text-emerald-500 mx-auto mb-1"
            size={16}
          />
          <p className="text-lg font-bold text-earth-900">
            {recommendationStats.accepted}
          </p>
          <p className="text-xs text-gray-400">Accepted</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
          <FaTimesCircle
            className="text-red-400 mx-auto mb-1"
            size={16}
          />
          <p className="text-lg font-bold text-earth-900">
            {recommendationStats.rejected}
          </p>
          <p className="text-xs text-gray-400">Rejected</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
          <FaClock
            className="text-amber-400 mx-auto mb-1"
            size={16}
          />
          <p className="text-lg font-bold text-earth-900">
            {recommendationStats.pending}
          </p>
          <p className="text-xs text-gray-400">Pending</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <FaChartBar className="text-primary-600" size={15} />
          <h3 className="font-semibold text-earth-900">
            Crop Performance History
          </h3>
        </div>

        {cropPerformance.length === 0 ? (
          <p className="text-sm text-gray-400">
            No crop history recorded yet.
          </p>
        ) : (
          <div className="space-y-3">
            {cropPerformance.map((c) => (
              <div key={c.cropName}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-earth-900">
                    {c.cropName}
                  </span>

                  <span className="text-gray-500 text-xs">
                    {c.timesGrown}x grown · avg {c.avgYield} qtl/acre
                  </span>
                </div>

                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full"
                    style={{
                      width: `${((c.avgRatingScore || 3) / 5) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {recommendationStats.mostRecommendedCrops.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-semibold text-earth-900 mb-3">
            Most Recommended Crops
          </h3>

          <div className="flex flex-wrap gap-2">
            {recommendationStats.mostRecommendedCrops.map((c) => (
              <span
                key={c.cropName}
                className="text-xs bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full border border-primary-100"
              >
                {c.cropName} ({c.count}x)
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoricalAnalytics;
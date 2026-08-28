const SuitabilityBreakdown = ({ crop }) => {
  if (!crop) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

        <h3 className="font-bold text-gray-900 text-lg mb-3">
          Suitability Breakdown
        </h3>

        <div className="bg-green-50 rounded-xl p-5 text-center">

          <p className="text-sm text-green-700 font-medium">
            Select a crop from the ranking to view its suitability
            factors.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

      {/* TITLE */}

      <div className="flex items-center justify-between mb-5">

        <div>
          <h3 className="font-bold text-gray-900 text-lg">
            Suitability Breakdown
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Why this crop is suitable for your farm
          </p>
        </div>

        <div className="bg-green-50 text-green-700 px-3 py-2 rounded-xl">

          <span className="text-lg font-extrabold">
            {crop.score ?? 0}
          </span>

          <span className="text-xs font-medium">
            /100
          </span>

        </div>

      </div>

      {/* CROP NAME */}

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-xl p-4 mb-5">

        <p className="text-xs text-green-600 font-semibold uppercase tracking-wide">
          Selected Crop
        </p>

        <h4 className="text-xl font-extrabold text-gray-900 mt-1">
          {crop.cropName || "Unknown Crop"}
        </h4>

      </div>

      {/* FACTORS */}

      {crop.factors && typeof crop.factors === "object" ? (

        <div className="space-y-3">

          {Object.entries(crop.factors).map(
            ([key, value]) => {

              const numericValue =
                typeof value === "number"
                  ? value
                  : Number(value);

              return (
                <div
                  key={key}
                  className="border border-gray-100 rounded-xl p-4"
                >

                  <div className="flex justify-between items-center mb-2">

                    <span className="text-sm font-semibold text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, " $1")}
                    </span>

                    <span className="text-sm font-bold text-gray-900">
                      {Number.isFinite(numericValue)
                        ? numericValue
                        : value}
                    </span>

                  </div>

                  {Number.isFinite(numericValue) && (
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-green-500 rounded-full"
                        style={{
                          width: `${Math.min(
                            Math.max(numericValue, 0),
                            100
                          )}%`,
                        }}
                      />

                    </div>
                  )}

                </div>
              );
            }
          )}

        </div>

      ) : (

        <div className="space-y-3">

          <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">

            <span className="text-sm font-medium text-gray-600">
              Overall Suitability
            </span>

            <span className="font-bold text-green-600">
              {crop.score ?? 0}/100
            </span>

          </div>

          <p className="text-xs text-gray-400">
            Detailed suitability factors are not available for
            this crop.
          </p>

        </div>

      )}

    </div>
  );
};

export default SuitabilityBreakdown;
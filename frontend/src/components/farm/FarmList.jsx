import { Link } from "react-router-dom";
import {
  FaTractor,
  FaChevronRight,
  FaMapMarkerAlt,
  FaRulerCombined,
  FaSeedling,
} from "react-icons/fa";

const FarmList = ({ farms }) => {
  if (!farms.length) {
    return (
      <div className="relative overflow-hidden bg-white rounded-3xl border border-dashed border-green-200 p-12 text-center">
        <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-green-50" />
        <div className="absolute -bottom-20 -left-16 w-48 h-48 rounded-full bg-emerald-50" />

        <div className="relative z-10">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-green-100 to-emerald-50 text-green-600 flex items-center justify-center shadow-sm">
            <FaTractor size={26} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-gray-900">
            No farms added yet
          </h3>

          <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">
            Add your first farm to start receiving personalized crop,
            soil and weather insights.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {farms.map((farm) => {
        const location =
          [
            farm.location?.village,
            farm.location?.district,
            farm.location?.state,
          ]
            .filter(Boolean)
            .join(", ") || "No location set";

        return (
          <Link
            key={farm._id}
            to={`/farms/${farm._id}`}
            className="group relative overflow-hidden bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-green-200 transition-all duration-300"
          >
            {/* Top gradient */}
            <div className="h-1.5 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-400" />

            <div className="p-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FaTractor size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 text-base truncate max-w-[150px]">
                      {farm.farmName}
                    </h3>

                    <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      ACTIVE FARM
                    </span>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-green-50 group-hover:text-green-600 transition">
                  <FaChevronRight size={12} />
                </div>
              </div>

              {/* Location */}
              <div className="mt-5 flex items-start gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt size={12} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400">
                    Location
                  </p>

                  <p className="text-xs font-medium text-gray-700 mt-0.5 line-clamp-2">
                    {location}
                  </p>
                </div>
              </div>

              {/* Farm Stats */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-2xl bg-gray-50 border border-gray-100 p-3">
                  <div className="flex items-center gap-2 text-gray-400">
                    <FaRulerCombined size={11} />
                    <span className="text-[10px] font-semibold uppercase">
                      Farm Size
                    </span>
                  </div>

                  <p className="text-lg font-bold text-gray-900 mt-1">
                    {farm.farmSize || "—"}
                    <span className="text-xs font-medium text-gray-400 ml-1">
                      acres
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 border border-gray-100 p-3">
                  <div className="flex items-center gap-2 text-gray-400">
                    <FaSeedling size={11} />
                    <span className="text-[10px] font-semibold uppercase">
                      Status
                    </span>
                  </div>

                  <p className="text-sm font-bold text-green-600 mt-2">
                    Ready
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 group-hover:text-green-600 transition">
                  View farm details
                </span>

                <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                  Explore
                  <FaChevronRight
                    size={9}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default FarmList;
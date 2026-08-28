import { FaCalendarAlt, FaChartLine, FaExclamationTriangle } from "react-icons/fa";

const ratingColor = {
  Poor: "bg-red-50 text-red-600 border-red-100",
  "Below Average": "bg-orange-50 text-orange-600 border-orange-100",
  Average: "bg-gray-50 text-gray-600 border-gray-200",
  Good: "bg-primary-50 text-primary-700 border-primary-100",
  Excellent: "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const CropHistoryTimeline = ({ history }) => {
  if (!history.length) {
    return (
      <div className="bg-white rounded-xl border border-dashed border-gray-200 p-8 text-center text-gray-400 text-sm">
        No crop history recorded yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {history.map((entry) => (
        <div key={entry._id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="font-medium text-earth-900">{entry.cropName}</p>
              <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                <FaCalendarAlt size={10} /> {entry.season}
                {entry.sownDate && ` · Sown ${new Date(entry.sownDate).toLocaleDateString()}`}
              </p>
            </div>
            {entry.performanceRating && (
              <span className={`text-xs px-2 py-1 rounded-full border ${ratingColor[entry.performanceRating]}`}>
                {entry.performanceRating}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
            {entry.yieldAmount && (
              <span className="flex items-center gap-1">
                <FaChartLine size={10} /> {entry.yieldAmount} {entry.yieldUnit}
              </span>
            )}
            {entry.issuesFaced?.length > 0 && (
              <span className="flex items-center gap-1 text-amber-600">
                <FaExclamationTriangle size={10} /> {entry.issuesFaced.join(", ")}
              </span>
            )}
          </div>

          {entry.notes && <p className="text-xs text-gray-400 mt-2">{entry.notes}</p>}
        </div>
      ))}
    </div>
  );
};

export default CropHistoryTimeline;
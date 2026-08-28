const dayLabel = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-US", { weekday: "short" });

const ForecastChart = ({ forecast }) => {
  if (!forecast?.length) return null;

  const maxTemp = Math.max(...forecast.map((d) => d.tempMax));

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h3 className="font-semibold text-earth-900 mb-4">7-Day Forecast</h3>
      <div className="flex justify-between gap-2">
        {forecast.map((day) => (
          <div key={day.date} className="flex flex-col items-center flex-1">
            <span className="text-xs text-gray-400 mb-2">{dayLabel(day.date)}</span>
            <div className="w-full h-24 flex items-end justify-center bg-gray-50 rounded-lg relative overflow-hidden">
              <div
                className="w-2/3 bg-gradient-to-t from-primary-500 to-primary-300 rounded-t"
                style={{ height: `${(day.tempMax / maxTemp) * 100}%` }}
                title={`${day.tempMax}°C`}
              />
            </div>
            <span className="text-xs font-medium text-earth-900 mt-2">{Math.round(day.tempMax)}°</span>
            <span className="text-xs text-gray-400">{Math.round(day.tempMin)}°</span>
            {day.precipitation > 0 && (
              <span className="text-[10px] text-sky-500 mt-1">{day.precipitation}mm</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastChart;
import { FaTemperatureHigh, FaTint, FaWind, FaCloudSun } from "react-icons/fa";

const WeatherCard = ({ current }) => {
  if (!current) return null;

  return (
    <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl p-6 text-white shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sky-100 text-sm">Current Weather</p>
          <p className="text-3xl font-bold mt-1">{current.temperature}°C</p>
          <p className="text-sky-100 text-sm mt-1">{current.description}</p>
        </div>
        <FaCloudSun size={40} className="text-sky-100 opacity-80" />
      </div>

      <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-sky-400/40 text-sm">
        <div className="flex items-center gap-1.5">
          <FaTint size={12} className="text-sky-100" />
          <span>{current.humidity}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <FaWind size={12} className="text-sky-100" />
          <span>{current.windSpeed} km/h</span>
        </div>
        <div className="flex items-center gap-1.5">
          <FaTemperatureHigh size={12} className="text-sky-100" />
          <span>{current.precipitation} mm</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
import Farm from "../models/Farm.js";
import {
  getCurrentAndForecast,
  getHistoricalWeather,
  weatherCodeToText,
} from "../services/weatherService.js";

// @desc Get current + 7-day forecast for a farm
// @route GET /api/weather/:farmId
export const getFarmWeather = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const { lat, lng } = farm.location || {};
  if (lat == null || lng == null || lat === "" || lng === "") {
      return res.status(400).json({ message: "Farm location coordinates not set" });
    }

    const weather = await getCurrentAndForecast(lat, lng);

    res.json({
      current: {
        ...weather.current,
        description: weatherCodeToText(weather.current.weatherCode),
      },
      forecast: weather.forecast.map((d) => ({
        ...d,
        description: weatherCodeToText(d.weatherCode),
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get historical weather for a farm (e.g. last season)
// @route GET /api/weather/:farmId/history?start=YYYY-MM-DD&end=YYYY-MM-DD
export const getFarmWeatherHistory = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.params.farmId, user: req.user._id });
    if (!farm) return res.status(404).json({ message: "Farm not found" });

    const { lat, lng } = farm.location || {};
    if (!lat || !lng) {
      return res.status(400).json({ message: "Farm location coordinates not set" });
    }

    const { start, end } = req.query;
    if (!start || !end) {
      return res.status(400).json({ message: "start and end query params required (YYYY-MM-DD)" });
    }

    const history = await getHistoricalWeather(lat, lng, start, end);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
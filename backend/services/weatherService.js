
import { weatherCache } from "./cacheService.js";

// Open-Meteo requires no API key
const BASE_URL = "https://api.open-meteo.com/v1/forecast";
const ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive";

// Common helper to fetch data from Open-Meteo
const fetchWeatherData = async (url) => {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(15000),
    });

    const responseText = await res.text();

    if (!res.ok) {
      console.error("Open-Meteo HTTP Error:", res.status);
      console.error("Open-Meteo Response:", responseText);

      throw new Error(
        `Open-Meteo returned status ${res.status}: ${responseText}`
      );
    }

    return JSON.parse(responseText);
  } catch (error) {
    console.error("Open-Meteo Fetch Error:", error.message);
    throw error;
  }
};

export const getCurrentAndForecast = async (lat, lng) => {
  lat = Number(lat);
  lng = Number(lng);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    throw new Error("Invalid farm location coordinates");
  }

  const cacheKey = `weather:${lat.toFixed(2)}:${lng.toFixed(2)}`;

  const cached = weatherCache.get(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    current:
      "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code",
    daily:
      "temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code",
    timezone: "auto",
    forecast_days: "7",
  });

  const url = `${BASE_URL}?${params.toString()}`;

  const data = await fetchWeatherData(url);

  if (!data.current || !data.daily || !data.daily.time) {
    throw new Error("Invalid weather data received from Open-Meteo");
  }

  const result = {
    current: {
      temperature: data.current.temperature_2m,
      humidity: data.current.relative_humidity_2m,
      precipitation: data.current.precipitation,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
    },
    forecast: data.daily.time.map((date, i) => ({
      date,
      tempMax: data.daily.temperature_2m_max[i],
      tempMin: data.daily.temperature_2m_min[i],
      precipitation: data.daily.precipitation_sum[i],
      weatherCode: data.daily.weather_code[i],
    })),
  };

  weatherCache.set(cacheKey, result, 15 * 60 * 1000);

  return result;
};

export const getHistoricalWeather = async (
  lat,
  lng,
  startDate,
  endDate
) => {
  lat = Number(lat);
  lng = Number(lng);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    throw new Error("Invalid farm location coordinates");
  }

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    start_date: startDate,
    end_date: endDate,
    daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
    timezone: "auto",
  });

  const url = `${ARCHIVE_URL}?${params.toString()}`;

  const data = await fetchWeatherData(url);

  if (!data.daily || !data.daily.time) {
    throw new Error("Invalid historical weather data received");
  }

  return data.daily.time.map((date, i) => ({
    date,
    tempMax: data.daily.temperature_2m_max[i],
    tempMin: data.daily.temperature_2m_min[i],
    precipitation: data.daily.precipitation_sum[i],
  }));
};

// Simple weather code to description mapping (WMO codes)
export const weatherCodeToText = (code) => {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    80: "Rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm",
  };

  return map[code] || "Unknown";
};

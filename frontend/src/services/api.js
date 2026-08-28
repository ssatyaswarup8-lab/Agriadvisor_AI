import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Add JWT token to every request
api.interceptors.request.use(
  (config) => {
    try {
      const storedUser = localStorage.getItem("agriUser");

      if (storedUser) {
        const user = JSON.parse(storedUser);

        if (user?.token) {
          config.headers.Authorization = `Bearer ${user.token}`;
        }
      }
    } catch (error) {
      console.error("Error reading user from localStorage:", error);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Error:",
      error.response?.status,
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

// Simple client-side cache for GET requests
const cache = new Map();

const CACHEABLE_PATTERNS = ["/crops"];

export const cachedGet = async (
  url,
  ttlMs = 5 * 60 * 1000
) => {
  const isCacheable = CACHEABLE_PATTERNS.some((pattern) =>
    url.startsWith(pattern)
  );

  if (isCacheable) {
    const cached = cache.get(url);

    if (cached && Date.now() < cached.expiresAt) {
      return cached.data;
    }
  }

  const response = await api.get(url);

  if (isCacheable) {
    cache.set(url, {
      data: response,
      expiresAt: Date.now() + ttlMs,
    });
  }

  return response;
};

export default api;
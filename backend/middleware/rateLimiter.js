const requestLog = new Map();

// Simple in-memory rate limiter: max N requests per user per window
export const rateLimit = (maxRequests = 10, windowMs = 60_000) => (req, res, next) => {
  const key = req.user?._id?.toString() || req.ip;
  const now = Date.now();

  const entry = requestLog.get(key) || { count: 0, windowStart: now };

  if (now - entry.windowStart > windowMs) {
    entry.count = 0;
    entry.windowStart = now;
  }

  entry.count += 1;
  requestLog.set(key, entry);

  if (entry.count > maxRequests) {
    return res.status(429).json({ message: "Too many requests. Please slow down." });
  }

  next();
};
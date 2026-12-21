import "dotenv/config";
import express from "express";
import cors from "cors";
import compression from "compression";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import farmRoutes from "./routes/farmRoutes.js";
import soilRoutes from "./routes/soilRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import cropHistoryRoutes from "./routes/cropHistoryRoutes.js";
import cropRoutes from "./routes/cropRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import geminiRoutes from "./routes/geminiRoutes.js";
import rotationRoutes from "./routes/rotationRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import aiAnalyticsRoutes from "./routes/aiAnalyticsRoutes.js";
import whatIfRoutes from "./routes/whatIfRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import exportRoutes from "./routes/exportRoutes.js";

import dns from "dns";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";


dns.setServers(["1.1.1.1", "8.8.8.8"]);

if (process.env.NODE_ENV !== "test") {
  connectDB();
}

const app = express();

/* =====================================================
   MIDDLEWARE
===================================================== */

app.use(compression());

/*
  CORS
  Frontend:
  http://localhost:5173

  Backend:
  http://localhost:5000
*/

const allowedOrigins = [
  "http://localhost:5173",
  "https://agriadvisor-seven.vercel.app",
  "https://agriadvisor-q6gic9ghk-ssatyaswarup8-7544s-projects.vercel.app",
];
app.use(cors(corsOptions));

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests from Postman/server-to-server
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log("❌ CORS blocked origin:", origin);
    return callback(new Error("Not allowed by CORS"));
  },

  credentials: true,

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "1mb" }));

/* =====================================================
   TEST ROUTES
===================================================== */

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "AgriAdvisor AI API",
    version: "1.0.0",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

/* =====================================================
   API ROUTES
===================================================== */

app.use("/api/auth", authRoutes);

app.use("/api/farms", farmRoutes);

app.use("/api/soil", soilRoutes);

app.use("/api/weather", weatherRoutes);

app.use("/api/crop-history", cropHistoryRoutes);

app.use("/api/crops", cropRoutes);

app.use("/api/recommendations", recommendationRoutes);

app.use("/api/gemini", geminiRoutes);

app.use("/api/rotation", rotationRoutes);

app.use("/api/analytics", analyticsRoutes);

app.use("/api/ai-analytics", aiAnalyticsRoutes);

app.use("/api/whatif", whatIfRoutes);

app.use("/api/alerts", alertRoutes);

app.use("/api/chat", chatRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/export", exportRoutes);

/* =====================================================
   ERROR HANDLING
===================================================== */

app.use(notFound);

app.use(errorHandler);

/* =====================================================
   SERVER
===================================================== */

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`🌱 AgriAdvisor AI server running on port ${PORT}`);
    console.log(`🚀 API: http://localhost:${PORT}`);
    console.log(`🌐 Frontend: http://localhost:5173`);
  });
}

/* =====================================================
   UNHANDLED ERRORS
===================================================== */

process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err.message);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err.message);
});

export default app;
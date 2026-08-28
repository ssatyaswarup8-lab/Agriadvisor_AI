import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import api from "../services/api";

import HistoricalAnalytics from "../components/analytics/HistoricalAnalytics";
import FarmMap from "../components/map/FarmMap";
import AIAnalyticsInsights from "../components/analytics/AIAnalyticsInsights";

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [analyticsRes, farmsRes] = await Promise.all([
        api.get("/analytics/overview"),
        api.get("/farms"),
      ]);

      setAnalytics(analyticsRes.data);
      setFarms(farmsRes.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 mb-4"
        >
          <FaArrowLeft size={12} />
          Back to Dashboard
        </Link>

        <h1 className="text-xl font-bold text-earth-900 mb-1">
          Analytics & Overview
        </h1>

        <p className="text-sm text-gray-500 mb-6">
          {analytics?.totalFarms || 0} farms ·{" "}
          {analytics?.totalFarmSize || 0} total acres
        </p>

        {loading ? (
          <p className="text-sm text-gray-400">
            Loading analytics...
          </p>
        ) : (
          <div className="space-y-6">
            <FarmMap farms={farms} />
            <HistoricalAnalytics analytics={analytics} />
            <AIAnalyticsInsights scope="overview" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
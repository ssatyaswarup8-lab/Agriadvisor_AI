import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaChartLine } from "react-icons/fa";
import api from "../services/api";
import YieldTrendChart from "../components/analytics/YieldTrendChart";
import SeasonDistributionChart from "../components/analytics/SeasonDistributionChart";
import ScoreTrendChart from "../components/analytics/ScoreTrendChart";
import IssueFrequencyChart from "../components/analytics/IssueFrequencyChart";

const DeepAnalytics = () => {
  const { farmId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await api.get(`/analytics/farm/${farmId}/deep`);
      setData(data);
      setLoading(false);
    };
    fetch();
  }, [farmId]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <Link to={`/farms/${farmId}`} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 mb-4">
          <FaArrowLeft size={12} /> Back to Farm
        </Link>

        <div className="flex items-center gap-2 mb-6">
          <FaChartLine className="text-primary-600" size={18} />
          <h1 className="text-xl font-bold text-earth-900">Deep Analytics & Trends</h1>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400">Loading trends...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-semibold text-earth-900 mb-3 text-sm">Yield Trend Over Time</h3>
              <YieldTrendChart data={data.yieldTrend} />
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-semibold text-earth-900 mb-3 text-sm">Season Distribution</h3>
              <SeasonDistributionChart data={data.seasonDistribution} />
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-semibold text-earth-900 mb-3 text-sm">Recommendation Score Trend</h3>
              <ScoreTrendChart data={data.scoreTrend} />
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-semibold text-earth-900 mb-3 text-sm">Recurring Issues</h3>
              <IssueFrequencyChart data={data.issueFrequency} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeepAnalytics;
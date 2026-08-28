import { useEffect, useState } from "react";
import { FaExclamationTriangle, FaInfoCircle, FaCheckCircle } from "react-icons/fa";
import api from "../../services/api";

const severityStyle = {
  High: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", icon: "text-red-500" },
  Medium: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", icon: "text-amber-500" },
  Info: { bg: "bg-sky-50", border: "border-sky-200", text: "text-sky-700", icon: "text-sky-500" },
};

const RiskAlerts = ({ farmId }) => {
  const [alerts, setAlerts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const { data } = await api.get(`/alerts/${farmId}`);
        setAlerts(data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to fetch alerts");
      } finally {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, [farmId]);

  if (loading) return <p className="text-sm text-gray-400">Checking for risks...</p>;
  if (error) return <p className="text-sm text-amber-600 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">{error}</p>;

  const allAlerts = [...(alerts?.weatherAlerts || []), ...(alerts?.cropAlerts || [])];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center">
          <FaExclamationTriangle size={15} />
        </div>
        <h3 className="font-semibold text-earth-900">Risk & Weather Alerts</h3>
      </div>

      {allAlerts.length === 0 ? (
        <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-3">
          <FaCheckCircle size={14} /> No active risks detected right now.
        </div>
      ) : (
        <div className="space-y-3">
          {allAlerts.map((alert, i) => {
            const style = severityStyle[alert.severity] || severityStyle.Info;
            return (
              <div key={i} className={`rounded-lg border p-3 ${style.bg} ${style.border}`}>
                <div className="flex items-start gap-2">
                  {alert.severity === "Info" ? (
                    <FaInfoCircle className={`${style.icon} mt-0.5`} size={13} />
                  ) : (
                    <FaExclamationTriangle className={`${style.icon} mt-0.5`} size={13} />
                  )}
                  <div>
                    <p className={`text-xs font-semibold ${style.text}`}>{alert.type}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{alert.message}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RiskAlerts;
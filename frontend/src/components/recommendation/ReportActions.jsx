import { useState } from "react";
import { FaDownload, FaEnvelope } from "react-icons/fa";
import api from "../../services/api";

const ReportActions = ({ recommendationId }) => {
  const [emailing, setEmailing] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");

  const downloadPDF = async () => {
    const res = await api.get(`/reports/recommendation/${recommendationId}/pdf`, {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "agriadvisor-report.pdf");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const emailPDF = async () => {
    setEmailing(true);
    setEmailStatus("");
    try {
      await api.post(`/reports/recommendation/${recommendationId}/email`);
      setEmailStatus("Report sent to your email!");
    } catch (err) {
      setEmailStatus(err.response?.data?.message || "Failed to send email");
    } finally {
      setEmailing(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={downloadPDF}
        className="flex items-center gap-2 text-sm bg-white border border-gray-200 hover:border-primary-300 text-earth-900 px-4 py-2 rounded-lg transition"
      >
        <FaDownload size={12} /> Download PDF
      </button>
      <button
        onClick={emailPDF}
        disabled={emailing}
        className="flex items-center gap-2 text-sm bg-white border border-gray-200 hover:border-primary-300 text-earth-900 px-4 py-2 rounded-lg transition disabled:opacity-60"
      >
        <FaEnvelope size={12} /> {emailing ? "Sending..." : "Email Report"}
      </button>
      {emailStatus && <span className="text-xs text-gray-500">{emailStatus}</span>}
    </div>
  );
};

export default ReportActions;
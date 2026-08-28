import { FaFileCsv } from "react-icons/fa";
import api from "../../services/api";

const ExportButton = ({ endpoint, filename, label = "Export CSV" }) => {
  const handleExport = async () => {
    const res = await api.get(endpoint, { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary-600 border border-gray-200 hover:border-primary-300 rounded-lg px-3 py-1.5 transition"
    >
      <FaFileCsv size={12} /> {label}
    </button>
  );
};

export default ExportButton;
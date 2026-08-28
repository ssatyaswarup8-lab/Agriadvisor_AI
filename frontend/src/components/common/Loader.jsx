import { FaLeaf } from "react-icons/fa";

const Loader = ({ label = "Loading..." }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
    <FaLeaf className="text-primary-500 animate-pulse mb-3" size={28} />
    <p className="text-sm text-gray-400">{label}</p>
  </div>
);

export default Loader;
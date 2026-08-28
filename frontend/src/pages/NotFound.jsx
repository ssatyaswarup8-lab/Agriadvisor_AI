import { Link } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
    <FaLeaf className="text-primary-400 mb-3" size={32} />
    <h1 className="text-2xl font-bold text-earth-900 mb-1">404</h1>
    <p className="text-sm text-gray-500 mb-4">This page doesn't exist.</p>
    <Link
      to="/dashboard"
      className="bg-primary-600 hover:bg-primary-700 text-white text-sm px-4 py-2 rounded-lg transition"
    >
      Back to Dashboard
    </Link>
  </div>
);

export default NotFound;
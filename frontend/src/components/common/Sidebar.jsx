import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaSeedling,
  FaChartLine,
  FaFlask,
  FaBookOpen,
  FaSignOutAlt,
  FaRobot,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: FaHome,
    },
    {
      name: "Crop Database",
      path: "/crops",
      icon: FaBookOpen,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: FaChartLine,
    },
  ];

  return (
    <aside className="hidden lg:flex w-64 min-h-screen bg-white border-r border-green-100 flex-col sticky top-0">
      <div className="p-6 border-b border-gray-100">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center">
            <FaSeedling />
          </div>

          <div>
            <h1 className="font-bold text-earth-900">AgriAdvisor</h1>
            <p className="text-[10px] text-green-600 font-semibold">
              SMART FARMING
            </p>
          </div>
        </Link>
      </div>

      <div className="px-4 pt-6">
        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold px-3 mb-3">
          Main Menu
        </p>

        <div className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = location.pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
                  active
                    ? "bg-green-50 text-green-700"
                    : "text-gray-500 hover:bg-gray-50 hover:text-green-700"
                }`}
              >
                <Icon size={15} />
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-8">
        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold px-3 mb-3">
          AI Tools
        </p>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-2xl p-4">
          <div className="w-9 h-9 rounded-xl bg-green-600 text-white flex items-center justify-center mb-3">
            <FaRobot size={14} />
          </div>

          <p className="text-sm font-semibold text-earth-900">
            AI Farm Advisor
          </p>

          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Get intelligent crop recommendations based on your farm data.
          </p>
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-9 h-9 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-sm">
            {user?.name?.charAt(0)?.toUpperCase() || "F"}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-earth-900 truncate">
              {user?.name || "Farmer"}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {user?.email || "Farmer account"}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition"
        >
          <FaSignOutAlt size={14} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
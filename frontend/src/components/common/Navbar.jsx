import { Link, useLocation } from "react-router-dom";
import {
  FaSeedling,
  FaChartLine,
  FaBookOpen,
  FaRobot,
} from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: FaChartLine,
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
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center shadow-lg shadow-green-600/20">
              <FaSeedling size={18} />
            </div>

            <div>
              <p className="font-bold text-earth-900 leading-none">
                AgriAdvisor
              </p>
              <p className="text-[10px] text-green-600 font-medium mt-1">
                AI-POWERED FARMING
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const Icon = link.icon;
              const active = location.pathname.startsWith(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-green-50 text-green-700"
                      : "text-gray-500 hover:bg-gray-50 hover:text-green-700"
                  }`}
                >
                  <Icon size={13} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
              <FaRobot size={14} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
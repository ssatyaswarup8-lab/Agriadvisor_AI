import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaCheckCircle,
  FaSeedling,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8f2] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-[2rem] shadow-2xl shadow-green-900/10 overflow-hidden flex flex-col lg:flex-row">

        {/* LEFT IMAGE / BRAND SECTION */}
        <div className="relative hidden lg:flex lg:w-[52%] overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1200&q=85"
            alt="Agricultural field"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-green-950/90 via-green-900/65 to-green-700/30" />

          <div className="absolute -top-20 -left-20 w-72 h-72 bg-green-400/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-lime-300/20 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <FaLeaf size={22} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  AgriAdvisor AI
                </h2>

                <p className="text-xs text-green-100">
                  Smart Farming • Better Decisions
                </p>
              </div>
            </div>

            {/* Main */}
            <div className="max-w-md">

              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6">
                <FaSeedling className="text-green-300" />
                <span className="text-sm">
                  Welcome back, farmer
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-5">
                Your farm.
                <br />
                <span className="text-green-300">
                  Your future.
                </span>
              </h1>

              <p className="text-green-50/90 text-sm xl:text-base leading-relaxed mb-8">
                Access your personalized farming dashboard,
                crop recommendations, weather insights and
                AI-powered agricultural guidance.
              </p>

              <div className="space-y-4">
                {[
                  "Personalized crop recommendations",
                  "Real-time farm insights",
                  "AI agricultural assistant",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <FaCheckCircle
                      className="text-green-300"
                      size={16}
                    />

                    <span className="text-sm text-white/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-green-100/70">
              🌾 Technology for a smarter agricultural future
            </p>
          </div>
        </div>

        {/* LOGIN FORM */}
        <div className="w-full lg:w-[48%] flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="flex lg:hidden justify-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-green-600 text-white flex items-center justify-center shadow-lg shadow-green-600/30">
                <FaLeaf size={25} />
              </div>
            </div>

            {/* Header */}
            <div className="mb-8">
              <p className="text-green-600 text-sm font-semibold mb-2">
                WELCOME BACK
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Sign in
              </h1>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Continue managing your farm with intelligent
                agricultural insights.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative group">
                  <FaEnvelope
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition"
                    size={15}
                  />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/60 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>
                </div>

                <div className="relative group">
                  <FaLock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition"
                    size={15}
                  />

                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/60 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-green-600/20 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <FaArrowRight size={13} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="h-px bg-gray-200 flex-1" />

              <span className="text-xs text-gray-400">
                NEW TO AGRIADVISOR?
              </span>

              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Register */}
            <Link
              to="/register"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition"
            >
              Create a new account
            </Link>

            <p className="text-center text-xs text-gray-400 mt-7">
              Smart decisions today. Better harvests tomorrow. 🌱
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
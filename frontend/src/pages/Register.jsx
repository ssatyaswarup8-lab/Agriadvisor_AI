import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaArrowRight,
  FaCheckCircle,
  FaSeedling,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(
        form.name,
        form.email,
        form.password,
        form.phone
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      icon: FaUser,
      placeholder: "Ramesh Kumar",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      icon: FaEnvelope,
      placeholder: "you@example.com",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "text",
      icon: FaPhone,
      placeholder: "9876543210",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      icon: FaLock,
      placeholder: "Create a strong password",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8f2] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl min-h-[680px] bg-white rounded-[2rem] shadow-2xl shadow-green-900/10 overflow-hidden flex flex-col lg:flex-row">

        {/* LEFT AGRICULTURE SECTION */}
        <div className="relative hidden lg:flex lg:w-[48%] overflow-hidden">

          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=85"
            alt="Green agricultural field"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-950/90 via-green-900/65 to-green-700/30" />

          {/* Decorative circles */}
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-green-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-lime-300/20 blur-3xl" />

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

            {/* Main Content */}
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6">
                <FaSeedling className="text-green-300" />
                <span className="text-sm">
                  Intelligent Agriculture Platform
                </span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-5">
                Grow smarter.
                <br />
                <span className="text-green-300">
                  Farm better.
                </span>
              </h1>

              <p className="text-green-50/90 leading-relaxed text-sm xl:text-base mb-8">
                Get intelligent crop recommendations based on your
                soil, weather, farm conditions and crop history.
              </p>

              <div className="space-y-4">
                {[
                  "AI-powered crop recommendations",
                  "Weather and soil insights",
                  "Personalized farming guidance",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <div className="w-7 h-7 rounded-full bg-green-400/20 flex items-center justify-center">
                      <FaCheckCircle
                        className="text-green-300"
                        size={15}
                      />
                    </div>

                    <span className="text-sm text-white/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom */}
            <div className="text-xs text-green-100/70">
              🌱 Empowering farmers with technology
            </div>
          </div>
        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="w-full lg:w-[52%] flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="flex lg:hidden items-center justify-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-green-600 text-white flex items-center justify-center shadow-lg shadow-green-600/30">
                <FaLeaf size={25} />
              </div>
            </div>

            {/* Header */}
            <div className="mb-8">
              <p className="text-green-600 text-sm font-semibold mb-2">
                GET STARTED
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
                Create your account
              </h1>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Join AgriAdvisor AI and start making smarter
                farming decisions.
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
              className="space-y-4"
            >
              {fields.map(
                ({
                  name,
                  label,
                  type,
                  icon: Icon,
                  placeholder,
                }) => (
                  <div key={name}>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {label}
                    </label>

                    <div className="relative group">
                      <Icon
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition"
                        size={15}
                      />

                      <input
                        type={type}
                        name={name}
                        required={name !== "phone"}
                        value={form[name]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/60 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                      />
                    </div>
                  </div>
                )
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-600/20 hover:shadow-green-600/30 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <FaArrowRight size={13} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-xs text-gray-400">
                ALREADY A MEMBER?
              </span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Login */}
            <Link
              to="/login"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition"
            >
              Sign in to your account
            </Link>

            <p className="text-center text-xs text-gray-400 mt-7">
              By creating an account, you agree to use
              AgriAdvisor AI responsibly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
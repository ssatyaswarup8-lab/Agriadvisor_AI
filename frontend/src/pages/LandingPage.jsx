import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaSeedling,
  FaCloudSun,
  FaTint,
  FaChartLine,
  FaRobot,
  FaArrowRight,
  FaCheckCircle,
  FaPlay,
} from "react-icons/fa";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#f6f9f4] text-earth-900">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-green-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-green-600 text-white flex items-center justify-center shadow-lg shadow-green-600/20">
              <FaLeaf size={20} />
            </div>

            <div>
              <h1 className="font-bold text-lg text-green-900">
                AgriAdvisor AI
              </h1>

              <p className="text-[10px] text-gray-500 tracking-wide">
                SMART FARMING PLATFORM
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a
              href="#features"
              className="hover:text-green-700 transition"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="hover:text-green-700 transition"
            >
              How It Works
            </a>

            <a
              href="#about"
              className="hover:text-green-700 transition"
            >
              About
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-700 hover:text-green-700 px-3 py-2"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="text-sm font-semibold bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl shadow-md shadow-green-600/20 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-24">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=85"
          alt="Agricultural field"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/70 to-green-900/20" />

        {/* Decorative elements */}
        <div className="absolute top-32 right-10 w-72 h-72 bg-green-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-lime-300/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">

          <div className="max-w-2xl text-white">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-7">
              <FaSeedling className="text-green-300" size={14} />

              <span className="text-xs sm:text-sm">
                AI-powered agriculture for modern farmers
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Grow smarter.
              <br />

              <span className="text-green-300">
                Harvest better.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-green-50/90 text-base sm:text-lg leading-relaxed max-w-xl">
              AgriAdvisor AI helps farmers choose the right crops,
              understand their soil, monitor weather conditions and
              make smarter farming decisions using artificial intelligence.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8">

              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-semibold px-6 py-3.5 rounded-xl shadow-xl shadow-green-950/20 transition"
              >
                Start Farming Smarter
                <FaArrowRight size={13} />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl transition"
              >
                <FaPlay size={11} />
                Explore Features
              </a>

            </div>

            {/* Trust points */}
            <div className="flex flex-wrap gap-5 mt-8 text-sm text-green-50/90">

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-300" />
                AI recommendations
              </div>

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-300" />
                Weather insights
              </div>

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-300" />
                Soil analysis
              </div>

            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#f6f9f4] to-transparent" />
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20 px-5 sm:px-8" id="about">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mx-auto text-center">

            <span className="text-green-600 text-sm font-bold uppercase tracking-wider">
              Built for farmers
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Technology that understands your farm
            </h2>

            <p className="mt-4 text-gray-500 leading-relaxed">
              Every farm is different. AgriAdvisor AI combines your
              farm information, soil conditions, weather and crop
              history to provide recommendations tailored to your land.
            </p>

          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section
        id="features"
        className="pb-24 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            {/* Card */}
            <div className="bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10 transition">

              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-5">
                <FaRobot size={20} />
              </div>

              <h3 className="font-bold text-lg text-gray-900">
                AI Recommendations
              </h3>

              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Get crop recommendations based on your actual farm
                conditions.
              </p>

            </div>

            {/* Card */}
            <div className="bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10 transition">

              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                <FaCloudSun size={20} />
              </div>

              <h3 className="font-bold text-lg text-gray-900">
                Weather Insights
              </h3>

              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Understand current weather and upcoming conditions
                affecting your farm.
              </p>

            </div>

            {/* Card */}
            <div className="bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10 transition">

              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
                <FaTint size={20} />
              </div>

              <h3 className="font-bold text-lg text-gray-900">
                Soil Intelligence
              </h3>

              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Track soil type, pH, nutrients and organic carbon
                for better crop planning.
              </p>

            </div>

            {/* Card */}
            <div className="bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10 transition">

              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5">
                <FaChartLine size={20} />
              </div>

              <h3 className="font-bold text-lg text-gray-900">
                Farm Analytics
              </h3>

              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Understand your farm performance and make
                data-driven decisions.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section
        id="how-it-works"
        className="py-24 bg-green-950 text-white px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">

            <span className="text-green-300 text-sm font-bold uppercase tracking-wider">
              Simple process
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-3">
              From farm data to better decisions
            </h2>

            <p className="text-green-100/70 mt-4">
              Get started in just a few simple steps.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Step */}
            <div className="relative text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500 flex items-center justify-center text-2xl font-bold shadow-lg shadow-green-500/20">
                1
              </div>

              <h3 className="font-bold text-xl mt-6">
                Add Your Farm
              </h3>

              <p className="text-green-100/70 text-sm leading-relaxed mt-3 max-w-xs mx-auto">
                Enter your farm size, location, water availability,
                irrigation and crop history.
              </p>

            </div>

            {/* Step */}
            <div className="relative text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500 flex items-center justify-center text-2xl font-bold shadow-lg shadow-green-500/20">
                2
              </div>

              <h3 className="font-bold text-xl mt-6">
                Analyze Conditions
              </h3>

              <p className="text-green-100/70 text-sm leading-relaxed mt-3 max-w-xs mx-auto">
                AgriAdvisor evaluates your soil, weather and
                historical farming information.
              </p>

            </div>

            {/* Step */}
            <div className="relative text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500 flex items-center justify-center text-2xl font-bold shadow-lg shadow-green-500/20">
                3
              </div>

              <h3 className="font-bold text-xl mt-6">
                Grow With Confidence
              </h3>

              <p className="text-green-100/70 text-sm leading-relaxed mt-3 max-w-xs mx-auto">
                Receive crop recommendations, AI explanations,
                risk alerts and actionable farming guidance.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-700 to-green-900 p-8 sm:p-14 text-center text-white shadow-2xl shadow-green-900/20">

          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-green-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-lime-300/10 blur-3xl" />

          <div className="relative">

            <FaLeaf
              className="mx-auto text-green-300 mb-5"
              size={28}
            />

            <h2 className="text-3xl sm:text-4xl font-bold">
              Ready to farm smarter?
            </h2>

            <p className="text-green-100/80 max-w-xl mx-auto mt-4 leading-relaxed">
              Create your free AgriAdvisor AI account and start
              getting personalized insights for your farm.
            </p>

            <Link
              to="/register"
              className="inline-flex items-center gap-3 mt-8 bg-white text-green-800 font-bold px-7 py-3.5 rounded-xl hover:bg-green-50 transition shadow-lg"
            >
              Create Your Farm Profile
              <FaArrowRight size={13} />
            </Link>

          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-green-100 bg-white px-5 sm:px-8 py-8">

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">
            <FaLeaf className="text-green-600" />

            <span className="font-bold text-green-900">
              AgriAdvisor AI
            </span>
          </div>

          <p className="text-xs text-gray-400 text-center">
            Smart technology for a better agricultural future.
          </p>

          <div className="flex items-center gap-4 text-sm">
            <Link
              to="/login"
              className="text-gray-500 hover:text-green-700"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="text-green-700 font-semibold"
            >
              Register
            </Link>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
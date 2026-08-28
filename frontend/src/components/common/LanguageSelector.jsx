import { useState } from "react";
import { FaGlobe, FaChevronDown, FaCheck } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { SUPPORTED_LANGUAGES } from "../../utils/constants";

const LanguageSelector = () => {
  const { user, updateLanguage } = useAuth();
  const [updating, setUpdating] = useState(false);

  const currentLanguage = user?.preferredLanguage || "en";

  const handleChange = async (e) => {
    const language = e.target.value;

    if (language === currentLanguage) return;

    try {
      setUpdating(true);
      await updateLanguage(language);
    } catch (err) {
      console.error("Failed to update language", err);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="relative group">
      <div
        className="
          flex items-center gap-2
          bg-white/90
          border border-gray-200
          hover:border-green-300
          rounded-xl
          px-3 py-2
          shadow-sm
          hover:shadow-md
          transition-all duration-200
        "
      >
        {/* Globe */}
        <div
          className="
            w-7 h-7
            rounded-lg
            bg-green-50
            text-green-600
            flex items-center justify-center
            group-hover:bg-green-100
            transition
          "
        >
          <FaGlobe size={13} />
        </div>

        {/* Select */}
        <div className="relative">
          <select
            value={currentLanguage}
            onChange={handleChange}
            disabled={updating}
            className="
              appearance-none
              bg-transparent
              outline-none
              border-none
              pr-5
              text-xs
              sm:text-sm
              font-semibold
              text-gray-700
              cursor-pointer
              disabled:opacity-60
            "
          >
            {Object.entries(SUPPORTED_LANGUAGES).map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>

          <FaChevronDown
            size={9}
            className="
              absolute
              right-0
              top-1/2
              -translate-y-1/2
              text-gray-400
              pointer-events-none
            "
          />
        </div>

        {/* Updating indicator */}
        {updating && (
          <div className="w-3.5 h-3.5 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
        )}

        {!updating && (
          <FaCheck
            size={9}
            className="text-green-500 hidden sm:block"
          />
        )}
      </div>
    </div>
  );
};

export default LanguageSelector;
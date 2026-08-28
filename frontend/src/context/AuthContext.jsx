import { createContext, useState, useContext, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("agriUser");

    if (stored) {
      setUser(JSON.parse(stored));
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("agriUser", JSON.stringify(data));
    setUser(data);

    return data;
  };

  const register = async (name, email, password, phone) => {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
      phone,
    });

    localStorage.setItem("agriUser", JSON.stringify(data));
    setUser(data);

    return data;
  };

  const logout = () => {
    localStorage.removeItem("agriUser");
    setUser(null);
  };

  const updateLanguage = async (language) => {
    const { data } = await api.put("/auth/language", { language });

    const updated = {
      ...user,
      preferredLanguage: data.preferredLanguage,
    };

    localStorage.setItem("agriUser", JSON.stringify(updated));
    setUser(updated);

    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateLanguage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
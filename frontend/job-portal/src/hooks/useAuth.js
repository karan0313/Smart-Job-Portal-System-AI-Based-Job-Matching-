import { useState } from "react";
import { authAPI } from "../services/api";

const DEFAULT_PAGES = {
  SEEKER:    "seeker-home",
  RECRUITER: "recruiter-home",
  ADMIN:     "admin-home",
};

export function useAuth() {
  const storedUser  = JSON.parse(localStorage.getItem("user")  || "null");
  const storedToken = localStorage.getItem("token") || null;

  const [screen,  setScreen]  = useState(storedToken ? "dashboard" : "landing");
  const [role,    setRole]    = useState(storedUser?.role?.toLowerCase() || null);
  const [page,    setPage]    = useState(storedUser ? DEFAULT_PAGES[storedUser.role] : null);
  const [user,    setUser]    = useState(storedUser);
  const [error,   setError]   = useState(null);
  const [loading, setLoading] = useState(false);

  const register = async (formData) => {
    setLoading(true); setError(null);
    try {
      const { data } = await authAPI.register(formData);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user",  JSON.stringify(data));
      setUser(data); setRole(data.role.toLowerCase());
      setPage(DEFAULT_PAGES[data.role]); setScreen("dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  const login = async (formData) => {
    setLoading(true); setError(null);
    try {
      const { data } = await authAPI.login(formData);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user",  JSON.stringify(data));
      setUser(data); setRole(data.role.toLowerCase());
      setPage(DEFAULT_PAGES[data.role]); setScreen("dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally { setLoading(false); }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null); setRole(null); setPage(null);
    setError(null); setScreen("landing");
  };

  return { screen, role, page, user, error, loading, login, register, logout, navigate: setScreen, setPage };
}

/**
 * AuthContext
 *
 * Cross-origin auth strategy (frontend ↔ backend on different Vercel subdomains):
 *
 * 1. Login/Signup  → backend returns { token, user } in response body
 *                  → token saved to localStorage
 *                  → axios sends it as Authorization: Bearer on every request
 *
 * 2. Page refresh  → token read from localStorage
 *                  → GET /auth/me called with Bearer token to restore user state
 *                  → if token is expired/invalid → localStorage cleared → logged out
 *
 * 3. Logout        → localStorage cleared + server cookie cleared
 *
 * Why not httpOnly cookie alone?
 *   Frontend and backend are on DIFFERENT origins (cross-site).
 *   Even with SameSite=None + Secure, some browsers (Safari ITP, Brave)
 *   block third-party cookies entirely. Authorization header is reliable
 *   across ALL browsers for cross-origin APIs.
 */
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount — restore session from localStorage token
  const loadUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      // axios interceptor will attach Authorization: Bearer <token>
      const { data } = await api.get("/auth/me");
      setUser(data.data);
    } catch {
      // Token invalid or expired — clear it
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUser(); }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    // Save token so axios can attach it on future requests + page refreshes
    if (data.token) localStorage.setItem("token", data.token);
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name}!`);
    return data.user;
  };

  const signup = async (payload) => {
    const { data } = await api.post("/auth/signup", payload);
    if (data.token) localStorage.setItem("token", data.token);
    setUser(data.user);
    toast.success("Account created successfully!");
    return data.user;
  };

  const logout = async () => {
    try {
      await api.get("/auth/logout");
    } catch { /* ignore */ }
    localStorage.removeItem("token");
    setUser(null);
    toast.success("Logged out");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

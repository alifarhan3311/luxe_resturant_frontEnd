/**
 * AuthContext — OWASP A02 / A07
 *
 * Security fixes:
 *  - JWT is NO LONGER stored in localStorage (XSS vulnerability removed)
 *  - Auth state is driven entirely by the httpOnly cookie set by the server
 *  - axios is configured withCredentials:true so cookie is sent automatically
 *  - /api/auth/me is called on mount to restore session from cookie
 *  - On logout, server clears the cookie; we just clear local state
 */
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from httpOnly cookie on every page load
  const loadUser = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.data);
    } catch {
      // 401 means no valid cookie — user is simply not logged in
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUser(); }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    // Cookie is set by server automatically (withCredentials: true)
    // No localStorage write — token lives only in httpOnly cookie
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name}!`);
    return data.user;
  };

  const signup = async (payload) => {
    const { data } = await api.post("/auth/signup", payload);
    setUser(data.user);
    toast.success("Account created successfully!");
    return data.user;
  };

  const logout = async () => {
    try {
      await api.get("/auth/logout"); // server clears the cookie
    } catch { /* ignore network errors on logout */ }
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

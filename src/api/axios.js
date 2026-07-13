/**
 * Axios instance
 *
 * Auth strategy for cross-origin Vercel deployment:
 *  - Token is stored in localStorage (set after login/signup)
 *  - Every request attaches it via Authorization: Bearer header
 *  - withCredentials:true also sends httpOnly cookie as backup
 *  - On 401, token is cleared from localStorage automatically
 */
import axios from "axios";

const api = axios.create({
  baseURL:         import.meta.env.VITE_API_URL || "/api",
  withCredentials: true,
  timeout:         20000,
});

// Attach token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Auto-clear stale token on 401
    if (err?.response?.status === 401) {
      localStorage.removeItem("token");
    }
    const message =
      err?.response?.data?.message ||
      (err.code === "ECONNABORTED"
        ? "Request timed out. Please try again."
        : "Something went wrong");
    return Promise.reject({ ...err, message });
  }
);

export default api;

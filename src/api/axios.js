/**
 * Axios instance
 *
 * Local dev:  VITE_API_URL is empty → Vite proxy forwards /api → localhost:5000
 * Production: VITE_API_URL = https://luxe-resturant-backend.vercel.app/api
 */
import axios from "axios";

const api = axios.create({
  baseURL:         import.meta.env.VITE_API_URL || "/api",
  withCredentials: true,   // send httpOnly auth cookie on every request
  timeout:         20000,  // 20s — Vercel cold starts can be slow
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err?.response?.data?.message ||
      (err.code === "ECONNABORTED" ? "Request timed out. Please try again." : "Something went wrong");
    return Promise.reject({ ...err, message });
  }
);

export default api;

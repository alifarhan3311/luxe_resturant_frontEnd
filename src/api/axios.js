/**
 * Axios instance — OWASP A02 / A07
 *
 * Security:
 *  - withCredentials: true  → sends httpOnly cookie on every request (no localStorage)
 *  - Authorization header removed — token lives in httpOnly cookie only
 *  - Error interceptor normalises messages without leaking internals
 */
import axios from "axios";

const api = axios.create({
  baseURL:         "/api",
  withCredentials: true,   // sends the httpOnly auth cookie automatically
  timeout:         15000,  // 15s timeout — prevents hanging requests
});

// No request interceptor that reads localStorage — that was the XSS vector
// The httpOnly cookie is sent automatically by the browser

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

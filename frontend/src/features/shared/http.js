import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  withCredentials: true,
});

// Response interceptor: error normalize karo
http.interceptors.response.use(
  (res) => res,
  (err) => {
    const normalized = {
      message:
        err.response?.data?.message ||
        (err.request
          ? "Network error, internet check karo"
          : "Kuch galat ho gaya"),
      status: err.response?.status ?? null,
      code: err.response?.data?.code ?? null,
    };
    return Promise.reject(normalized);
  },
);

export default http;

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

// Response interceptor: error normalize karo
api.interceptors.response.use(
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
type formData = {
  username: string;
  email: string;
  password: string;
};
export async function register(formData: formData) {
  try {
    const response = await api.post("/register", formData);
    return response.data;
  } catch (err) {
    throw err;
  }
}

export async function login(formData: { email: string; password: string }) {
  try {
    const response = await api.post("/login", formData);
    return response.data;
  } catch (err) {
    throw err;
  }
}

export async function getMe() {
  try {
    const response = await api.get("/me");
    return response.data;
  } catch (err) {
    throw err;
  }
}

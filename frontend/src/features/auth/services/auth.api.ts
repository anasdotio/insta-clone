import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});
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

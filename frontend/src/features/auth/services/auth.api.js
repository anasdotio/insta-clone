import http from "../../shared/http";

export const loginApi = async (email, password) => {
  const response = await http.post("/auth/login", { email, password });
  return response.data;
};

export const registerApi = async (username, email, password) => {
  const response = await http.post("/auth/register", {
    username,
    email,
    password,
  });
  return response.data;
};

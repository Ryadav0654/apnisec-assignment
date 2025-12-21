import apiClient from "../apiClient";

export const registerUser = async (data: {
  email: string;
  password: string;
  name?: string;
}) => {
  const res = await apiClient.post("/api/auth/register", data);
  return res.data;
};

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await apiClient.post("/api/auth/login", data);
  return res.data;
};

export const logoutUser = async () => {
  const res = await apiClient.post("/api/auth/logout");
  return res.data;
};

export const getMe = async () => {
  const res = await apiClient.get("/api/auth/me");
  return res.data;
};

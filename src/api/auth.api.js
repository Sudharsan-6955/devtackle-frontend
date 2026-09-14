import api from "./axios";
import { getRefreshToken } from "../utils/tokenStorage";

export const loginApi = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const registerApi = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const logoutApi = async () => {
  const refreshToken = getRefreshToken();
  const response = await api.post("/auth/logout", { refreshToken });
  return response.data;
};

export const refreshTokenApi = async () => {
  const refreshToken = getRefreshToken();
  const response = await api.post("/auth/refresh", { refreshToken });
  return response.data;
};

export const verifyEmailApi = async (token) => {
  const response = await api.get(`/auth/verify-email/${token}`);
  return response.data;
};

export const resendVerificationApi = async (email) => {
  const response = await api.post("/auth/resend-verification", { email });
  return response.data;
};

export const forgotPasswordApi = async (email) => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

export const resetPasswordApi = async (token, password) => {
  const response = await api.post(`/auth/reset-password/${token}`, { password });
  return response.data;
};
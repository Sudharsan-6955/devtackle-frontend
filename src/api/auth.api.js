import api from "./axios";

export const loginApi = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const registerApi = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

// Refresh token lives in an httpOnly cookie; no body is required.
export const logoutApi = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

export const refreshTokenApi = async () => {
  const response = await api.post("/auth/refresh");
  return response.data;
};

// Exchange the one-time OAuth code (from the redirect URL) for a session.
export const exchangeOAuthCodeApi = async (code) => {
  const response = await api.post("/auth/oauth/exchange", { code });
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

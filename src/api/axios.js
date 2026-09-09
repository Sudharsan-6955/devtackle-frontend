import axios from "axios";
import {
  getToken,
  setToken,
  clearToken,
  getRefreshToken,
  setRefreshToken,
} from "../utils/tokenStorage";

// Track refresh state
let isRefreshing = false;

// Store requests waiting for refresh
let failedQueue = [];

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Retry all waiting requests after refresh
const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

// ----------------------------
// Request Interceptor
// ----------------------------
api.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ----------------------------
// Response Interceptor
// ----------------------------
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    const isAuthEndpoint =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register") ||
      requestUrl.includes("/auth/refresh") ||
      requestUrl.includes("/auth/forgotpassword") ||
      requestUrl.includes("/auth/verify-email") ||
      requestUrl.includes("/auth/logout");

    // Do not refresh for:
    // - non-401 errors
    // - already retried requests
    // - auth endpoints (login, register, etc.)
    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      isAuthEndpoint
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // --------------------------------
    // Refresh already in progress
    // --------------------------------
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve,
          reject,
        });
      })
        .then((token) => {
          originalRequest.headers =
            originalRequest.headers || {};

          originalRequest.headers.Authorization = `Bearer ${token}`;

          return api(originalRequest);
        })
        .catch((queueError) => {
          return Promise.reject(queueError);
        });
    }

    // --------------------------------
    // Start refresh
    // --------------------------------
    isRefreshing = true;

    try {
      const refreshToken = getRefreshToken();
      const response = await api.post("/auth/refresh", {
        refreshToken,
      });

      const newAccessToken = response.data.accessToken;

      if (!newAccessToken) {
        throw new Error("Refresh response did not contain an access token");
      }

      // Save new token
      setToken(newAccessToken);

      if (response.data.refreshToken) {
        setRefreshToken(response.data.refreshToken);
      }

      // Resolve all waiting requests
      processQueue(null, newAccessToken);

      // Retry current request
      originalRequest.headers =
        originalRequest.headers || {};

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      // Reject all waiting requests
      processQueue(refreshError);

      // Clear invalid/expired token
      clearToken();

      return Promise.reject(refreshError);
    } finally {
      // Always release refresh lock
      isRefreshing = false;
    }
  }
);

export default api;
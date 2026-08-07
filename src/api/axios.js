import axios from "axios";
import { getToken, setToken, clearToken } from "../utils/tokenStorage";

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
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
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

    // Attach access token if available
    if (token) {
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

    // Ignore requests that are not eligible for refresh
    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // If refresh is already running, wait for it
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    // Start refresh
    isRefreshing = true;

    try {
      // Request a new access token
      const response = await api.post("/auth/refresh");

      const newAccessToken = response.data.accessToken;

      // Save new access token
      setToken(newAccessToken);

      // Retry all waiting requests
      processQueue(null, newAccessToken);

      // Retry current request
      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return api(originalRequest);

    } catch (refreshError) {

      // Reject all waiting requests
      processQueue(refreshError);

      // Clear token
      clearToken();

      // Redirect to login
      if (window.location.pathname !== "/login") {
        window.location.replace("/login");
      }

      return Promise.reject(refreshError);

    } finally {
      // Allow future refresh requests
      isRefreshing = false;
    }
  }
);

export default api;
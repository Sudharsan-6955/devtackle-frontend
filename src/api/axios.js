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

// Successful requests to these endpoints can record daily streak activity on
// the backend. After such a response we notify the auth provider so the streak
// query refetches immediately instead of showing a stale cached value.
const STREAK_ACTION_URL = /^\/(problems|solutions|votes|bookmarks|ai|payments)(\/|$)/;
const SOLUTIONS_READ_URL = /^\/problems\/[^/]+\/solutions$/;

const isStreakAction = (method, url) => {
  if (!url) return false;
  const path = url.split("?")[0];
  if (!STREAK_ACTION_URL.test(path)) return false;
  const verb = (method || "get").toLowerCase();
  if (verb !== "get") return true;
  // Viewing solutions while signed in also counts as daily activity.
  return SOLUTIONS_READ_URL.test(path);
};

api.interceptors.response.use(
  (response) => {
    const config = response.config || {};
    if (isStreakAction(config.method, config.url) && getToken()) {
      try {
        window.dispatchEvent(new Event("devtackle:streak-activity"));
      } catch {
        // Ignore environments without window
      }
    }
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    const isAuthEndpoint = requestUrl.includes("/auth/");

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
    // Start refresh (refresh token travels only in the httpOnly cookie)
    // --------------------------------
    isRefreshing = true;

    try {
      const response = await api.post("/auth/refresh");

      const newAccessToken = response.data.accessToken;

      if (!newAccessToken) {
        throw new Error("Refresh response did not contain an access token");
      }

      // Save new access token (memory + sessionStorage)
      setToken(newAccessToken);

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

      // Clear invalid/expired token and notify AuthProvider to clear user state
      clearToken();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("devtackle:session-expired"));
      }

      return Promise.reject(refreshError);
    } finally {
      // Always release refresh lock
      isRefreshing = false;
    }
  }
);

export default api;

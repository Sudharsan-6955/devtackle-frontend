import axios from "axios";

import {
  getToken,
  setToken,
  clearToken,
} from "../utils/tokenStorage";

// --------------------------------------------------
// Axios instance
// --------------------------------------------------

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

// --------------------------------------------------
// Refresh state
// --------------------------------------------------

let isRefreshing = false;

let failedQueue = [];

// --------------------------------------------------
// Process queued requests
// --------------------------------------------------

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

// --------------------------------------------------
// Request Interceptor
// --------------------------------------------------

api.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers = config.headers || {};

      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// --------------------------------------------------
// Response Interceptor
// --------------------------------------------------

api.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    // No request information
    if (!originalRequest) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    // ------------------------------------------------
    // Do NOT refresh when:
    //
    // 1. Error isn't 401
    // 2. Request was already retried
    // 3. Request itself is refresh
    // ------------------------------------------------

    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      requestUrl.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // ------------------------------------------------
    // Another request is already refreshing
    // ------------------------------------------------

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

          originalRequest.headers.Authorization =
            `Bearer ${token}`;

          return api(originalRequest);
        })
        .catch((queueError) => {
          return Promise.reject(queueError);
        });
    }

    // ------------------------------------------------
    // Start refresh
    // ------------------------------------------------

    isRefreshing = true;

    try {
      /*
       * IMPORTANT:
       *
       * Use plain axios here instead of `api`.
       * This prevents the refresh request from
       * passing through the same response interceptor.
       */
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/refresh`,
        {},
        {
          withCredentials: true,
        }
      );

      const newAccessToken = response.data.accessToken;

      if (!newAccessToken) {
        throw new Error(
          "Refresh response did not contain an access token"
        );
      }

      // Save new access token
      setToken(newAccessToken);

      // Resolve waiting requests
      processQueue(null, newAccessToken);

      // Retry original request
      originalRequest.headers =
        originalRequest.headers || {};

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      // Reject waiting requests
      processQueue(refreshError);

      // Remove access token
      clearToken();

      // Redirect to login
      if (window.location.pathname !== "/login") {
        window.location.replace("/login");
      }

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
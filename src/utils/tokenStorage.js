const ACCESS_TOKEN_KEY = "devtackle_access_token";
const REFRESH_TOKEN_KEY = "devtackle_refresh_token";

let accessToken = null;

// Save access token
export const setToken = (token) => {
  accessToken = token;
  try {
    if (token) {
      sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
};

// Get current access token
export const getToken = () => {
  if (accessToken) {
    return accessToken;
  }
  try {
    const stored =
      sessionStorage.getItem(ACCESS_TOKEN_KEY) ||
      localStorage.getItem(ACCESS_TOKEN_KEY);
    if (stored) {
      accessToken = stored;
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
};

// Clear access token
export const clearToken = () => {
  accessToken = null;
  try {
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
};

// Save refresh token
export const setRefreshToken = (token) => {
  try {
    if (token) {
      localStorage.setItem(REFRESH_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
};

// Get current refresh token
export const getRefreshToken = () => {
  try {
    return localStorage.getItem(REFRESH_TOKEN_KEY) || null;
  } catch {
    return null;
  }
};

// User Profile Cache for instant Zero-Flicker Navbar Rendering
const USER_KEY = "devtackle_user_cache";
const LEGACY_USER_KEY = "devsolve_user_cache";

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY) || localStorage.getItem(LEGACY_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      // Auto-heal if response wrapper was previously cached
      if (parsed.user && typeof parsed.user === "object") {
        return parsed.user;
      }
    }
    return parsed;
  } catch {
    return null;
  }
};

export const setStoredUser = (user) => {
  try {
    if (user) {
      // Unwrap if passed { success: true, user: { ... } }
      const cleanUser = user?.user && typeof user.user === "object" ? user.user : user;
      localStorage.setItem(USER_KEY, JSON.stringify(cleanUser));
    } else {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(LEGACY_USER_KEY);
    }
  } catch {
    // Ignore storage write errors
  }
};

export const clearStoredUser = () => {
  try {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(LEGACY_USER_KEY);
  } catch {
    // Ignore storage removal errors
  }
};
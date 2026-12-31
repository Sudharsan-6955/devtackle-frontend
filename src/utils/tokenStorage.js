const ACCESS_TOKEN_KEY = "devtackle_access_token";
const LEGACY_REFRESH_TOKEN_KEY = "devtackle_refresh_token";
const ACCESS_TOKEN_CHANGED_EVENT = "devtackle:access-token-changed";

// Access token lives in memory + sessionStorage (per-tab) only.
// The refresh token is NEVER stored in JS-accessible storage: it lives in an
// httpOnly cookie managed by the backend.
let accessToken = null;

const notifyTokenChanged = () => {
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(ACCESS_TOKEN_CHANGED_EVENT));
    }
  } catch {
    // Ignore event dispatch errors
  }
};

const purgeLegacyStorage = () => {
  try {
    localStorage.removeItem(LEGACY_REFRESH_TOKEN_KEY);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
};

// Save access token
export const setToken = (token) => {
  accessToken = token || null;
  purgeLegacyStorage();
  try {
    if (token) {
      sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
  notifyTokenChanged();
};

// Get current access token
export const getToken = () => {
  if (accessToken) {
    return accessToken;
  }
  try {
    const stored = sessionStorage.getItem(ACCESS_TOKEN_KEY);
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
  } catch {
    // Ignore storage errors
  }
  purgeLegacyStorage();
  notifyTokenChanged();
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

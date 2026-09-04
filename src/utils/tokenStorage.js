let accessToken = null;

// Save access token
export const setToken = (token) => {
  accessToken = token;
};

// Get current access token
export const getToken = () => {
  return accessToken;
};

// Clear access token
export const clearToken = () => {
  accessToken = null;
};

// User Profile Cache for instant Zero-Flicker Navbar Rendering
const USER_KEY = "devtackle_user_cache";
const LEGACY_USER_KEY = "devsolve_user_cache";

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY) || localStorage.getItem(LEGACY_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setStoredUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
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
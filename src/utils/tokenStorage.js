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
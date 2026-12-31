import {
  useCallback,
  useMemo,
  useState,
  useEffect,
  useRef,
} from "react";

import {
  loginApi,
  registerApi,
  logoutApi,
  refreshTokenApi,
} from "../api/auth.api";

import { getMeApi } from "../api/user.api";

import {
  setToken,
  getToken,
  clearToken,
  getStoredUser,
  setStoredUser,
  clearStoredUser,
} from "../utils/tokenStorage";

import { useQueryClient } from "@tanstack/react-query";

import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();

  const [user, setUser] = useState(() => getStoredUser());
  const [accessToken, setAccessToken] = useState(() => getToken());

  // Used for login/register operations
  const [loading, setLoading] = useState(false);

  // If there's a cached user but no cached token, session must be restored before rendering protected routes.
  const [authInitializing, setAuthInitializing] = useState(() => {
    const cachedUser = getStoredUser();
    const cachedToken = getToken();
    return Boolean(cachedUser && !cachedToken);
  });

  const hasRestored = useRef(false);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);

    try {
      const res = await loginApi({
        email,
        password,
      });

      setAccessToken(res.accessToken);
      setToken(res.accessToken);
      setUser(res.user);
      setStoredUser(res.user);

      return res.user;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (data) => {
    setLoading(true);

    try {
      const res = await registerApi(data);

      return res;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } finally {
      clearToken();
      clearStoredUser();

      setAccessToken(null);
      setUser(null);

      queryClient.removeQueries({
        queryKey: ["profile"],
      });
    }
  }, [queryClient]);

  // Clear client auth state whenever the axios interceptor reports an
  // unrecoverable session expiry.
  useEffect(() => {
    const handleSessionExpired = () => {
      clearToken();
      clearStoredUser();
      setAccessToken(null);
      setUser(null);
      queryClient.removeQueries({ queryKey: ["profile"] });
    };

    window.addEventListener("devtackle:session-expired", handleSessionExpired);
    return () =>
      window.removeEventListener("devtackle:session-expired", handleSessionExpired);
  }, [queryClient]);

  // Keep context `accessToken` in sync when the axios interceptor or the OAuth
  // callback updates the token directly in tokenStorage.
  useEffect(() => {
    const syncToken = () => setAccessToken(getToken());
    window.addEventListener("devtackle:access-token-changed", syncToken);
    return () =>
      window.removeEventListener("devtackle:access-token-changed", syncToken);
  }, []);

  // Refresh streak-related queries after any successful action that can record
  // daily streak activity (like, solve, bookmark, read solutions, AI unlock).
  useEffect(() => {
    const handleStreakActivity = () => {
      queryClient.invalidateQueries({ queryKey: ["user-streak"] });
      queryClient.invalidateQueries({ queryKey: ["profile", "me"] });
      queryClient.invalidateQueries({ queryKey: ["profile", "stats"] });
    };
    window.addEventListener("devtackle:streak-activity", handleStreakActivity);
    return () =>
      window.removeEventListener(
        "devtackle:streak-activity",
        handleStreakActivity
      );
  }, [queryClient]);

  useEffect(() => {
    if (hasRestored.current) {
      return;
    }

    hasRestored.current = true;

    const restoreSession = async () => {
      // If access token is already valid in storage/memory, skip redundant refresh
      const currentToken = getToken();
      if (currentToken) {
        setAuthInitializing(false);
        return;
      }

      // Only attempt a cookie-based refresh when this browser had a cached user.
      if (!getStoredUser()) {
        setAuthInitializing(false);
        return;
      }

      try {
        const refresh = await refreshTokenApi();

        // 1. First sync token directly to memory & storage
        setToken(refresh.accessToken);
        setAccessToken(refresh.accessToken);

        // 2. Direct user sync without redundant network roundtrip
        if (refresh.user) {
          setUser(refresh.user);
          setStoredUser(refresh.user);
        } else {
          const me = await getMeApi();
          setUser(me.user);
          setStoredUser(me.user);
        }
      } catch {
        clearToken();
        clearStoredUser();
        setAccessToken(null);
        setUser(null);
      } finally {
        setAuthInitializing(false);
      }
    };

    restoreSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      setUser,
      accessToken,

      // Login/register loading
      loading,

      // Initial auth restoration
      authInitializing,

      isAuthenticated: Boolean(user),

      login,
      register,
      logout,
    }),
    [
      user,
      accessToken,
      loading,
      authInitializing,
      login,
      register,
      logout,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

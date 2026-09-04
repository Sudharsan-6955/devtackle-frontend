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
  const [accessToken, setAccessToken] = useState(null);

  // Used for login/register operations
  const [loading, setLoading] = useState(false);

  // Used ONLY for initial session restoration (starts false if user is cached)
  const [authInitializing, setAuthInitializing] = useState(() => !getStoredUser());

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

  useEffect(() => {
    if (hasRestored.current) {
      return;
    }

    hasRestored.current = true;

    const restoreSession = async () => {
      try {
        const refresh = await refreshTokenApi();

        // 1. First sync token directly to memory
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
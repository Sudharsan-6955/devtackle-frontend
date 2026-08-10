import {
  createContext,
  useContext,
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
} from "../utils/tokenStorage";
import { useQueryClient } from "@tanstack/react-query";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();

  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const hasRestored = useRef(false);
  // Login user
  const login = async ({ email, password }) => {
    setLoading(true);

    try {
      const res = await loginApi({
        email,
        password,
      });

      // Save access token in memory
      setAccessToken(res.accessToken);
      setToken(res.accessToken);

      // Save current user
      setUser(res.user);

      return res.user;
    } finally {
      setLoading(false);
    }
  };

  // Register new user
  const register = async (data) => {
    setLoading(true);

    try {
      const res = await registerApi(data);
      return res;
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      // Clear token from memory
      clearToken();

      setAccessToken(null);
      setUser(null);
    }
  };

  // Restore session after browser refresh
  useEffect(() => {
    if (hasRestored.current) return;

    hasRestored.current = true;

    const restoreSession = async () => {
      try {
        const refresh = await refreshTokenApi();

        setAccessToken(refresh.accessToken);
        setToken(refresh.accessToken);

        const me = await getMeApi();
        setUser(me.user);

        // Refresh all cached problems
        await queryClient.refetchQueries({
          queryKey: ["problems"],
        });

      } catch (error) {
        clearToken();
        setAccessToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      loading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
    }),
    [user, accessToken, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return ctx;
}
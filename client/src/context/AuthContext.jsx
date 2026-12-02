import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../api/index.js";
import { getToken, setToken } from "../api/http.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let active = true;

    async function restore() {
      if (!getToken()) {
        setInitializing(false);
        return;
      }
      try {
        const data = await authApi.me();
        if (active) setUser(data.user);
      } catch {
        setToken(null);
      } finally {
        if (active) setInitializing(false);
      }
    }

    restore();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function onExpired() {
      setUser(null);
    }
    window.addEventListener("queso:session-expired", onExpired);
    return () => window.removeEventListener("queso:session-expired", onExpired);
  }, []);

  const value = useMemo(
    () => ({
      user,
      initializing,
      isAdmin: user?.role === "admin",
      async login(email, password) {
        const data = await authApi.login({ email, password });
        setToken(data.token);
        setUser(data.user);
        return data.user;
      },
      async register(payload) {
        const data = await authApi.register(payload);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      },
      logout() {
        setToken(null);
        setUser(null);
      },
      updateUser(nextUser) {
        setUser(nextUser);
      },
      async refreshUser() {
        const data = await authApi.me();
        setUser(data.user);
        return data.user;
      },
    }),
    [user, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
}

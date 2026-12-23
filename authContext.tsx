import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { configureApiClient } from "./apiClient";
import type { SessionUser } from "./roles";

export type Locale = "ar" | "en";

interface AuthContextValue {
  user: SessionUser | null;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  setSession: (user: SessionUser | null, accessToken: string | null) => void;
  enterGuestMode: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [locale, setLocale] = useState<Locale>("ar");

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  useEffect(() => {
    configureApiClient({
      getAccessToken: () => accessToken,
      onUnauthorized: () => { setAccessToken(null); setUser(null); },
    });
  }, [accessToken]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    locale,
    setLocale,
    setSession: (nextUser, nextToken) => { setUser(nextUser); setAccessToken(nextToken); },
    enterGuestMode: () => { setAccessToken(null); setUser({ id: "guest", name: "زائر", role: "guest" }); },
    logout: () => { setAccessToken(null); setUser(null); },
  }), [user, locale]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

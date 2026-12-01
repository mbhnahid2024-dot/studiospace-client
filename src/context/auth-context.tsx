"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { AuthUser } from "@/types";

interface AuthContextValue {
  user: AuthUser | null;
  /** true until the session is known AND the JWT cookie has been issued */
  loading: boolean;
  logout: () => Promise<void>;
  /** call after changing profile data so the JWT carries fresh values */
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const REISSUE_EVERY_MS = 45 * 60 * 1000; // JWT lives 60 minutes on the server

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending, refetch } = authClient.useSession();
  const [tokenReady, setTokenReady] = useState(false);
  const userId = session?.user?.id ?? null;

  useEffect(() => {
    if (isPending) return;
    if (!userId) {
      setTokenReady(true);
      return;
    }
    let cancelled = false;
    setTokenReady(false);
    const issue = () => api.post("/session/token").catch(() => undefined);
    issue().finally(() => {
      if (!cancelled) setTokenReady(true);
    });
    const timer = setInterval(issue, REISSUE_EVERY_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [isPending, userId]);

  const user = useMemo<AuthUser | null>(
    () =>
      session?.user
        ? {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email,
            image: session.user.image ?? null,
          }
        : null,
    [session],
  );

  const logout = useCallback(async () => {
    await api.post("/session/logout").catch(() => undefined); // clears the JWT cookie
    await authClient.signOut(); // clears the Better Auth session
  }, []);

  const refresh = useCallback(async () => {
    await refetch();
    await api.post("/session/token").catch(() => undefined);
  }, [refetch]);

  const value = useMemo(
    () => ({ user, loading: isPending || !tokenReady, logout, refresh }),
    [user, isPending, tokenReady, logout, refresh],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

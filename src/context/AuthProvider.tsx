import { useCallback, useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user };
    case "logout":
      return { status: "anon" };
  }
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY)
    ? { status: "loading" }
    : { status: "anon" };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }, [queryClient]);

  // Vérification initiale du token présent dans localStorage (F5)
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;

    const controller = new AbortController();

    async function verifySession() {
      try {
        const res = await apiFetch("/auth/me", { signal: controller.signal });
        const user: User = await res.json();
        if (!controller.signal.aborted) {
          dispatch({ type: "login", user });
        }
      } catch {
        if (!controller.signal.aborted) {
          logout();
        }
      }
    }

    void verifySession();

    return () => {
      controller.abort();
    };
  }, [logout]);

  // Bonus : déconnexion automatique sur 401
  useEffect(() => {
    window.addEventListener("chirpy:logout", logout);
    return () => {
      window.removeEventListener("chirpy:logout", logout);
    };
  }, [logout]);

  async function authenticate(path: string, payload: Record<string, string>) {
    const res = await apiFetch(path, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const data: { token: string; user: User } = await res.json();
    localStorage.setItem(TOKEN_KEY, data.token);
    queryClient.clear();
    dispatch({ type: "login", user: data.user });
  }

  async function login(username: string, password: string) {
    await authenticate("/auth/login", { username, password });
  }

  async function register(username: string, password: string, displayName: string) {
    await authenticate("/auth/register", { username, password, displayName });
  }

  const user = state.status === "authed" ? state.user : null;

  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

interface User {
  sub: string;
  email: string;
  name?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (user?: User) => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
  });

  const refresh = useCallback((): Promise<void> => {
    return fetch("/api/auth/me", {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) {
          setState({
            isAuthenticated: false,
            user: null,
            isLoading: false,
          });
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) {
          setState({
            isAuthenticated: data.isAuthenticated ?? false,
            user: data.user ?? null,
            isLoading: false,
          });
        }
      })
      .catch(() => {
        setState({
          isAuthenticated: false,
          user: null,
          isLoading: false,
        });
      });
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback((user?: User): Promise<void> => {
    if (user) {
      setState({
        isAuthenticated: true,
        user,
        isLoading: false,
      });
      return Promise.resolve();
    }
    return refresh();
  }, [refresh]);

  const logout = useCallback(() => {
    setState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
    });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

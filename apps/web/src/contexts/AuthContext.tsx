"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { apiRequest, ApiError } from "@/lib/api";
import { AuthUser, AuthContextType } from "@/types/auth.types";

interface AuthResponse {
  user: AuthUser;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshUser = useCallback(async () => {
    try {
      setAuthError(null);

      const response = await apiRequest<AuthResponse>("/auth/me");

      if (!response.data?.user) {
        throw new Error("Invalid authentication response");
      }

      setUser(response.data.user);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setUser(null);
        return;
      }

      // Do not incorrectly log out users on network failures.
      throw error;
    }
  }, []);

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      try {
        await refreshUser();
      } catch (error) {
        if (active) {
          setAuthError(
            error instanceof Error
              ? error.message
              : "Unable to restore your session",
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void initializeAuth();

    return () => {
      active = false;
    };
  }, [refreshUser]);

  const login = async (email: string, password: string) => {
    const response = await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (!response.data?.user) {
      throw new Error("Invalid login response");
    }

    setUser(response.data.user);
    setAuthError(null);
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.data?.user) {
      throw new Error("Invalid registration response");
    }

    setUser(response.data.user);
    setAuthError(null);
  };

  const logout = async () => {
    await apiRequest("/auth/logout", {
      method: "POST",
    });

    setUser(null);
    setAuthError(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    register,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {authError ? (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
          <h2 className="text-xl font-semibold">
            Unable to restore your session
          </h2>

          <p className="text-sm text-slate-500">
            Please check your internet connection and try again.
          </p>

          <button
            onClick={() => {
              setIsLoading(true);
              refreshUser()
                .catch((error) => {
                  setAuthError(
                    error instanceof Error
                      ? error.message
                      : "Something went wrong",
                  );
                })
                .finally(() => setIsLoading(false));
            }}
            className="rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Retry
          </button>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}
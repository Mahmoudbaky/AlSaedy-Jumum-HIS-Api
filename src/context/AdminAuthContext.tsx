import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import * as adminApi from '@/lib/adminApi';
import { ApiError } from '@/lib/http';
import type { StaffUser, TokenPair } from '@/lib/types';

const STORAGE_KEY = 'alsaedy_admin_auth';

interface StoredSession {
  user: StaffUser;
  tokens: TokenPair;
}

interface AdminAuthContextValue {
  user: StaffUser | null;
  isLoading: boolean;
  startLogin: (email: string, password: string) => Promise<void>;
  verifyOtp: (email: string, code: string) => Promise<void>;
  resendOtp: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  authFetch: <T>(fn: (token: string) => Promise<T>) => Promise<T>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function readStoredSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<StoredSession | null>(() => readStoredSession());
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (session) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [session]);

  // Step 1: verify credentials; the backend emails an OTP. No session yet.
  const startLogin = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      await adminApi.staffLogin(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: exchange the OTP for tokens, then enforce the admin-role gate.
  const verifyOtp = async (email: string, code: string): Promise<void> => {
    setIsLoading(true);
    try {
      const result = await adminApi.staffVerifyOtp(email, code);
      if (result.user.role?.toLowerCase() !== 'admin') {
        throw new ApiError('This account does not have admin access', 403);
      }
      setSession(result);
    } finally {
      setIsLoading(false);
    }
  };

  const resendOtp = async (email: string): Promise<void> => {
    await adminApi.staffResendOtp(email);
  };

  const logout = async (): Promise<void> => {
    if (session) {
      try {
        await adminApi.staffLogout(session.tokens.refreshToken);
      } catch {
        // best-effort — clear the local session regardless of server response
      }
    }
    setSession(null);
  };

  // Calls `fn` with a valid access token, silently refreshing once on a 401 before giving up.
  const authFetch = async <T,>(fn: (token: string) => Promise<T>): Promise<T> => {
    if (!session) {
      throw new ApiError('Not authenticated', 401);
    }
    try {
      return await fn(session.tokens.accessToken);
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 401) {
        try {
          const tokens = await adminApi.staffRefresh(session.tokens.refreshToken);
          setSession({ ...session, tokens });
          return await fn(tokens.accessToken);
        } catch {
          setSession(null);
          throw error;
        }
      }
      throw error;
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{ user: session?.user ?? null, isLoading, startLogin, verifyOtp, resendOtp, logout, authFetch }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return ctx;
}

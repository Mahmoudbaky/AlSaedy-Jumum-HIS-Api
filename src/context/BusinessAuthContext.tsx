import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import * as businessApi from '@/lib/businessApi';
import { ApiError } from '@/lib/http';
import type { SafeBusiness, TokenPair } from '@/lib/types';

const STORAGE_KEY = 'alsaedy_business_auth';

interface StoredSession {
  business: SafeBusiness;
  tokens: TokenPair;
}

interface BusinessAuthContextValue {
  business: SafeBusiness | null;
  isLoading: boolean;
  startLogin: (email: string, password: string) => Promise<void>;
  verifyOtp: (email: string, code: string) => Promise<void>;
  resendOtp: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  authFetch: <T>(fn: (token: string) => Promise<T>) => Promise<T>;
}

const BusinessAuthContext = createContext<BusinessAuthContextValue | null>(null);

function readStoredSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
}

export function BusinessAuthProvider({ children }: { children: ReactNode }) {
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
      await businessApi.businessLogin(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: exchange the OTP for tokens and establish the session.
  const verifyOtp = async (email: string, code: string): Promise<void> => {
    setIsLoading(true);
    try {
      const result = await businessApi.businessVerifyOtp(email, code);
      setSession(result);
    } finally {
      setIsLoading(false);
    }
  };

  const resendOtp = async (email: string): Promise<void> => {
    await businessApi.businessResendOtp(email);
  };

  const logout = async (): Promise<void> => {
    if (session) {
      try {
        await businessApi.businessLogout(session.tokens.refreshToken);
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
          const tokens = await businessApi.businessRefresh(session.tokens.refreshToken);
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

  const refreshProfile = async (): Promise<void> => {
    const business = await authFetch((token) => businessApi.getMyProfile(token));
    setSession((prev) => (prev ? { ...prev, business } : prev));
  };

  return (
    <BusinessAuthContext.Provider
      value={{
        business: session?.business ?? null,
        isLoading,
        startLogin,
        verifyOtp,
        resendOtp,
        logout,
        refreshProfile,
        authFetch,
      }}
    >
      {children}
    </BusinessAuthContext.Provider>
  );
}

export function useBusinessAuth(): BusinessAuthContextValue {
  const ctx = useContext(BusinessAuthContext);
  if (!ctx) {
    throw new Error('useBusinessAuth must be used within BusinessAuthProvider');
  }
  return ctx;
}

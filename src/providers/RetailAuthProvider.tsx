'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Member } from '@/types/member';
import { clearBffSession, getBffSession } from '@/services/sessionApi';
import { buildRetailLoginUrl } from '@/lib/retailReturnTo';

interface RetailAuthContextValue {
  member: Member | null;
  pictureUrl: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
  getLoginHref: (returnTo?: string | null) => string;
}

const RetailAuthContext = createContext<RetailAuthContextValue | null>(null);

/**
 * Lightweight Retail Website Auth Provider.
 *
 * Strictly zero `@line/liff` imports — reads authenticated member status and LINE avatar
 * exclusively from our Next.js BFF Route Handler (`GET /api/auth/session`) backed by
 * hardened HttpOnly cookies (`__Host-tj_session` / `__Host-tj_avatar`).
 */
export function RetailAuthProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<Member | null>(null);
  const [pictureUrl, setPictureUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const data = await getBffSession();
      if (data.authenticated && data.member) {
        setMember(data.member);
        setPictureUrl(data.pictureUrl ?? null);
      } else {
        setMember(null);
        setPictureUrl(null);
      }
    } catch {
      setMember(null);
      setPictureUrl(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    getBffSession(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          if (data.authenticated && data.member) {
            setMember(data.member);
            setPictureUrl(data.pictureUrl ?? null);
          } else {
            setMember(null);
            setPictureUrl(null);
          }
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setMember(null);
          setPictureUrl(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const logout = useCallback(async () => {
    setMember(null);
    setPictureUrl(null);
    await clearBffSession();
  }, []);

  const getLoginHref = useCallback((returnTo?: string | null) => {
    return buildRetailLoginUrl(returnTo);
  }, []);

  const value = useMemo<RetailAuthContextValue>(
    () => ({
      member,
      pictureUrl,
      isAuthenticated: Boolean(member),
      loading,
      refreshSession,
      logout,
      getLoginHref,
    }),
    [member, pictureUrl, loading, refreshSession, logout, getLoginHref],
  );

  return (
    <RetailAuthContext.Provider value={value}>
      {children}
    </RetailAuthContext.Provider>
  );
}

export function useRetailAuth(): RetailAuthContextValue {
  const ctx = useContext(RetailAuthContext);
  if (!ctx) {
    throw new Error('useRetailAuth must be used inside RetailAuthProvider');
  }
  return ctx;
}

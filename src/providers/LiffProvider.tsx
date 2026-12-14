'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import liff from '@line/liff';
import {
  isMiniAppAutoLoginPath,
  LIFF_OAUTH_QUERY_KEYS,
  MINIAPP_ROUTES,
} from '@/lib/routes';
import { saveRetailReturnTo } from '@/lib/retailReturnTo';
import { clearBffSession } from '@/services/sessionApi';

interface LiffUser {
  userId: string;
  displayName: string;
  pictureUrl?: string;
}

interface LiffContextType {
  loading: boolean;
  error: string;
  isInitialized: boolean;
  isInClient: boolean;
  isLoggedIn: boolean;
  idToken: string | null;
  user: LiffUser | null;
  login: (redirectUri?: string) => void;
  relogin: (redirectUri?: string) => void;
  logout: () => void;
  scopes: string[];
  registrationToken: string | null;
  setRegistrationToken: (token: string | null) => void;
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
}

const LiffContext = createContext<LiffContextType | null>(null);

const AUTO_LOGIN_GUARD_KEY = 'tj_liff_auto_login_tried';
export const LIFF_RETURN_PATH_KEY = 'tj_liff_return_path';

function buildCleanRedirectUri(customUri?: string): string {
  if (typeof window === 'undefined') return '';
  if (typeof customUri === 'string' && customUri.trim().length > 0) {
    return customUri.trim();
  }

  const url = new URL(window.location.href);
  for (const key of LIFF_OAUTH_QUERY_KEYS) {
    url.searchParams.delete(key);
  }
  url.hash = '';
  return url.toString();
}

function shouldSaveReturnPath(pathname: string): boolean {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return normalized !== '/' && normalized !== MINIAPP_ROUTES.ENTRY;
}

function shouldEnableAutoLoginOnExternalBrowser(): boolean {
  if (typeof window === 'undefined') return false;

  const { pathname, search } = window.location;

  // Explicit whitelist: ONLY dedicated MINI App entry/dashboard routes may trigger auto-login.
  // Public Retail Website routes and onboarding/phone-registration routes never auto-redirect.
  if (!isMiniAppAutoLoginPath(pathname)) {
    return false;
  }

  const params = new URLSearchParams(search);

  // Never auto-redirect again if returning from an OAuth error or active callback
  if (
    params.has('error') ||
    params.has('liffOAuth2Error') ||
    params.has('code')
  ) {
    return false;
  }

  // Anti-redirect-loop guard: allow at most one automatic redirect per browser tab session
  try {
    if (sessionStorage.getItem(AUTO_LOGIN_GUARD_KEY) === '1') {
      return false;
    }
  } catch {
    // If sessionStorage is unavailable (strict privacy mode), fall back to manual login button
    return false;
  }

  return true;
}

function isIdTokenValid(): boolean {
  try {
    const token = liff.getIDToken();
    if (!token) return false;

    const decoded = liff.getDecodedIDToken();
    if (!decoded || typeof decoded.exp !== 'number') {
      return Boolean(token);
    }

    // Treat tokens expiring within 60 seconds as expired
    const nowSec = Math.floor(Date.now() / 1000);
    return decoded.exp > nowSec + 60;
  } catch {
    return false;
  }
}

// Prevent duplicate liff.init() calls in React Strict Mode, while allowing clean retry on failure
let liffInitPromise: Promise<void> | null = null;

function initializeLiff(): Promise<void> {
  if (!liffInitPromise) {
    const liffId = process.env.NEXT_PUBLIC_LIFF_ID;

    if (!liffId) {
      return Promise.reject(new Error('LIFF ID is not configured'));
    }

    const withLoginOnExternalBrowser = shouldEnableAutoLoginOnExternalBrowser();

    // Persist validated Retail `?returnTo=...` BEFORE liff.init() triggers any OAuth redirect
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const returnToParam = searchParams.get('returnTo');
      if (returnToParam) {
        saveRetailReturnTo(returnToParam);
      }
    } catch {
      // Ignore query parsing / storage errors
    }

    if (withLoginOnExternalBrowser) {
      try {
        sessionStorage.setItem(AUTO_LOGIN_GUARD_KEY, '1');
        // Remember current route if not entry route so `/miniapp` callback can restore it
        if (shouldSaveReturnPath(window.location.pathname)) {
          sessionStorage.setItem(
            LIFF_RETURN_PATH_KEY,
            `${window.location.pathname}${window.location.search}`,
          );
        }
      } catch {
        // Ignore storage write errors
      }
    }

    liffInitPromise = liff
      .init({
        liffId,
        withLoginOnExternalBrowser,
      })
      .catch((err) => {
        // Reset cached promise on failure so subsequent retries can recover
        liffInitPromise = null;
        throw err;
      });
  }

  return liffInitPromise;
}

export function LiffProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [isInClient, setIsInClient] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [idToken, setIdToken] = useState<string | null>(null);
  const [user, setUser] = useState<LiffUser | null>(null);
  const [scopes, setScopes] = useState<string[]>([]);

  const isRedirectingToLoginRef = useRef(false);

  const [registrationToken, setRegistrationTokenState] = useState<string | null>(
    () => {
      if (typeof window !== 'undefined') {
        try {
          return sessionStorage.getItem('tj_registration_token');
        } catch {
          return null;
        }
      }
      return null;
    },
  );

  const [accessToken, setAccessTokenState] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      try {
        return sessionStorage.getItem('tj_access_token');
      } catch {
        return null;
      }
    }
    return null;
  });

  const setRegistrationToken = useCallback((token: string | null) => {
    setRegistrationTokenState(token);
    if (typeof window !== 'undefined') {
      try {
        if (token) {
          sessionStorage.setItem('tj_registration_token', token);
        } else {
          sessionStorage.removeItem('tj_registration_token');
        }
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const setAccessToken = useCallback((token: string | null) => {
    setAccessTokenState(token);
    if (typeof window !== 'undefined') {
      try {
        if (token) {
          sessionStorage.setItem('tj_access_token', token);
        } else {
          sessionStorage.removeItem('tj_access_token');
        }
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function setupLiff() {
      try {
        await initializeLiff();

        if (cancelled) return;

        const context = liff.getContext();
        const insideLine = liff.isInClient();
        let loggedIn = liff.isLoggedIn();
        let token = loggedIn ? liff.getIDToken() : null;

        // On External Browser, cached LINE ID Tokens expire after 1 hour while access token may remain.
        // Clear stale external session so user can cleanly re-authenticate instead of hitting 401 loops.
        if (!insideLine && loggedIn && token && !isIdTokenValid()) {
          liff.logout();
          loggedIn = false;
          token = null;
        }

        if (loggedIn) {
          try {
            sessionStorage.removeItem(AUTO_LOGIN_GUARD_KEY);
          } catch {
            // Ignore storage errors
          }
        }

        setScopes(context?.scope ?? []);
        setIsInitialized(true);
        setIsInClient(insideLine);
        setIsLoggedIn(loggedIn);
        setIdToken(token);

        if (loggedIn) {
          try {
            const profile = await liff.getProfile();
            if (!cancelled) {
              setUser({
                userId: profile.userId,
                displayName: profile.displayName,
                pictureUrl: profile.pictureUrl,
              });
            }
          } catch {
            // Profile fetch failure should not block ID-token backend authentication
          }
        }
      } catch (err) {
        if (cancelled) return;

        setError(
          err instanceof Error ? err.message : 'Unable to initialize LIFF',
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void setupLiff();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(
    (customRedirectUri?: string) => {
      if (!isInitialized || isRedirectingToLoginRef.current) return;
      if (liff.isLoggedIn()) return;

      isRedirectingToLoginRef.current = true;
      const redirectUri = buildCleanRedirectUri(customRedirectUri);

      try {
        if (shouldSaveReturnPath(window.location.pathname)) {
          sessionStorage.setItem(
            LIFF_RETURN_PATH_KEY,
            `${window.location.pathname}${window.location.search}`,
          );
        }
      } catch {
        // Ignore storage errors
      }

      if (redirectUri) {
        liff.login({ redirectUri });
      } else {
        liff.login();
      }
    },
    [isInitialized],
  );

  const logout = useCallback(() => {
    setAccessToken(null);
    setRegistrationToken(null);
    setIdToken(null);
    setUser(null);
    setIsLoggedIn(false);
    void clearBffSession();

    if (isInitialized && !liff.isInClient() && liff.isLoggedIn()) {
      liff.logout();
    }
  }, [isInitialized, setAccessToken, setRegistrationToken]);

  const relogin = useCallback(
    (customRedirectUri?: string) => {
      if (!isInitialized || isRedirectingToLoginRef.current) return;

      setAccessToken(null);
      setRegistrationToken(null);

      if (!liff.isInClient() && liff.isLoggedIn()) {
        liff.logout();
      }

      isRedirectingToLoginRef.current = true;
      const redirectUri = buildCleanRedirectUri(customRedirectUri);
      if (redirectUri) {
        liff.login({ redirectUri });
      } else {
        liff.login();
      }
    },
    [isInitialized, setAccessToken, setRegistrationToken],
  );

  return (
    <LiffContext.Provider
      value={{
        loading,
        error,
        isInitialized,
        isInClient,
        isLoggedIn,
        idToken,
        user,
        login,
        relogin,
        logout,
        scopes,
        registrationToken,
        setRegistrationToken,
        accessToken,
        setAccessToken,
      }}
    >
      {children}
    </LiffContext.Provider>
  );
}

export function useLiff() {
  const context = useContext(LiffContext);

  if (!context) {
    throw new Error('useLiff must be used inside LiffProvider');
  }

  return context;
}

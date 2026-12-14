'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LIFF_RETURN_PATH_KEY, useLiff } from '@/providers/LiffProvider';
import { MINIAPP_ROUTES, RETAIL_ROUTES, stripLiffOAuthParams } from '@/lib/routes';
import {
  clearRetailReturnTo,
  consumeRetailReturnTo,
  peekRetailReturnTo,
  sanitizeRetailReturnTo,
  saveRetailReturnTo,
} from '@/lib/retailReturnTo';
import { createBffSessionFromLineIdToken, SessionApiError } from '@/services/sessionApi';
import { ApiErrorView, LoadingView, LoginPromptView } from '@/components/states/StateViews';

function getSafeMiniAppReturnPath(): string | null {
  try {
    const saved = sessionStorage.getItem(LIFF_RETURN_PATH_KEY);
    sessionStorage.removeItem(LIFF_RETURN_PATH_KEY);
    // Only allow internal relative MINI App paths (prevent open redirects and self-redirect loops)
    if (
      saved &&
      saved.startsWith('/') &&
      !saved.startsWith('//') &&
      saved !== '/' &&
      saved !== MINIAPP_ROUTES.ENTRY
    ) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

/**
 * LINE MINI App entry page (`/miniapp`).
 *
 * Dual-mode behavior:
 * 1. Native LINE MINI App (`isInClient`) or direct `/miniapp` visit without `returnTo`:
 *    Waits for `liff.init()` and routes to `/miniapp/member` (100% preserves existing MINI App flow).
 * 2. Retail Website Login Bridge (`/miniapp?returnTo=/products/...` on external browser):
 *    Exchanges LINE `idToken` via our Next.js BFF (`POST /api/auth/session`) to set the
 *    hardened HttpOnly `__Host-tj_session` cookie, then routes cleanly back to the Retail page.
 */
export default function MiniAppEntryPage() {
  const router = useRouter();
  const {
    loading,
    error,
    isInClient,
    isLoggedIn,
    idToken,
    user,
    login,
    relogin,
    setRegistrationToken,
  } = useLiff();

  const [retailReturnTo, setRetailReturnTo] = useState<string | null>(null);
  const [bridgeResolved, setBridgeResolved] = useState(false);
  const [sessionError, setSessionError] = useState('');
  const [requiresRelogin, setRequiresRelogin] = useState(false);

  // Capture validated `?returnTo=` (or previously stored retail return target) once on client
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = sanitizeRetailReturnTo(params.get('returnTo'));
    const target = fromQuery ? saveRetailReturnTo(fromQuery) : peekRetailReturnTo();
    queueMicrotask(() => {
      setRetailReturnTo(target);
      setBridgeResolved(true);
    });
  }, []);

  const userPictureUrl = user?.pictureUrl ?? null;

  const exchangeRetailSession = useCallback(async () => {
    if (!idToken || !retailReturnTo) return;

    setSessionError('');
    setRequiresRelogin(false);

    try {
      const result = await createBffSessionFromLineIdToken(idToken, userPictureUrl);

      if (result.isRegistered === false) {
        if (result.registrationToken) {
          setRegistrationToken(result.registrationToken);
        }
        // Keep `tj_retail_return_to` in sessionStorage so after registration we return to Retail!
        router.replace(MINIAPP_ROUTES.REGISTER_LINE);
        return;
      }

      if (result.authenticated) {
        const destination = consumeRetailReturnTo() ?? retailReturnTo ?? RETAIL_ROUTES.HOME;
        // Full page navigation leaves `(miniapp)` and unmounts LiffProvider cleanly
        window.location.replace(destination);
        return;
      }

      setSessionError('ไม่สามารถยืนยันสถานะสมาชิกได้ กรุณาลองใหม่อีกครั้ง');
    } catch (err) {
      if (err instanceof SessionApiError && err.status === 401) {
        setRequiresRelogin(true);
      }
      setSessionError(
        err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อระบบสมาชิก',
      );
    }
  }, [idToken, userPictureUrl, retailReturnTo, router, setRegistrationToken]);

  useEffect(() => {
    if (loading || !bridgeResolved) return;

    // Native LINE MINI App always stays inside MINI App experience
    if (isInClient || !retailReturnTo) {
      if (isInClient && retailReturnTo) {
        clearRetailReturnTo();
      }

      const savedReturnPath = getSafeMiniAppReturnPath();
      if (savedReturnPath) {
        router.replace(savedReturnPath);
        return;
      }

      // Preserve non-OAuth query parameters (e.g. ?hbd=1) when forwarding to /miniapp/member
      const cleanQuery = stripLiffOAuthParams(window.location.search);
      router.replace(
        cleanQuery ? `${MINIAPP_ROUTES.MEMBER}?${cleanQuery}` : MINIAPP_ROUTES.MEMBER,
      );
      return;
    }

    // External browser Retail Login Bridge mode (`retailReturnTo` is set)
    if (error || !isLoggedIn || !idToken) {
      return;
    }

    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        void exchangeRetailSession();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [
    loading,
    bridgeResolved,
    isInClient,
    retailReturnTo,
    error,
    isLoggedIn,
    idToken,
    router,
    exchangeRetailSession,
  ]);

  if (loading || !bridgeResolved) {
    return <LoadingView statusText="กำลังเชื่อมต่อระบบ LINE" />;
  }

  // Retail Login Bridge: if user hasn't finished LINE login yet on external browser
  if (!isInClient && retailReturnTo) {
    if (error) {
      return (
        <ApiErrorView
          message={error}
          onRetry={() => relogin(`${window.location.origin}${MINIAPP_ROUTES.ENTRY}`)}
        />
      );
    }

    if (!isLoggedIn || !idToken) {
      return (
        <LoginPromptView
          onLogin={() => login(`${window.location.origin}${MINIAPP_ROUTES.ENTRY}`)}
        />
      );
    }

    if (sessionError) {
      return (
        <ApiErrorView
          message={sessionError}
          onRetry={
            requiresRelogin
              ? () => relogin(`${window.location.origin}${MINIAPP_ROUTES.ENTRY}`)
              : () => void exchangeRetailSession()
          }
        />
      );
    }

    return <LoadingView statusText="กำลังเข้าสู่ระบบ TJ Member และพากลับหน้าเว็บไซต์..." />;
  }

  return <LoadingView statusText="กำลังเชื่อมต่อระบบ LINE" />;
}

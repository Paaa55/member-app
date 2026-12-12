'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LIFF_RETURN_PATH_KEY, useLiff } from '@/providers/LiffProvider';
import { MINIAPP_ROUTES, stripLiffOAuthParams } from '@/lib/routes';
import { LoadingView } from '@/components/states/StateViews';

function getSafeReturnPath(): string | null {
  try {
    const saved = sessionStorage.getItem(LIFF_RETURN_PATH_KEY);
    sessionStorage.removeItem(LIFF_RETURN_PATH_KEY);
    // Only allow internal relative paths (prevent open redirects and self-redirect loops)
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
 * Waits for LiffProvider to finish liff.init() so LINE OAuth callback parameters
 * (?code=...&state=...&liffClientId=...) are NOT stripped before @line/liff
 * exchanges the authorization code for an ID token.
 */
export default function MiniAppEntryPage() {
  const router = useRouter();
  const { loading } = useLiff();

  useEffect(() => {
    if (loading) return;

    const savedReturnPath = getSafeReturnPath();
    if (savedReturnPath) {
      router.replace(savedReturnPath);
      return;
    }

    // Preserve non-OAuth query parameters (e.g. ?hbd=1) when forwarding to /miniapp/member
    const cleanQuery = stripLiffOAuthParams(window.location.search);
    router.replace(
      cleanQuery ? `${MINIAPP_ROUTES.MEMBER}?${cleanQuery}` : MINIAPP_ROUTES.MEMBER,
    );
  }, [loading, router]);

  return <LoadingView statusText="กำลังเชื่อมต่อระบบ LINE" />;
}

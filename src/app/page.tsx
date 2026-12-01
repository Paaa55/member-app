'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLiff } from '@/providers/LiffProvider';
import { LoadingView } from '@/components/states/StateViews';

const RETURN_PATH_KEY = 'tj_liff_return_path';
const OAUTH_QUERY_KEYS = [
  'code',
  'state',
  'liffClientId',
  'liffRedirectUri',
  'liff.state',
  'error',
  'error_description',
  'liffOAuth2Error',
  'friendship_status_changed',
];

function getSafeReturnPath(): string | null {
  try {
    const saved = sessionStorage.getItem(RETURN_PATH_KEY);
    sessionStorage.removeItem(RETURN_PATH_KEY);
    // Only allow internal relative paths (prevent open redirects)
    if (saved && saved.startsWith('/') && !saved.startsWith('//') && saved !== '/') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

/**
 * Root entry page (`/`).
 * Waits for LiffProvider to finish liff.init() on `/` so LINE OAuth callback parameters
 * (?code=...&state=...&liffClientId=...) are NOT stripped by a server-side redirect
 * before @line/liff exchanges the authorization code for an ID token.
 */
export default function Home() {
  const router = useRouter();
  const { loading } = useLiff();

  useEffect(() => {
    if (loading) return;

    const savedReturnPath = getSafeReturnPath();
    if (savedReturnPath) {
      router.replace(savedReturnPath);
      return;
    }

    // Preserve non-OAuth query parameters (e.g. ?hbd=1) when forwarding to /liff-test
    const params = new URLSearchParams(window.location.search);
    for (const key of OAUTH_QUERY_KEYS) {
      params.delete(key);
    }
    const cleanQuery = params.toString();
    router.replace(cleanQuery ? `/liff-test?${cleanQuery}` : '/liff-test');
  }, [loading, router]);

  return <LoadingView statusText="กำลังเชื่อมต่อระบบ LINE" />;
}

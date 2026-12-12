'use client';

import { useEffect } from 'react';
import { MINIAPP_ROUTES } from '@/lib/routes';

/**
 * Lightweight, zero-LIFF transitional bridge on `/`.
 *
 * Does NOT import `@line/liff`, does NOT initialize LIFF, and does NOT trigger LINE Login
 * for normal browser visitors.
 *
 * While the production LINE Developers Console Endpoint URL still points to `/`,
 * this forwards LINE in-app WebView launches and LINE OAuth callback query strings
 * (`?code=...&state=...`, `?liff.state=...`, `?liffClientId=...`) to `/miniapp`
 * with all query parameters intact.
 */
export default function LegacyLiffBridge() {
  useEffect(() => {
    const { search, hash } = window.location;
    const params = new URLSearchParams(search);

    const hasLiffCallbackParams =
      (params.has('code') && params.has('state')) ||
      params.has('liffClientId') ||
      params.has('liffRedirectUri') ||
      params.has('liff.state') ||
      params.has('liffOAuth2Error');

    const isLineInAppBrowser = /\bLine\//i.test(navigator.userAgent);

    if (hasLiffCallbackParams || isLineInAppBrowser) {
      window.location.replace(`${MINIAPP_ROUTES.ENTRY}${search}${hash}`);
    }
  }, []);

  return null;
}

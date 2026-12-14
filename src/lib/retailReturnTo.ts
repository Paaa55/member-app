import { MINIAPP_ROUTES, stripLiffOAuthParams } from '@/lib/routes';

export const RETAIL_RETURN_TO_STORAGE_KEY = 'tj_retail_return_to';

const ALLOWED_RETAIL_PREFIXES = [
  '/products',
  '/promotions',
  '/news',
  '/branches',
  '/cart',
  '/checkout',
] as const;

/**
 * Strictly validates that a `returnTo` value is an internal public Retail route.
 * Prevents Open Redirect attacks (`//evil.com`, `https://...`, `/\evil`, `/miniapp`, `/api`).
 */
export function sanitizeRetailReturnTo(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;

  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) {
    return null;
  }

  // Reject control characters or embedded backslashes
  if (/[\u0000-\u001F\u007F\\]/.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed, 'https://tuenjai.local');
    if (parsed.origin !== 'https://tuenjai.local') {
      return null;
    }

    const pathname = parsed.pathname;
    const isAllowed =
      pathname === '/' ||
      ALLOWED_RETAIL_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      );

    if (!isAllowed) {
      return null;
    }

    const cleanQuery = stripLiffOAuthParams(parsed.search);
    return cleanQuery ? `${pathname}?${cleanQuery}` : pathname;
  } catch {
    return null;
  }
}

export function saveRetailReturnTo(raw: string | null | undefined): string | null {
  const safePath = sanitizeRetailReturnTo(raw);
  if (!safePath || typeof window === 'undefined') return safePath;
  try {
    sessionStorage.setItem(RETAIL_RETURN_TO_STORAGE_KEY, safePath);
  } catch {
    // Ignore storage write failures in strict privacy mode
  }
  return safePath;
}

export function peekRetailReturnTo(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return sanitizeRetailReturnTo(sessionStorage.getItem(RETAIL_RETURN_TO_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function consumeRetailReturnTo(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const safePath = sanitizeRetailReturnTo(
      sessionStorage.getItem(RETAIL_RETURN_TO_STORAGE_KEY),
    );
    sessionStorage.removeItem(RETAIL_RETURN_TO_STORAGE_KEY);
    return safePath;
  } catch {
    return null;
  }
}

export function clearRetailReturnTo(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(RETAIL_RETURN_TO_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Builds the `/miniapp?returnTo=...` URL used by Retail Login buttons.
 */
export function buildRetailLoginUrl(returnTo?: string | null): string {
  const safePath = sanitizeRetailReturnTo(returnTo);
  if (!safePath) {
    return `${MINIAPP_ROUTES.ENTRY}?returnTo=%2F`;
  }
  return `${MINIAPP_ROUTES.ENTRY}?returnTo=${encodeURIComponent(safePath)}`;
}

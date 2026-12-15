/**
 * Centralized route definitions for TJ Member unified platform.
 * Separates public Retail Website routes, LINE MINI App routes,
 * and legacy compatibility routes during the multi-phase migration.
 */

export const RETAIL_ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  CATEGORIES: '/products#categories',
  PROMOTIONS: '/promotions',
  FEATURED_PRODUCTS: '/products',
  BEST_SELLERS: '/products',
  NEWS: '/news',
  BRANCHES: '/branches',
  REGISTER: '/register',
  ABOUT: '/about',
  PRIVACY: '/privacy',
  TERMS: '/terms',
} as const;

export const MINIAPP_ROUTES = {
  ENTRY: '/miniapp',
  MEMBER: '/miniapp/member',
  WELCOME: '/miniapp/welcome',
  REGISTER_LINE: '/miniapp/register/line',
  REGISTER_PHONE: '/miniapp/register/phone',
} as const;

export const LEGACY_ROUTES = {
  LIFF_TEST: '/liff-test',
  WELCOME: '/welcome',
  REGISTER_LINE: '/register/line',
  REGISTER_PHONE: '/register/phone',
  PREVIEW_ONBOARDING: '/preview/onboarding',
} as const;

/**
 * Explicit whitelist of routes permitted to trigger automatic LINE login
 * on external browsers (withLoginOnExternalBrowser: true).
 *
 * Public Retail Website routes MUST NEVER be included here.
 */
export const MINIAPP_AUTO_LOGIN_ROUTES = [
  MINIAPP_ROUTES.ENTRY,
  MINIAPP_ROUTES.MEMBER,
  LEGACY_ROUTES.LIFF_TEST,
] as const;

/**
 * Query parameters attached by LINE LIFF / OAuth redirects that should
 * be stripped when constructing clean redirect URIs or forwarding internally.
 */
export const LIFF_OAUTH_QUERY_KEYS = [
  'code',
  'state',
  'liffClientId',
  'liffRedirectUri',
  'liff.state',
  'error',
  'error_description',
  'liffOAuth2Error',
  'friendship_status_changed',
] as const;

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

/**
 * Returns true only for explicitly whitelisted MINI App entry/dashboard routes.
 */
export function isMiniAppAutoLoginPath(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  return MINIAPP_AUTO_LOGIN_ROUTES.some((route) => normalized === route);
}

/**
 * Strips LINE OAuth / LIFF handshake parameters from a query string
 * while preserving application query parameters (e.g. `?hbd=1`).
 */
export function stripLiffOAuthParams(search: string): string {
  const params = new URLSearchParams(search);
  for (const key of LIFF_OAUTH_QUERY_KEYS) {
    params.delete(key);
  }
  return params.toString();
}

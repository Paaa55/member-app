import type { NextRequest, NextResponse } from 'next/server';

export const PROD_SESSION_COOKIE_NAME = '__Host-tj_session';
export const DEV_SESSION_COOKIE_NAME = 'tj_session';
export const PROD_AVATAR_COOKIE_NAME = '__Host-tj_avatar';
export const DEV_AVATAR_COOKIE_NAME = 'tj_avatar';
export const PROD_REG_COOKIE_NAME = '__Host-tj_reg';
export const DEV_REG_COOKIE_NAME = 'tj_reg';

const REG_COOKIE_MAX_AGE_SECONDS = 60 * 10; // 10 minutes for pending LINE onboarding

const ALLOWED_LINE_AVATAR_HOSTS = new Set([
  'profile.line-scdn.net',
  'sprofile.line-scdn.net',
  'obs.line-scdn.net',
]);

const DEFAULT_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days fallback when JWT lacks exp
const MIN_MAX_AGE_SECONDS = 60;
const MAX_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // Cap cookie lifetime at 30 days

/**
 * Determines whether the incoming request arrived over HTTPS.
 * Browsers enforce that `__Host-` prefixed cookies require `Secure: true` (HTTPS),
 * so plain HTTP `localhost` dev uses `tj_session` while HTTPS/production uses `__Host-tj_session`.
 */
export function isSecureRequest(request: NextRequest): boolean {
  const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  if (forwardedProto === 'https') return true;
  if (forwardedProto === 'http') return false;
  return request.nextUrl.protocol === 'https:';
}

export function getSessionCookieName(request: NextRequest): string {
  return isSecureRequest(request) ? PROD_SESSION_COOKIE_NAME : DEV_SESSION_COOKIE_NAME;
}

export function getAvatarCookieName(request: NextRequest): string {
  return isSecureRequest(request) ? PROD_AVATAR_COOKIE_NAME : DEV_AVATAR_COOKIE_NAME;
}

export function getRegCookieName(request: NextRequest): string {
  return isSecureRequest(request) ? PROD_REG_COOKIE_NAME : DEV_REG_COOKIE_NAME;
}

export function readRegistrationTokenFromRequest(request: NextRequest): string | null {
  const hostReg = request.cookies.get(PROD_REG_COOKIE_NAME)?.value?.trim();
  if (hostReg) return hostReg;

  if (!isSecureRequest(request)) {
    const devReg = request.cookies.get(DEV_REG_COOKIE_NAME)?.value?.trim();
    if (devReg) return devReg;
  }

  return null;
}

export function setRegistrationCookie(
  response: NextResponse,
  request: NextRequest,
  registrationToken: string,
): void {
  const secure = isSecureRequest(request);
  const name = getRegCookieName(request);

  response.cookies.set({
    name,
    value: registrationToken,
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: REG_COOKIE_MAX_AGE_SECONDS,
    priority: 'high',
  });
}

export function clearRegistrationCookies(
  response: NextResponse,
  request: NextRequest,
): void {
  const secure = isSecureRequest(request);

  if (secure) {
    response.cookies.set({
      name: PROD_REG_COOKIE_NAME,
      value: '',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
  }

  response.cookies.set({
    name: DEV_REG_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

/**
 * Strictly validates that a profile picture URL belongs to an official LINE CDN host
 * over HTTPS (matching CSP `img-src` allowlist).
 */
export function sanitizeLinePictureUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (!ALLOWED_LINE_AVATAR_HOSTS.has(parsed.hostname.toLowerCase())) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Extracts the `picture` claim from a LINE ID Token payload.
 * Must ONLY be trusted after the NestJS backend has cryptographically verified the ID Token.
 */
export function extractLinePictureFromIdToken(idToken: string): string | null {
  try {
    const parts = idToken.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const payload = JSON.parse(Buffer.from(padded, 'base64').toString('utf8')) as {
      picture?: unknown;
    };
    return sanitizeLinePictureUrl(payload.picture);
  } catch {
    return null;
  }
}

export function readAvatarUrlFromRequest(request: NextRequest): string | null {
  const hostAvatar = request.cookies.get(PROD_AVATAR_COOKIE_NAME)?.value;
  const sanitizedHost = sanitizeLinePictureUrl(hostAvatar);
  if (sanitizedHost) return sanitizedHost;

  if (!isSecureRequest(request)) {
    const devAvatar = request.cookies.get(DEV_AVATAR_COOKIE_NAME)?.value;
    return sanitizeLinePictureUrl(devAvatar);
  }

  return null;
}

export function setAvatarCookie(
  response: NextResponse,
  request: NextRequest,
  pictureUrl: string,
  maxAge: number,
): void {
  const safeUrl = sanitizeLinePictureUrl(pictureUrl);
  if (!safeUrl) return;

  const secure = isSecureRequest(request);
  const name = getAvatarCookieName(request);

  response.cookies.set({
    name,
    value: safeUrl,
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge,
    priority: 'medium',
  });
}

/**
 * Reads the session token from incoming cookies, preferring `__Host-tj_session`.
 */
export function readSessionTokenFromRequest(request: NextRequest): string | null {
  const hostCookie = request.cookies.get(PROD_SESSION_COOKIE_NAME)?.value?.trim();
  if (hostCookie) return hostCookie;

  if (!isSecureRequest(request)) {
    const devCookie = request.cookies.get(DEV_SESSION_COOKIE_NAME)?.value?.trim();
    if (devCookie) return devCookie;
  }

  return null;
}

/**
 * Computes a sensible cookie maxAge from a JWT's `exp` claim (for cookie expiry only;
 * cryptographic verification is always performed by the NestJS backend).
 */
export function deriveCookieMaxAge(jwtToken: string): number {
  try {
    const parts = jwtToken.split('.');
    if (parts.length === 3) {
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
      const payload = JSON.parse(Buffer.from(padded, 'base64').toString('utf8')) as {
        exp?: unknown;
      };
      if (typeof payload.exp === 'number' && Number.isFinite(payload.exp)) {
        const remaining = Math.floor(payload.exp - Date.now() / 1000);
        if (remaining >= MIN_MAX_AGE_SECONDS) {
          return Math.min(remaining, MAX_MAX_AGE_SECONDS);
        }
        return MIN_MAX_AGE_SECONDS;
      }
    }
  } catch {
    // Non-JWT or malformed payload — fall back to safe default TTL
  }
  return DEFAULT_MAX_AGE_SECONDS;
}

/**
 * Writes the hardened HttpOnly session cookie onto a NextResponse.
 * Notice: `domain` is intentionally omitted so `__Host-` prefix rules are strictly satisfied.
 */
export function setSessionCookie(
  response: NextResponse,
  request: NextRequest,
  accessToken: string,
): void {
  const secure = isSecureRequest(request);
  const name = getSessionCookieName(request);
  const maxAge = deriveCookieMaxAge(accessToken);

  response.cookies.set({
    name,
    value: accessToken,
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge,
    priority: 'high',
  });
}

/**
 * Clears both production (`__Host-tj_session`) and local dev (`tj_session`) cookies.
 */
export function clearSessionCookies(
  response: NextResponse,
  request: NextRequest,
): void {
  const secure = isSecureRequest(request);

  if (secure) {
    response.cookies.set({
      name: PROD_SESSION_COOKIE_NAME,
      value: '',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
    response.cookies.set({
      name: PROD_AVATAR_COOKIE_NAME,
      value: '',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
  }

  response.cookies.set({
    name: DEV_SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  response.cookies.set({
    name: DEV_AVATAR_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  clearRegistrationCookies(response, request);
}

/**
 * Enforces Same-Origin checks on mutating BFF requests (CSRF defense-in-depth
 * alongside `SameSite=Lax`).
 */
export function isSameOriginRequest(request: NextRequest): boolean {
  const expectedHost = (
    request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
    request.headers.get('host') ||
    request.nextUrl.host
  ).toLowerCase();

  const originHeader = request.headers.get('origin');
  if (originHeader) {
    try {
      const originUrl = new URL(originHeader);
      return originUrl.host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  const refererHeader = request.headers.get('referer');
  if (refererHeader) {
    try {
      const refererUrl = new URL(refererHeader);
      return refererUrl.host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  // Reject state-changing requests with neither Origin nor Referer in production;
  // allow curl/local testing only if Sec-Fetch-Site explicitly says same-origin or none.
  const secFetchSite = request.headers.get('sec-fetch-site');
  if (secFetchSite === 'same-origin') {
    return true;
  }

  return false;
}

export function getBackendApiBaseUrl(): string | null {
  const raw =
    process.env.API_BASE_URL?.trim() || process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/$/, '');
}

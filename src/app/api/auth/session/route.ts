import { NextRequest, NextResponse } from 'next/server';
import {
  clearRegistrationCookies,
  clearSessionCookies,
  deriveCookieMaxAge,
  extractLinePictureFromIdToken,
  getBackendApiBaseUrl,
  isSameOriginRequest,
  readAvatarUrlFromRequest,
  readSessionTokenFromRequest,
  sanitizeLinePictureUrl,
  setAvatarCookie,
  setRegistrationCookie,
  setSessionCookie,
} from '@/lib/authSessionCookie';
import type { LineLoginResponse, Member } from '@/types/member';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
} as const;

function jsonNoStore(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: NO_STORE_HEADERS,
  });
}

function extractMessage(data: unknown, fallback: string): string {
  if (data && typeof data === 'object' && 'message' in data) {
    const msg = (data as { message?: unknown }).message;
    if (typeof msg === 'string' && msg.trim()) return msg;
    if (Array.isArray(msg) && msg.length > 0) return msg.map(String).join(', ');
  }
  return fallback;
}

async function fetchMemberFromBackend(
  apiBaseUrl: string,
  accessToken: string,
): Promise<{ status: number; member: Member | null; errorMessage?: string }> {
  const res = await fetch(`${apiBaseUrl}/api/auth/me`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    cache: 'no-store',
  });

  const data = (await res.json().catch(() => null)) as unknown;

  if (!res.ok) {
    return {
      status: res.status,
      member: null,
      errorMessage: extractMessage(data, `Failed to verify session (HTTP ${res.status})`),
    };
  }

  return {
    status: 200,
    member: data as Member,
  };
}

/**
 * GET /api/auth/session
 * Reads the HttpOnly `__Host-tj_session` cookie (never exposed to client JS),
 * verifies it against NestJS `GET /api/auth/me`, and returns the safe Member profile.
 */
export async function GET(request: NextRequest) {
  const token = readSessionTokenFromRequest(request);
  if (!token) {
    return jsonNoStore({ authenticated: false, member: null, pictureUrl: null }, 200);
  }

  const apiBaseUrl = getBackendApiBaseUrl();
  if (!apiBaseUrl) {
    return jsonNoStore(
      { authenticated: false, member: null, pictureUrl: null, error: 'Backend API not configured' },
      503,
    );
  }

  try {
    const result = await fetchMemberFromBackend(apiBaseUrl, token);

    if (result.status === 200 && result.member) {
      const backendPicture = sanitizeLinePictureUrl(
        (result.member as Member & { pictureUrl?: unknown; linePictureUrl?: unknown }).pictureUrl ??
          (result.member as Member & { linePictureUrl?: unknown }).linePictureUrl,
      );
      const pictureUrl = backendPicture ?? readAvatarUrlFromRequest(request);

      return jsonNoStore({
        authenticated: true,
        member: result.member,
        pictureUrl,
      });
    }

    // Token expired or revoked by backend — clear stale HttpOnly cookie cleanly
    if (result.status === 401 || result.status === 403) {
      const response = jsonNoStore(
        { authenticated: false, member: null, pictureUrl: null },
        200,
      );
      clearSessionCookies(response, request);
      return response;
    }

    // Transient backend failure — do not wipe a potentially valid cookie
    return jsonNoStore(
      { authenticated: false, member: null, pictureUrl: null, degraded: true },
      200,
    );
  } catch {
    return jsonNoStore(
      { authenticated: false, member: null, pictureUrl: null, degraded: true },
      200,
    );
  }
}

interface CreateSessionPayload {
  idToken?: unknown;
  accessToken?: unknown;
  pictureUrl?: unknown;
}

/**
 * POST /api/auth/session
 * Exchanges a LINE `idToken` (via NestJS `POST /api/auth/line`) OR verifies a freshly
 * issued registration `accessToken` (via NestJS `GET /api/auth/me`) and sets the
 * hardened HttpOnly `__Host-tj_session` cookie. Never stores anything in localStorage.
 */
export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: 'Forbidden cross-origin request' }, 403);
  }

  const apiBaseUrl = getBackendApiBaseUrl();
  if (!apiBaseUrl) {
    return jsonNoStore({ message: 'Backend API is not configured' }, 503);
  }

  let payload: CreateSessionPayload;
  try {
    payload = (await request.json()) as CreateSessionPayload;
  } catch {
    return jsonNoStore({ message: 'Invalid JSON request body' }, 400);
  }

  const idToken =
    typeof payload.idToken === 'string' && payload.idToken.trim().length > 0
      ? payload.idToken.trim()
      : null;

  const accessToken =
    typeof payload.accessToken === 'string' && payload.accessToken.trim().length > 0
      ? payload.accessToken.trim()
      : null;

  const clientPictureUrl = sanitizeLinePictureUrl(payload.pictureUrl);

  if (!idToken && !accessToken) {
    return jsonNoStore({ message: 'Either idToken or accessToken is required' }, 400);
  }

  try {
    // Mode 1: Exchange LINE ID Token with NestJS backend
    if (idToken) {
      const lineRes = await fetch(`${apiBaseUrl}/api/auth/line`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
        cache: 'no-store',
      });

      const lineData = (await lineRes.json().catch(() => null)) as LineLoginResponse | null;

      if (!lineRes.ok) {
        return jsonNoStore(
          { message: extractMessage(lineData, 'LINE authentication failed') },
          lineRes.status,
        );
      }

      if (!lineData?.isRegistered) {
        const pictureUrl = extractLinePictureFromIdToken(idToken) ?? clientPictureUrl;
        const response = jsonNoStore({
          authenticated: false,
          isRegistered: false,
          hasPendingLineRegistration: Boolean(lineData?.registrationToken),
          pictureUrl,
        });
        if (lineData?.registrationToken) {
          setRegistrationCookie(response, request, lineData.registrationToken);
        }
        if (pictureUrl) {
          setAvatarCookie(response, request, pictureUrl, 60 * 10);
        }
        return response;
      }

      if (!lineData.accessToken) {
        return jsonNoStore({ message: 'Access token missing from backend response' }, 502);
      }

      const profileResult = await fetchMemberFromBackend(apiBaseUrl, lineData.accessToken);
      const member = profileResult.status === 200 ? profileResult.member : lineData.member ?? null;
      const pictureUrl = extractLinePictureFromIdToken(idToken) ?? clientPictureUrl;

      const response = jsonNoStore({
        authenticated: true,
        isRegistered: true,
        member,
        pictureUrl,
      });
      clearRegistrationCookies(response, request);
      setSessionCookie(response, request, lineData.accessToken);
      if (pictureUrl) {
        setAvatarCookie(response, request, pictureUrl, deriveCookieMaxAge(lineData.accessToken));
      }
      return response;
    }

    // Mode 2: Verify an existing/newly-registered backend accessToken before setting cookie
    if (accessToken) {
      const profileResult = await fetchMemberFromBackend(apiBaseUrl, accessToken);
      if (profileResult.status !== 200 || !profileResult.member) {
        return jsonNoStore(
          { message: profileResult.errorMessage || 'Invalid or expired access token' },
          profileResult.status === 401 || profileResult.status === 403 ? 401 : 502,
        );
      }

      const response = jsonNoStore({
        authenticated: true,
        isRegistered: true,
        member: profileResult.member,
        pictureUrl: clientPictureUrl,
      });
      setSessionCookie(response, request, accessToken);
      if (clientPictureUrl) {
        setAvatarCookie(response, request, clientPictureUrl, deriveCookieMaxAge(accessToken));
      }
      return response;
    }
  } catch {
    return jsonNoStore({ message: 'Unable to reach authentication server' }, 502);
  }

  return jsonNoStore({ message: 'Unsupported session request' }, 400);
}

/**
 * DELETE /api/auth/session
 * Clears the HttpOnly session cookie (same-origin CSRF protected).
 */
export async function DELETE(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: 'Forbidden cross-origin request' }, 403);
  }

  const response = jsonNoStore({ authenticated: false, member: null, pictureUrl: null }, 200);
  clearSessionCookies(response, request);
  return response;
}

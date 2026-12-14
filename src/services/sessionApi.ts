import type { Member } from '@/types/member';

export interface BffSessionGetResponse {
  authenticated: boolean;
  member: Member | null;
  pictureUrl?: string | null;
  degraded?: boolean;
  error?: string;
}

export interface BffSessionPostResponse {
  authenticated: boolean;
  isRegistered?: boolean;
  registrationToken?: string | null;
  member?: Member | null;
  pictureUrl?: string | null;
  message?: string;
}

export class SessionApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'SessionApiError';
    this.status = status;
  }
}

/**
 * Fetches current member session using the HttpOnly `__Host-tj_session` cookie.
 * Safe to call from public Retail pages (zero `@line/liff` dependency).
 */
export async function getBffSession(signal?: AbortSignal): Promise<BffSessionGetResponse> {
  const res = await fetch('/api/auth/session', {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
    signal,
  });

  const data = (await res.json().catch(() => null)) as BffSessionGetResponse | null;
  if (!res.ok || !data) {
    return { authenticated: false, member: null, degraded: true };
  }

  return data;
}

/**
 * Exchanges a LINE ID Token via our Next.js BFF Route Handler,
 * which verifies it against NestJS and sets the HttpOnly `__Host-tj_session` cookie.
 */
export async function createBffSessionFromLineIdToken(
  idToken: string,
  pictureUrl?: string | null,
  signal?: AbortSignal,
): Promise<BffSessionPostResponse> {
  const res = await fetch('/api/auth/session', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      idToken,
      ...(pictureUrl ? { pictureUrl } : {}),
    }),
    signal,
  });

  const data = (await res.json().catch(() => null)) as BffSessionPostResponse | null;
  if (!res.ok) {
    throw new SessionApiError(
      data?.message || `ไม่สามารถสร้างเซสชันสมาชิกได้ (HTTP ${res.status})`,
      res.status,
    );
  }

  return data ?? { authenticated: false };
}

/**
 * Syncs an already-issued NestJS accessToken into the HttpOnly `__Host-tj_session` cookie
 * (verified server-side against `GET /api/auth/me` before setting the cookie).
 */
export async function syncBffSessionFromAccessToken(
  accessToken: string,
  pictureUrl?: string | null,
  signal?: AbortSignal,
): Promise<BffSessionPostResponse> {
  const res = await fetch('/api/auth/session', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      accessToken,
      ...(pictureUrl ? { pictureUrl } : {}),
    }),
    signal,
  });

  const data = (await res.json().catch(() => null)) as BffSessionPostResponse | null;
  if (!res.ok) {
    throw new SessionApiError(
      data?.message || `ไม่สามารถซิงก์เซสชันสมาชิกได้ (HTTP ${res.status})`,
      res.status,
    );
  }

  return data ?? { authenticated: false };
}

/**
 * Clears the HttpOnly `__Host-tj_session` cookie via same-origin DELETE.
 */
export async function clearBffSession(): Promise<void> {
  await fetch('/api/auth/session', {
    method: 'DELETE',
    credentials: 'same-origin',
  }).catch(() => {
    // Ignore transient errors during logout cleanup
  });
}

export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  accessToken?: string | null;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  cache?: RequestCache;
}

/**
 * Returns the configured NestJS API base URL without a trailing slash,
 * or null if not configured.
 */
export function getApiBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/$/, '');
}

/**
 * Returns the configured API base URL or throws a consistent ApiError.
 */
export function requireApiBaseUrl(): string {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiError('Missing NEXT_PUBLIC_API_BASE_URL', 0);
  }
  return baseUrl;
}

function extractErrorMessage(data: unknown, fallback: string): string {
  if (data && typeof data === 'object' && 'message' in data) {
    const rawMessage = (data as { message?: unknown }).message;
    if (typeof rawMessage === 'string' && rawMessage.trim().length > 0) {
      return rawMessage;
    }
    if (Array.isArray(rawMessage) && rawMessage.length > 0) {
      return rawMessage.map(String).join(', ');
    }
  }
  return fallback;
}

/**
 * Shared HTTP client for communicating with the existing NestJS backend.
 * Supports optional Bearer token authentication and consistent ApiError handling.
 */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const baseUrl = requireApiBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const {
    method = 'GET',
    body,
    accessToken,
    headers: customHeaders,
    signal,
    cache,
  } = options;

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...customHeaders,
  };

  if (body !== undefined && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
    cache,
  });

  const data = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    const message = extractErrorMessage(data, `Request failed with HTTP ${response.status}`);
    throw new ApiError(message, response.status, data);
  }

  return data as T;
}

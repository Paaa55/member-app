import { LineLoginResponse, Member } from '@/types/member';
import { apiRequest } from './apiClient';

export interface RequestOtpPayload {
  phone: string;
  purpose?: 'PHONE_REGISTRATION';
}

export interface RequestOtpResponse {
  challengeId: string;
  message?: string;
}

export interface VerifyOtpPayload {
  phone: string;
  challengeId: string;
  code: string;
}

export interface LineRegisterPayload {
  registrationToken: string;
  phone: string;
  challengeId: string;
  name: string;
  birthDate?: string;
  homeBranchCode?: string;
}

export interface PhoneRegisterPayload {
  phone: string;
  challengeId: string;
  name: string;
  birthDate?: string;
  homeBranchCode?: string;
}

export interface RegisterMemberResponse {
  accessToken?: string;
  member?: Member;
  message?: string;
}

/**
 * Authenticates a user with a LINE ID Token (`POST /api/auth/line`).
 * Backend verifies the ID Token directly with LINE — never send raw LINE User ID.
 */
export function authenticateWithLine(
  idToken: string,
  signal?: AbortSignal,
): Promise<LineLoginResponse> {
  return apiRequest<LineLoginResponse>('/api/auth/line', {
    method: 'POST',
    body: { idToken },
    signal,
  });
}

/**
 * Fetches the currently authenticated member profile (`GET /api/auth/me`).
 */
export function fetchCurrentMember(
  accessToken: string,
  signal?: AbortSignal,
): Promise<Member> {
  return apiRequest<Member>('/api/auth/me', {
    method: 'GET',
    accessToken,
    signal,
  });
}

/**
 * Updates the authenticated member's display name (`PATCH /api/auth/me`).
 */
export function updateCurrentMemberName(
  accessToken: string,
  name: string,
  signal?: AbortSignal,
): Promise<Partial<Member>> {
  return apiRequest<Partial<Member>>('/api/auth/me', {
    method: 'PATCH',
    accessToken,
    body: { name },
    signal,
  });
}

/**
 * Requests an SMS OTP challenge (`POST /api/auth/request-otp`).
 */
export function requestOtp(
  payload: RequestOtpPayload,
  signal?: AbortSignal,
): Promise<RequestOtpResponse> {
  return apiRequest<RequestOtpResponse>('/api/auth/request-otp', {
    method: 'POST',
    body: {
      phone: payload.phone,
      purpose: payload.purpose ?? 'PHONE_REGISTRATION',
    },
    signal,
  });
}

/**
 * Verifies a 6-digit SMS OTP code (`POST /api/auth/verify-otp`).
 */
export function verifyOtp(
  payload: VerifyOtpPayload,
  signal?: AbortSignal,
): Promise<unknown> {
  return apiRequest<unknown>('/api/auth/verify-otp', {
    method: 'POST',
    body: payload,
    signal,
  });
}

/**
 * Completes member registration linked to LINE (`POST /api/auth/register/line`).
 */
export function registerWithLine(
  payload: LineRegisterPayload,
  signal?: AbortSignal,
): Promise<RegisterMemberResponse> {
  return apiRequest<RegisterMemberResponse>('/api/auth/register/line', {
    method: 'POST',
    body: payload,
    signal,
  });
}

/**
 * Completes phone-only member registration (`POST /api/auth/register/phone`).
 */
export function registerWithPhone(
  payload: PhoneRegisterPayload,
  signal?: AbortSignal,
): Promise<RegisterMemberResponse> {
  return apiRequest<RegisterMemberResponse>('/api/auth/register/phone', {
    method: 'POST',
    body: payload,
    signal,
  });
}

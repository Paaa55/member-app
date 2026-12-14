import { NextRequest, NextResponse } from 'next/server';
import {
  clearRegistrationCookies,
  deriveCookieMaxAge,
  getBackendApiBaseUrl,
  isSameOriginRequest,
  readAvatarUrlFromRequest,
  readRegistrationTokenFromRequest,
  setAvatarCookie,
  setSessionCookie,
} from '@/lib/authSessionCookie';
import type { Member } from '@/types/member';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
} as const;

function jsonNoStore(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

function extractMessage(data: unknown, fallback: string): string {
  if (data && typeof data === 'object' && 'message' in data) {
    const msg = (data as { message?: unknown }).message;
    if (typeof msg === 'string' && msg.trim()) return msg;
    if (Array.isArray(msg) && msg.length > 0) return msg.map(String).join(', ');
  }
  return fallback;
}

interface RetailRegisterBody {
  mode?: unknown;
  phone?: unknown;
  challengeId?: unknown;
  code?: unknown;
  name?: unknown;
  birthDate?: unknown;
  homeBranchCode?: unknown;
}

/**
 * POST /api/auth/register
 * Verifies the 6-digit SMS OTP and completes either LINE-linked registration
 * (using the HttpOnly `__Host-tj_reg` cookie) or Phone-only registration,
 * then immediately establishes the HttpOnly `__Host-tj_session` cookie.
 */
export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: 'Forbidden cross-origin request' }, 403);
  }

  const apiBaseUrl = getBackendApiBaseUrl();
  if (!apiBaseUrl) {
    return jsonNoStore({ message: 'Backend API is not configured' }, 503);
  }

  let body: RetailRegisterBody;
  try {
    body = (await request.json()) as RetailRegisterBody;
  } catch {
    return jsonNoStore({ message: 'Invalid JSON request body' }, 400);
  }

  const mode = body.mode === 'line' ? 'line' : 'phone';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const challengeId = typeof body.challengeId === 'string' ? body.challengeId.trim() : '';
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const birthDate =
    typeof body.birthDate === 'string' && body.birthDate.trim().length > 0
      ? body.birthDate.trim()
      : undefined;
  const homeBranchCode =
    typeof body.homeBranchCode === 'string' && body.homeBranchCode.trim().length > 0
      ? body.homeBranchCode.trim()
      : undefined;

  if (!phone || !challengeId || !code || !name) {
    return jsonNoStore({ message: 'กรุณากรอกข้อมูลให้ครบถ้วน' }, 400);
  }

  const registrationToken = mode === 'line' ? readRegistrationTokenFromRequest(request) : null;
  if (mode === 'line' && !registrationToken) {
    return jsonNoStore(
      {
        message: 'เซสชันการเชื่อมต่อ LINE หมดอายุแล้ว กรุณากดเชื่อมต่อ LINE ใหม่อีกครั้ง',
        requiresLineRestart: true,
      },
      401,
    );
  }

  try {
    // 1. Verify OTP with NestJS
    const verifyRes = await fetch(`${apiBaseUrl}/api/auth/verify-otp`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone, challengeId, code }),
      cache: 'no-store',
    });

    const verifyData = (await verifyRes.json().catch(() => null)) as unknown;
    if (!verifyRes.ok) {
      return jsonNoStore(
        { message: extractMessage(verifyData, 'รหัส OTP ไม่ถูกต้องหรือหมดอายุ') },
        verifyRes.status,
      );
    }

    // 2. Register member with NestJS (LINE-linked or Phone-only)
    const registerEndpoint =
      mode === 'line' ? '/api/auth/register/line' : '/api/auth/register/phone';

    const registerPayload =
      mode === 'line'
        ? {
            registrationToken,
            phone,
            challengeId,
            name,
            birthDate,
            homeBranchCode,
          }
        : {
            phone,
            challengeId,
            name,
            birthDate,
            homeBranchCode,
          };

    const registerRes = await fetch(`${apiBaseUrl}${registerEndpoint}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(registerPayload),
      cache: 'no-store',
    });

    const registerData = (await registerRes.json().catch(() => null)) as {
      accessToken?: string;
      member?: Member;
      message?: string;
    } | null;

    if (!registerRes.ok) {
      if (registerRes.status === 409) {
        const rawMsg = extractMessage(registerData, '');
        if (rawMsg.includes('LINE account already registered')) {
          return jsonNoStore(
            {
              message: 'บัญชี LINE นี้ลงทะเบียนเป็นสมาชิกแล้ว กรุณาเข้าสู่ระบบด้วย LINE',
              alreadyRegistered: true,
            },
            409,
          );
        }
        return jsonNoStore(
          { message: 'เบอร์โทรศัพท์นี้ถูกใช้งานหรือลงทะเบียนเป็นสมาชิกแล้ว' },
          409,
        );
      }

      return jsonNoStore(
        { message: extractMessage(registerData, 'การสมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง') },
        registerRes.status,
      );
    }

    const accessToken = registerData?.accessToken;
    if (!accessToken) {
      return jsonNoStore({ message: 'ไม่พบโทเคนสมาชิกจากการลงทะเบียน' }, 502);
    }

    // 3. Fetch verified Member profile from NestJS
    let member: Member | null = registerData?.member ?? null;
    try {
      const meRes = await fetch(`${apiBaseUrl}/api/auth/me`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        cache: 'no-store',
      });
      if (meRes.ok) {
        member = (await meRes.json()) as Member;
      }
    } catch {
      // Keep member returned from registration payload
    }

    const existingAvatar = readAvatarUrlFromRequest(request);
    const response = jsonNoStore({
      authenticated: true,
      member,
      pictureUrl: existingAvatar,
    });

    clearRegistrationCookies(response, request);
    setSessionCookie(response, request, accessToken);
    if (existingAvatar) {
      setAvatarCookie(response, request, existingAvatar, deriveCookieMaxAge(accessToken));
    }

    return response;
  } catch {
    return jsonNoStore({ message: 'ไม่สามารถเชื่อมต่อระบบลงทะเบียนสมาชิกได้' }, 502);
  }
}

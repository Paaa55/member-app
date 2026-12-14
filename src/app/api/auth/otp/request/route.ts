import { NextRequest, NextResponse } from 'next/server';
import { getBackendApiBaseUrl, isSameOriginRequest } from '@/lib/authSessionCookie';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
} as const;

function jsonNoStore(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

interface OtpRequestBody {
  phone?: unknown;
}

/**
 * POST /api/auth/otp/request
 * Same-origin BFF proxy to NestJS `POST /api/auth/request-otp`.
 */
export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: 'Forbidden cross-origin request' }, 403);
  }

  const apiBaseUrl = getBackendApiBaseUrl();
  if (!apiBaseUrl) {
    return jsonNoStore({ message: 'Backend API is not configured' }, 503);
  }

  let body: OtpRequestBody;
  try {
    body = (await request.json()) as OtpRequestBody;
  } catch {
    return jsonNoStore({ message: 'Invalid JSON request body' }, 400);
  }

  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  if (!phone) {
    return jsonNoStore({ message: 'กรุณาระบุเบอร์โทรศัพท์' }, 400);
  }

  try {
    const res = await fetch(`${apiBaseUrl}/api/auth/request-otp`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phone,
        purpose: 'PHONE_REGISTRATION',
      }),
      cache: 'no-store',
    });

    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!res.ok) {
      const msg =
        res.status === 429
          ? 'กรุณารอสักครู่ก่อนขอรหัส OTP ใหม่อีกครั้ง'
          : typeof data?.message === 'string'
            ? data.message
            : 'ไม่สามารถส่งรหัส OTP ได้ กรุณาลองใหม่อีกครั้ง';
      return jsonNoStore({ message: msg }, res.status);
    }

    return jsonNoStore(
      {
        challengeId: data?.challengeId,
        message: data?.message,
      },
      200,
    );
  } catch {
    return jsonNoStore({ message: 'ไม่สามารถเชื่อมต่อระบบส่ง OTP ได้' }, 502);
  }
}

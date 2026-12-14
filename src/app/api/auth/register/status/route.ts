import { NextRequest, NextResponse } from 'next/server';
import {
  readAvatarUrlFromRequest,
  readRegistrationTokenFromRequest,
} from '@/lib/authSessionCookie';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
} as const;

/**
 * GET /api/auth/register/status
 * Reports whether the browser holds a valid HttpOnly pending LINE registration cookie
 * without ever exposing the raw registrationToken to client JS.
 */
export async function GET(request: NextRequest) {
  const regToken = readRegistrationTokenFromRequest(request);
  const pictureUrl = regToken ? readAvatarUrlFromRequest(request) : null;

  return NextResponse.json(
    {
      hasLinePending: Boolean(regToken),
      pictureUrl,
    },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}

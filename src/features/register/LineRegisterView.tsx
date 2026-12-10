/* eslint-disable @next/next/no-img-element */
'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLiff } from '@/providers/LiffProvider';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import { normalizePhoneNumber, formatDisplayPhone } from '@/lib/formatters';
import {
  IconArrowLeft,
  IconCheck,
  IconAlertTriangle,
  IconRefresh,
  IconUser,
  IconPhone,
  IconCalendar,
  IconBuilding,
  IconLock,
} from '@/components/ui/Icons';
import { Member } from '@/types/member';

export type LineRegisterStep = 'form' | 'otp' | 'success';

interface LineRegisterViewProps {
  previewStep?: LineRegisterStep;
}

export default function LineRegisterView({ previewStep }: LineRegisterViewProps = {}) {
  const isPreview = Boolean(previewStep);
  const router = useRouter();
  const {
    loading: liffLoading,
    isLoggedIn,
    user: liffUser,
    idToken,
    login,
    registrationToken,
    setRegistrationToken,
    setAccessToken,
  } = useLiff();

  const user =
    liffUser ||
    (isPreview
      ? {
          userId: 'preview-user',
          displayName: 'สมชาย ใจดี (ตัวอย่าง)',
          pictureUrl: undefined,
        }
      : null);

  const [step, setStep] = useState<LineRegisterStep>(previewStep ?? 'form');
  const [name, setName] = useState(() => user?.displayName || (isPreview ? 'สมชาย ใจดี' : ''));
  const [phone, setPhone] = useState(isPreview ? '0812345678' : '');
  const [birthDate, setBirthDate] = useState(isPreview ? '1995-05-15' : '');
  const [branchCode, setBranchCode] = useState(isPreview ? 'HQ' : '');

  const [challengeId, setChallengeId] = useState('');
  const [otp, setOtp] = useState(isPreview && previewStep === 'otp' ? '123456' : '');
  const [cooldown, setCooldown] = useState(isPreview && previewStep === 'otp' ? 45 : 0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [registeredMember, setRegisteredMember] = useState<Member | null>(
    isPreview
      ? {
          id: 'preview-member',
          memberCode: 'TJ-2026-0099',
          name: user?.displayName || 'สมชาย ใจดี',
          lineUserId: 'preview-line',
          phone: '+66812345678',
          birthDate: '1995-05-15',
          homeBranchCode: 'HQ',
          currentPoints: 0,
          status: 'ACTIVE',
          createdAt: '2026-01-01T00:00:00.000Z',
        }
      : null,
  );
  const [tokenLoading, setTokenLoading] = useState(false);

  // Pre-fill name from LINE profile
  useEffect(() => {
    let active = true;
    if (user?.displayName) {
      queueMicrotask(() => {
        if (active) {
          setName((prev) => (prev ? prev : user.displayName));
        }
      });
    }
    return () => {
      active = false;
    };
  }, [user?.displayName]);

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') || '';

  // Ensure registrationToken is available if user is authenticated with LINE
  const ensureRegistrationToken = useCallback(async () => {
    if (registrationToken || !idToken || !baseUrl) return;

    setTokenLoading(true);
    try {
      const res = await fetch(`${baseUrl}/api/auth/line`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      const data = await res.json();

      if (res.ok) {
        if (data.isRegistered && data.accessToken) {
          setAccessToken(data.accessToken);
          router.replace('/liff-test');
          return;
        }
        if (data.registrationToken) {
          setRegistrationToken(data.registrationToken);
        }
      }
    } catch {
      // Ignore background token fetch error; user can submit to re-trigger
    } finally {
      setTokenLoading(false);
    }
  }, [registrationToken, idToken, baseUrl, router, setAccessToken, setRegistrationToken]);

  useEffect(() => {
    if (isPreview) return;
    let active = true;
    if (isLoggedIn && idToken && !registrationToken) {
      queueMicrotask(() => {
        if (active) {
          void ensureRegistrationToken();
        }
      });
    }
    return () => {
      active = false;
    };
  }, [isPreview, isLoggedIn, idToken, registrationToken, ensureRegistrationToken]);

  // Request OTP
  async function handleRequestOtp(event?: React.FormEvent) {
    if (event) event.preventDefault();

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !cleanPhone.startsWith('0')) {
      setErrorMessage('กรุณากรอกเบอร์โทรศัพท์มือถือ 10 หลัก (เช่น 0812345678)');
      return;
    }

    if (!name.trim()) {
      setErrorMessage('กรุณาระบุชื่อ - นามสกุล');
      return;
    }

    if (isPreview) {
      setErrorMessage('');
      setCooldown(60);
      setOtp('123456');
      setStep('otp');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const normalizedPhone = normalizePhoneNumber(cleanPhone);
      const res = await fetch(`${baseUrl}/api/auth/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: normalizedPhone,
          purpose: 'PHONE_REGISTRATION',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 429) {
          throw new Error('กรุณารอสักครู่ก่อนขอรหัส OTP ใหม่อีกครั้ง');
        }
        throw new Error(data.message || 'ไม่สามารถส่งรหัส OTP ได้ กรุณาลองใหม่อีกครั้ง');
      }

      setChallengeId(data.challengeId);
      setCooldown(60);
      setOtp('');
      setStep('otp');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการขอรหัส OTP';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Resend OTP
  async function handleResendOtp() {
    if (cooldown > 0 || isSubmitting) return;
    await handleRequestOtp();
  }

  // Verify OTP and complete registration
  async function handleVerifyAndRegister(event: React.FormEvent) {
    event.preventDefault();

    if (otp.length !== 6) {
      setErrorMessage('กรุณากรอกรหัส OTP 6 หลัก');
      return;
    }

    if (isPreview) {
      setErrorMessage('');
      setStep('success');
      return;
    }

    let activeRegistrationToken = registrationToken;

    // Fetch token if not in state
    if (!activeRegistrationToken && idToken) {
      setIsSubmitting(true);
      try {
        const tokenRes = await fetch(`${baseUrl}/api/auth/line`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
        });
        const tokenData = await tokenRes.json();
        if (tokenRes.ok && tokenData.registrationToken) {
          activeRegistrationToken = tokenData.registrationToken;
          setRegistrationToken(tokenData.registrationToken);
        } else if (tokenData.isRegistered && tokenData.accessToken) {
          setAccessToken(tokenData.accessToken);
          router.replace('/liff-test');
          return;
        }
      } catch {
        // proceed
      }
    }

    if (!activeRegistrationToken) {
      setErrorMessage('ไม่พบ Registration Token กรุณาเข้าสู่ระบบ LINE ใหม่อีกครั้ง');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const normalizedPhone = normalizePhoneNumber(phone.replace(/\D/g, ''));

    try {
      // 1. Verify OTP
      const verifyRes = await fetch(`${baseUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: normalizedPhone,
          challengeId,
          code: otp,
        }),
      });

      const verifyData = await verifyRes.json();

      if (!verifyRes.ok) {
        throw new Error(verifyData.message || 'รหัส OTP ไม่ถูกต้องหรือหมดอายุ');
      }

      // 2. Register with LINE
      const registerRes = await fetch(`${baseUrl}/api/auth/register/line`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationToken: activeRegistrationToken,
          phone: normalizedPhone,
          challengeId,
          name: name.trim(),
          birthDate: birthDate || undefined,
          homeBranchCode: branchCode || undefined,
        }),
      });

      const registerData = await registerRes.json();

      if (!registerRes.ok) {
        if (registerRes.status === 409) {
          if (registerData.message?.includes('LINE account already registered')) {
            // Already registered - route back to dashboard
            router.replace('/liff-test');
            return;
          }
          throw new Error('เบอร์โทรศัพท์นี้ถูกใช้งานหรือเชื่อมต่อกับบัญชีอื่นแล้ว');
        }
        throw new Error(registerData.message || 'การสมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
      }

      // 3. Save access token and clean up registration token
      if (registerData.accessToken) {
        setAccessToken(registerData.accessToken);
      }
      setRegistrationToken(null);
      setRegisteredMember(registerData.member || null);
      setStep('success');

      // Auto redirect to membership dashboard after 2 seconds
      setTimeout(() => {
        router.replace('/liff-test');
      }, 2000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการลงทะเบียน';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Loading state
  if (!isPreview && (liffLoading || tokenLoading)) {
    return (
      <main className="min-h-dvh tj-page-bg flex flex-col items-center justify-center p-6 text-center">
        <TuenjaiLogo variant="icon" priority className="h-18 w-18 rounded-[20px] ring-4 ring-white shadow-md mb-5" />
        <div className="w-9 h-9 rounded-full border-3 border-[#04A148]/20 border-t-[#04A148] animate-spin mb-4" />
        <h2 className="text-base font-extrabold text-[#0C2918]">กำลังตรวจสอบข้อมูล LINE</h2>
        <p className="text-xs text-gray-500 mt-1">กรุณารอสักครู่ ระบบกำลังจัดเตรียมข้อมูลสมาชิก</p>
      </main>
    );
  }

  // Not logged in with LINE
  if (!user || (!isPreview && !isLoggedIn)) {
    return (
      <main className="min-h-dvh tj-page-bg flex flex-col items-center justify-center p-5">
        <div className="max-w-sm w-full bg-white rounded-[24px] p-6 tj-surface-shadow border border-[#04A148]/14 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TuenjaiLogo variant="icon" className="h-9 w-9 rounded-xl" />
            <span className="text-sm font-extrabold text-[#0C2918]">เตือนใจ Member</span>
          </div>
          <div className="w-13 h-13 rounded-2xl bg-[#E9F7EF] border border-[#04A148]/20 flex items-center justify-center mx-auto mb-3.5 text-[#027A36]">
            <IconLock className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-extrabold text-[#0C2918]">กรุณาเข้าสู่ระบบ LINE</h1>
          <p className="text-xs text-gray-600 mt-2 leading-relaxed">
            เพื่อความปลอดภัยและเชื่อมต่อข้อมูลสมาชิก เตือนใจ Member กรุณาเข้าสู่ระบบผ่าน LINE
          </p>
          <button
            onClick={() => login()}
            type="button"
            className="w-full mt-5 bg-[#06C755] hover:bg-[#05b34c] text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(6,199,85,0.25)] transition active:scale-[0.98]"
          >
            เข้าสู่ระบบด้วย LINE
          </button>
          <Link
            href="/welcome"
            className="inline-block mt-4 text-xs font-semibold text-[#027A36] hover:text-[#025625]"
          >
            กลับหน้าหลัก
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-dvh tj-page-bg px-4 pt-3 pb-4 flex flex-col">
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col">
        {/* Compact Top Back Row (keeps space tight below LINE's native navbar) */}
        <div className="flex items-center justify-between mb-2">
          <Link
            href="/welcome"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36] hover:text-[#025625] py-1 px-2 -ml-2 rounded-xl hover:bg-[#E9F7EF] transition"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลัก</span>
          </Link>
          <span className="text-[11px] font-bold text-[#027A36]/80">
            {step === 'form' ? 'ขั้นตอน 1/3' : step === 'otp' ? 'ขั้นตอน 2/3' : 'เสร็จสมบูรณ์'}
          </span>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center gap-2 mb-3">
          <div
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              step === 'form' || step === 'otp' || step === 'success'
                ? 'bg-[#04A148]'
                : 'bg-[#04A148]/15'
            }`}
          />
          <div
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              step === 'otp' || step === 'success' ? 'bg-[#04A148]' : 'bg-[#04A148]/15'
            }`}
          />
          <div
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              step === 'success' ? 'bg-[#04A148]' : 'bg-[#04A148]/15'
            }`}
          />
        </div>

        {/* Error Alert Banner */}
        {errorMessage && (
          <div className="mb-5 bg-[#FFF1F2] border border-[#E61E2A]/25 rounded-2xl p-4 flex items-start gap-3">
            <div className="text-[#C81622] mt-0.5 shrink-0">
              <IconAlertTriangle className="w-5 h-5" />
            </div>
            <div className="flex-1 text-xs text-[#991B1B] leading-relaxed">
              <p className="font-bold text-[#7F1D1D]">เกิดข้อผิดพลาด</p>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* STEP 1: Registration Form (Home-Style 2-Card Layout) */}
        <div className="flex-1 flex flex-col justify-center pb-4">
        {step === 'form' && (
          <div className="space-y-3">
            {/* Emerald LINE Identity Hero Card (Matches Home MembershipCard DNA) */}
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25 p-3.5">
              <TuenjaiCardBackground />
              <div className="relative flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  {user.pictureUrl ? (
                    <img
                      src={user.pictureUrl}
                      alt={user.displayName}
                      className="h-11 w-11 rounded-full object-cover ring-2 ring-white/90 shadow-md shrink-0"
                    />
                  ) : (
                    <div className="h-11 w-11 rounded-full bg-[#025625] text-white flex items-center justify-center ring-2 ring-white/75 shrink-0">
                      <IconUser className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h1 className="text-[15px] font-extrabold text-white tracking-tight truncate leading-snug">
                      สมัครสมาชิกด้วย LINE
                    </h1>
                    <p className="text-[11px] text-emerald-100/95 truncate">
                      {user.displayName}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 border border-[#FFF08A]/50 px-2.5 py-1 text-[10px] font-extrabold text-[#FFF7C2] backdrop-blur-md">
                  <IconCheck className="w-2.5 h-2.5 text-[#86EFAC]" />
                  <span>LINE</span>
                </span>
              </div>
            </section>

            {/* White Surface Form Card (Matches Home Cards) */}
            <form
              onSubmit={handleRequestOtp}
              className="w-full overflow-hidden rounded-[20px] bg-white p-4 border border-[#04A148]/12 tj-surface-shadow space-y-3"
            >
              <div className="flex items-center gap-2 pb-0.5">
                <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
                <h2 className="text-[13px] font-extrabold text-[#0C2918]">
                  ข้อมูลสมาชิกเบื้องต้น
                </h2>
              </div>

              <div className="min-w-0">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconUser className="w-3.5 h-3.5 text-[#04A148]" />
                  ชื่อ - นามสกุล <span className="text-[#E61E2A]">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ระบุชื่อและนามสกุลจริง"
                  className="w-full min-w-0 max-w-full box-border text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148]/45 focus:bg-white transition bg-[#F4F8F5] text-[#0C2918]"
                />
              </div>

              <div className="min-w-0">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconPhone className="w-3.5 h-3.5 text-[#04A148]" />
                  เบอร์โทรศัพท์มือถือ <span className="text-[#E61E2A]">*</span>
                </label>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="08XXXXXXXX"
                  className="w-full min-w-0 max-w-full box-border text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148]/45 focus:bg-white transition bg-[#F4F8F5] text-[#0C2918] font-mono"
                />
                <p className="text-[11px] text-gray-500 mt-1">
                  ใช้สำหรับยืนยัน OTP และค้นหาสมาชิกหน้าร้าน
                </p>
              </div>

              <div className="min-w-0 overflow-hidden">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconCalendar className="w-3.5 h-3.5 text-[#04A148]" />
                  วันเกิด <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="block w-full min-w-0 max-w-full box-border appearance-none text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148]/45 focus:bg-white transition bg-[#F4F8F5] text-[#0C2918]"
                />
                <p className="text-[11px] text-gray-500 mt-1">
                  เพื่อรับสิทธิพิเศษและของขวัญในเดือนเกิด
                </p>
              </div>

              <div className="min-w-0">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconBuilding className="w-3.5 h-3.5 text-[#04A148]" />
                  สาขาหลักที่ใช้บริการ <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <select
                  value={branchCode}
                  onChange={(e) => setBranchCode(e.target.value)}
                  className="w-full min-w-0 max-w-full box-border text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148]/45 focus:bg-white transition bg-[#F4F8F5] text-[#0C2918]"
                >
                  <option value="">เลือกสาขาใกล้บ้าน</option>
                  <option value="HQ">สำนักงานใหญ่ (HQ)</option>
                  <option value="BR001">สาขาเมืองอุบลราชธานี</option>
                  <option value="BR002">สาขาวารินชำราบ</option>
                  <option value="BR003">สาขาเดชอุดม</option>
                </select>
              </div>

              <div className="pt-1.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>กำลังส่งรหัส OTP...</span>
                    </>
                  ) : (
                    <span>ขอรหัสยืนยัน OTP</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: OTP Verification (Home-Style 2-Card Layout) */}
        {step === 'otp' && (
          <div className="space-y-3">
            {/* Emerald OTP Header Card */}
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25 p-4">
              <TuenjaiCardBackground />
              <div className="relative flex items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <h1 className="text-base font-extrabold text-white tracking-tight">
                    ยืนยันเบอร์โทรศัพท์
                  </h1>
                  <p className="text-xs text-emerald-100/95 mt-0.5">
                    ส่งรหัส OTP 6 หลักไปยัง{' '}
                    <span className="font-mono font-extrabold text-[#FFF08A]">
                      {formatDisplayPhone(phone)}
                    </span>
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#013A18]/40 border border-white/20 text-[#FFF08A]">
                  <IconPhone className="w-5 h-5" />
                </div>
              </div>
            </section>

            {/* White OTP Form Card */}
            <form
              onSubmit={handleVerifyAndRegister}
              className="rounded-[20px] bg-white p-4 sm:p-5 border border-[#04A148]/12 tj-surface-shadow space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
                  <label className="text-[13px] font-extrabold text-[#0C2918]">
                    กรอกรหัสยืนยัน OTP 6 หลัก
                  </label>
                </div>
                <span className="rounded-full bg-[#F4FBF6] border border-[#04A148]/15 px-2 py-0.5 text-[10px] font-bold text-[#027A36]">
                  SMS OTP
                </span>
              </div>

              <input
                autoFocus={!isPreview}
                required
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="------"
                className="w-full text-center tracking-[0.5em] text-2xl font-extrabold text-[#0C2918] border border-transparent rounded-2xl py-3.5 outline-none focus:border-[#04A148]/45 focus:bg-white bg-[#F4F8F5] font-mono transition"
              />

              <div className="text-center">
                {cooldown > 0 ? (
                  <p className="text-xs text-gray-500">
                    ขอรหัสใหม่ได้ใน <span className="font-bold text-[#0C2918] tabular-nums">{cooldown}</span> วินาที
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36] hover:text-[#025625]"
                  >
                    <IconRefresh className="w-3.5 h-3.5" />
                    <span>ขอรหัส OTP อีกครั้ง</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="submit"
                  disabled={isSubmitting || otp.length !== 6}
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>กำลังยืนยันและสร้างบัญชี...</span>
                    </>
                  ) : (
                    <span>ยืนยันและสมัครสมาชิก</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('form');
                    setErrorMessage('');
                    setOtp('');
                  }}
                  className="w-full rounded-2xl bg-[#F4FBF6] hover:bg-[#E9F7EF] text-xs font-bold text-[#027A36] py-2.5 transition"
                >
                  แก้ไขข้อมูลเบอร์โทรศัพท์
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: Success Screen (Home-Style 2-Card Layout) */}
        {step === 'success' && (
          <div className="space-y-3">
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25 p-5 text-center">
              <TuenjaiCardBackground />
              <div className="relative flex flex-col items-center">
                <div className="w-13 h-13 rounded-2xl bg-white/20 border border-white/35 text-[#FFF08A] flex items-center justify-center backdrop-blur-md">
                  <IconCheck className="w-7 h-7" />
                </div>
                <h1 className="mt-3 text-lg font-extrabold text-white">สมัครสมาชิกสำเร็จ</h1>
                <p className="text-xs text-emerald-100/95 mt-0.5">
                  ยินดีต้อนรับสู่ เตือนใจ Member บัตรของคุณพร้อมใช้งานแล้ว
                </p>
              </div>
            </section>

            <section className="rounded-[20px] bg-white p-4 sm:p-5 border border-[#04A148]/12 tj-surface-shadow space-y-4">
              <div className="rounded-2xl bg-[#F4FBF6] p-3.5 border border-[#04A148]/14 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#04A148]/10">
                  <span className="text-gray-500">ชื่อสมาชิก</span>
                  <span className="font-bold text-[#0C2918]">{registeredMember?.name || name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#04A148]/10">
                  <span className="text-gray-500">หมายเลขสมาชิก</span>
                  <span className="font-mono font-bold text-[#027A36]">
                    {registeredMember?.memberCode || 'TJ-MEMBER'}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">เบอร์โทรศัพท์</span>
                  <span className="font-mono text-[#183524]">{formatDisplayPhone(phone)}</span>
                </div>
              </div>

              <button
                onClick={() => router.replace('/liff-test')}
                type="button"
                className="w-full bg-[#027A36] hover:bg-[#025625] text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(2,122,54,0.24)] transition active:scale-[0.98] text-sm"
              >
                เข้าสู่บัตรสมาชิกดิจิทัล
              </button>
            </section>
          </div>
        )}
        </div>

        <footer className="pt-1 text-center">
          <p className="text-[11px] text-[#027A36]/75 font-semibold">
            เตือนใจ Member · ครบดี ถูกดี คู่ชุมชน
          </p>
        </footer>
      </div>
    </main>
  );
}

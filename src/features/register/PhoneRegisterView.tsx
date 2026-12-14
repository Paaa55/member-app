'use client';

import { useState, useEffect, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLiff } from '@/providers/LiffProvider';
import { MINIAPP_ROUTES } from '@/lib/routes';
import { syncBffSessionFromAccessToken } from '@/services/sessionApi';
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
  IconCrown,
} from '@/components/ui/Icons';
import { Member } from '@/types/member';

export type PhoneRegisterStep = 'phone' | 'otp' | 'profile' | 'completed';

interface PhoneRegisterViewProps {
  previewStep?: PhoneRegisterStep;
}

export default function PhoneRegisterView({ previewStep }: PhoneRegisterViewProps = {}) {
  const isPreview = Boolean(previewStep);
  const router = useRouter();
  const { setAccessToken, isLoggedIn } = useLiff();

  const [step, setStep] = useState<PhoneRegisterStep>(previewStep ?? 'phone');

  const [phone, setPhone] = useState(isPreview ? '0812345678' : '');
  const [challengeId, setChallengeId] = useState('');
  const [otp, setOtp] = useState(isPreview && previewStep === 'otp' ? '123456' : '');
  const [cooldown, setCooldown] = useState(isPreview && previewStep === 'otp' ? 45 : 0);

  const [name, setName] = useState(isPreview ? 'สมชาย ใจดี' : '');
  const [birthDate, setBirthDate] = useState(isPreview ? '1995-05-15' : '');
  const [branchCode, setBranchCode] = useState(isPreview ? 'HQ' : '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [registeredMember, setRegisteredMember] = useState<Member | null>(
    isPreview
      ? {
          id: 'preview-phone-member',
          memberCode: 'TJ-2026-0099',
          name: 'สมชาย ใจดี',
          lineUserId: null,
          phone: '+66812345678',
          birthDate: '1995-05-15',
          homeBranchCode: 'HQ',
          currentPoints: 0,
          status: 'ACTIVE',
          createdAt: '2026-01-01T00:00:00.000Z',
        }
      : null,
  );

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') || '';

  // STEP 1: Request OTP
  async function handlePhoneSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !cleanPhone.startsWith('0')) {
      setErrorMessage('กรุณากรอกเบอร์โทรศัพท์มือถือ 10 หลัก (เช่น 0812345678)');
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

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const normalizedPhone = normalizePhoneNumber(phone.replace(/\D/g, ''));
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
        throw new Error(data.message || 'ไม่สามารถส่งรหัส OTP ได้');
      }

      setChallengeId(data.challengeId);
      setCooldown(60);
      setOtp('');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการขอรหัส OTP';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // STEP 2: Verify OTP
  async function handleVerifyOtp() {
    if (otp.length !== 6) {
      setErrorMessage('กรุณากรอกรหัส OTP 6 หลัก');
      return;
    }

    if (isPreview) {
      setErrorMessage('');
      setStep('profile');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const normalizedPhone = normalizePhoneNumber(phone.replace(/\D/g, ''));
      const res = await fetch(`${baseUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: normalizedPhone,
          challengeId,
          code: otp,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'รหัส OTP ไม่ถูกต้องหรือหมดอายุ');
      }

      setStep('profile');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการยืนยัน OTP';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // STEP 3: Complete Profile & Register
  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setErrorMessage('กรุณาระบุชื่อ - นามสกุล');
      return;
    }

    if (isPreview) {
      setErrorMessage('');
      setStep('completed');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const normalizedPhone = normalizePhoneNumber(phone.replace(/\D/g, ''));
      const res = await fetch(`${baseUrl}/api/auth/register/phone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: normalizedPhone,
          challengeId,
          name: name.trim(),
          birthDate: birthDate || undefined,
          homeBranchCode: branchCode || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409) {
          throw new Error('เบอร์โทรศัพท์นี้ลงทะเบียนเป็นสมาชิกแล้ว');
        }
        throw new Error(data.message || 'การสมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
      }

      if (data.accessToken) {
        setAccessToken(data.accessToken);
        await syncBffSessionFromAccessToken(data.accessToken).catch(() => {});
      }

      setRegisteredMember(data.member || null);
      setStep('completed');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการสร้างบัญชีสมาชิก';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="w-full min-h-dvh tj-page-bg px-4 pt-1 pb-3 flex flex-col">
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col">
        {/* Compact Top Back Row (keeps space tight below LINE's native navbar) */}
        <div className="flex items-center justify-between mb-2">
          <Link
            href={MINIAPP_ROUTES.WELCOME}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36] hover:text-[#025625] py-1 px-2 -ml-2 rounded-xl hover:bg-[#E9F7EF] transition"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลัก</span>
          </Link>
          <span className="text-[11px] font-bold text-[#027A36]/80">
            {step === 'phone'
              ? 'ขั้นตอน 1/3'
              : step === 'otp'
                ? 'ขั้นตอน 2/3'
                : step === 'profile'
                  ? 'ขั้นตอน 3/3'
                  : 'เสร็จสมบูรณ์'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 mb-3">
          {['phone', 'otp', 'profile'].map((item, index) => {
            const steps: PhoneRegisterStep[] = ['phone', 'otp', 'profile'];
            const currentIndex = steps.indexOf(step === 'completed' ? 'profile' : step);
            const active = index <= currentIndex;

            return (
              <div
                key={item}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  active ? 'bg-[#04A148]' : 'bg-[#04A148]/15'
                }`}
              />
            );
          })}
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

        {/* STEP 1: Phone */}
        <div className="flex-1 flex flex-col justify-start pb-2">
        {step === 'phone' && (
          <div className="space-y-3">
            {/* Floating Emerald Header Card (Exact Home Style) */}
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25">
              <TuenjaiCardBackground />
              <div className="relative p-4">
                <p className="text-[11px] font-semibold text-emerald-100/90">
                  สมัครสมาชิก เตือนใจ Member
                </p>
                <h1 className="text-base font-extrabold text-white tracking-tight mt-0.5">
                  สมัครสมาชิกด้วยเบอร์โทรศัพท์
                </h1>
                <p className="text-xs text-emerald-50/95 mt-1">
                  ระบุเบอร์มือถือเพื่อรับรหัส OTP และเปิดบัตรสมาชิกดิจิทัลทันที
                </p>
              </div>
            </section>

            {/* Floating White Form Card */}
            <form
              onSubmit={handlePhoneSubmit}
              className="w-full bg-white rounded-[20px] p-4.5 border border-[#04A148]/12 tj-surface-shadow space-y-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
                  <label className="text-xs font-extrabold text-[#0C2918] flex items-center gap-1.5">
                    <IconPhone className="w-3.5 h-3.5 text-[#04A148]" />
                    เบอร์โทรศัพท์มือถือ <span className="text-[#E61E2A]">*</span>
                  </label>
                </div>
                <input
                  autoFocus={!isPreview}
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value.replace(/\D/g, ''))
                  }
                  placeholder="08XXXXXXXX"
                  className="w-full text-base border border-transparent rounded-xl px-4 py-3 outline-none bg-[#F4F8F5] focus:bg-white focus:border-[#04A148]/50 focus:ring-2 focus:ring-[#04A148]/15 transition font-mono tracking-wider"
                />
                <p className="text-[11px] text-gray-500 mt-1.5">
                  เราจะส่งรหัสยืนยัน OTP ไปยังเบอร์นี้เพื่อความปลอดภัย
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || phone.length !== 10}
                className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_6px_16px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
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
            </form>
          </div>
        )}

        {/* STEP 2: OTP */}
        {step === 'otp' && (
          <div className="space-y-3">
            {/* Floating Emerald Header Card */}
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25">
              <TuenjaiCardBackground />
              <div className="relative p-4">
                <p className="text-[11px] font-semibold text-emerald-100/90">ขั้นตอนยืนยันตัวตน</p>
                <h1 className="text-base font-extrabold text-white tracking-tight mt-0.5">
                  ยืนยันเบอร์โทรศัพท์
                </h1>
                <p className="text-xs text-emerald-50/95 mt-1">
                  ส่งรหัส OTP 6 หลักไปยัง{' '}
                  <span className="font-mono font-extrabold text-[#FFF08A]">
                    {formatDisplayPhone(phone)}
                  </span>
                </p>
              </div>
            </section>

            {/* Floating White OTP Card */}
            <div className="w-full bg-white rounded-[20px] p-4.5 border border-[#04A148]/12 tj-surface-shadow space-y-4">
              <div>
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
                  <label className="text-xs font-extrabold text-[#0C2918]">
                    กรอกรหัสยืนยัน OTP 6 หลัก
                  </label>
                </div>
                <input
                  autoFocus={!isPreview}
                  required
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(event) => {
                    setOtp(event.target.value.replace(/\D/g, ''));
                    setErrorMessage('');
                  }}
                  placeholder="------"
                  className="w-full text-center tracking-[0.5em] text-2xl font-extrabold text-[#0C2918] border border-transparent rounded-xl py-3.5 outline-none bg-[#F4F8F5] focus:bg-white focus:border-[#04A148]/50 focus:ring-2 focus:ring-[#04A148]/15 font-mono transition"
                />
              </div>

              {/* Resend Cooldown */}
              <div className="text-center">
                {cooldown > 0 ? (
                  <p className="text-xs text-gray-500">
                    ขอรหัสใหม่ได้ใน <span className="font-bold text-[#0C2918]">{cooldown}</span> วินาที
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
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={isSubmitting || otp.length !== 6}
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_6px_16px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>กำลังยืนยันรหัส OTP...</span>
                    </>
                  ) : (
                    <span>ยืนยันรหัส OTP</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('phone');
                    setOtp('');
                    setErrorMessage('');
                  }}
                  className="w-full rounded-2xl bg-[#F4FBF6] border border-[#04A148]/20 text-xs font-bold text-[#027A36] hover:bg-[#E9F7EF] py-2.5 transition"
                >
                  แก้ไขเบอร์โทรศัพท์
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Profile */}
        {step === 'profile' && (
          <div className="space-y-3">
            {/* Floating Emerald Header Card */}
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25">
              <TuenjaiCardBackground />
              <div className="relative p-4 flex items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-emerald-100/90">ขั้นตอนสุดท้าย</p>
                  <h1 className="text-base font-extrabold text-white tracking-tight mt-0.5">
                    ข้อมูลส่วนบุคคล
                  </h1>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#013B19]/55 px-2.5 py-1 border border-[#FFF08A]/50 backdrop-blur-md text-[10px] font-extrabold text-[#FFF7C2]">
                  <IconCheck className="w-3 h-3 text-[#86EFAC]" />
                  <span>{formatDisplayPhone(phone)}</span>
                </span>
              </div>
            </section>

            {/* Floating White Form Card */}
            <form
              onSubmit={handleProfileSubmit}
              className="w-full overflow-hidden bg-white rounded-[20px] p-4 border border-[#04A148]/12 tj-surface-shadow space-y-3"
            >
              <div className="flex items-center gap-2 pb-1">
                <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
                <span className="text-xs font-extrabold text-[#0C2918]">กรอกข้อมูลสมาชิก</span>
              </div>

              <div className="min-w-0">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconUser className="w-3.5 h-3.5 text-[#04A148]" />
                  ชื่อ - นามสกุล <span className="text-[#E61E2A]">*</span>
                </label>
                <input
                  required
                  autoFocus={!isPreview}
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="ระบุชื่อและนามสกุลจริง"
                  className="w-full min-w-0 max-w-full box-border text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none bg-[#F4F8F5] focus:bg-white focus:border-[#04A148]/50 focus:ring-2 focus:ring-[#04A148]/15 transition"
                />
              </div>

              <div className="min-w-0 overflow-hidden">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconCalendar className="w-3.5 h-3.5 text-[#04A148]" />
                  วันเกิด <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(event) => setBirthDate(event.target.value)}
                  className="block w-full min-w-0 max-w-full box-border appearance-none text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none bg-[#F4F8F5] focus:bg-white focus:border-[#04A148]/50 focus:ring-2 focus:ring-[#04A148]/15 transition"
                />
              </div>

              <div className="min-w-0">
                <label className="text-xs font-bold text-[#183524] mb-1 flex items-center gap-1.5">
                  <IconBuilding className="w-3.5 h-3.5 text-[#04A148]" />
                  สาขาหลักที่ใช้บริการ <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <select
                  value={branchCode}
                  onChange={(event) => setBranchCode(event.target.value)}
                  className="w-full min-w-0 max-w-full box-border text-base border border-transparent rounded-xl px-3.5 py-2.5 outline-none bg-[#F4F8F5] focus:bg-white focus:border-[#04A148]/50 focus:ring-2 focus:ring-[#04A148]/15 transition text-[#183524]"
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
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_6px_16px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>กำลังสร้างบัญชีสมาชิก...</span>
                    </>
                  ) : (
                    <span>สมัครสมาชิก</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 4: Completed */}
        {step === 'completed' && (
          <div className="space-y-3.5">
            {/* Floating Emerald Success Card */}
            <section className="relative w-full overflow-hidden rounded-[20px] tj-card-shadow text-white border border-white/25 text-center">
              <TuenjaiCardBackground />
              <div className="relative p-5 flex flex-col items-center">
                <div className="w-13 h-13 rounded-2xl bg-white/18 border border-white/30 backdrop-blur-md text-[#FFF08A] flex items-center justify-center mb-3">
                  <IconCheck className="w-7 h-7" />
                </div>
                <h1 className="text-lg font-extrabold text-white">สมัครสมาชิกสำเร็จ</h1>
                <p className="text-xs text-emerald-100/95 mt-1">
                  ข้อมูลของคุณถูกบันทึกในระบบเรียบร้อยแล้ว
                </p>
              </div>
            </section>

            {/* Floating White Member Summary Card */}
            <section className="w-full bg-white rounded-[20px] p-5 border border-[#04A148]/12 tj-surface-shadow space-y-4">
              <div className="bg-[#F4FBF6] rounded-2xl p-3.5 text-left border border-[#04A148]/15 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#04A148]/10">
                  <span className="text-gray-500">ชื่อสมาชิก</span>
                  <span className="font-bold text-[#0C2918]">
                    {registeredMember?.name || name}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#04A148]/10">
                  <span className="text-gray-500">หมายเลขสมาชิก</span>
                  <span className="font-mono font-bold text-[#027A36]">
                    {registeredMember?.memberCode || 'TJ-MEMBER'}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#04A148]/10">
                  <span className="text-gray-500">เบอร์โทรศัพท์</span>
                  <span className="font-mono text-[#183524]">{formatDisplayPhone(phone)}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">สถานะสมาชิก</span>
                  <span className="font-bold text-[#027A36] flex items-center gap-1">
                    <IconCrown className="w-3.5 h-3.5" />
                    สมาชิกทั่วไป
                  </span>
                </div>
              </div>

              <div>
                {isLoggedIn ? (
                  <button
                    onClick={() => router.replace(MINIAPP_ROUTES.MEMBER)}
                    type="button"
                    className="w-full bg-[#027A36] hover:bg-[#025625] text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_6px_16px_rgba(2,122,54,0.24)] transition active:scale-[0.98] text-sm"
                  >
                    เข้าสู่บัตรสมาชิกดิจิทัล
                  </button>
                ) : (
                  <Link
                    href={MINIAPP_ROUTES.WELCOME}
                    className="block w-full text-center bg-[#027A36] hover:bg-[#025625] text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_6px_16px_rgba(2,122,54,0.24)] transition active:scale-[0.98] text-sm"
                  >
                    กลับหน้าหลัก
                  </Link>
                )}
              </div>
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

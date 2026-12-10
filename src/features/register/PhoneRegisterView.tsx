'use client';

import { useState, useEffect, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLiff } from '@/providers/LiffProvider';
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
        <div className="flex-1 flex flex-col justify-center pb-4">
        {step === 'phone' && (
          <div className="space-y-3.5">
            <header>
              <h1 className="text-xl font-extrabold text-[#0C2918] tracking-tight">
                สมัครสมาชิกด้วยเบอร์โทร
              </h1>
              <p className="text-xs text-gray-600 mt-0.5">
                สมัครสมาชิกได้สะดวก รวดเร็ว พร้อมรับสิทธิประโยชน์ทันที
              </p>
            </header>

            <form
              onSubmit={handlePhoneSubmit}
              className="bg-white rounded-[22px] p-4 border border-[#04A148]/12 tj-surface-shadow space-y-4"
            >
              <div>
                <label className="text-xs font-bold text-[#183524] mb-1.5 flex items-center gap-1.5">
                  <IconPhone className="w-3.5 h-3.5 text-[#04A148]" />
                  เบอร์โทรศัพท์มือถือ <span className="text-[#E61E2A]">*</span>
                </label>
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
                  className="w-full text-base border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 transition bg-[#F9FBFA] font-mono tracking-wider"
                />
                <p className="text-[11px] text-gray-500 mt-1.5">
                  เราจะส่งรหัสยืนยัน OTP ไปยังเบอร์นี้เพื่อความปลอดภัย
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || phone.length !== 10}
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2"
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

        {/* STEP 2: OTP */}
        {step === 'otp' && (
          <div className="space-y-5">
            <header>
              <h1 className="text-2xl font-extrabold text-[#0C2918] tracking-tight">
                ยืนยันเบอร์โทรศัพท์
              </h1>
              <p className="text-xs text-gray-600 mt-1">
                กรอกรหัส OTP 6 หลักที่ระบบส่งไปยังเบอร์{' '}
                <span className="font-bold text-[#0C2918]">
                  {formatDisplayPhone(phone)}
                </span>
              </p>
            </header>

            {/* Demo Notice */}
            <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900">
              <div className="flex items-center gap-1.5 font-bold">
                <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                <span>DEMO ENVIRONMENT</span>
              </div>
              <p className="mt-1 text-amber-800 leading-relaxed">
                ในระบบทดสอบ รหัส OTP จะถูกบันทึกใน Terminal Log ของ Backend
                หรือใช้รหัสยืนยัน 6 หลักที่ระบบสร้างขึ้น
              </p>
            </div>

            <div className="bg-white rounded-[26px] p-5 border border-[#04A148]/12 tj-surface-shadow space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#183524] text-center mb-3">
                  รหัสยืนยัน OTP 6 หลัก
                </label>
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
                  className="w-full text-center tracking-[0.5em] text-2xl font-extrabold text-[#0C2918] border border-gray-200 rounded-2xl py-3.5 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 bg-[#F9FBFA] font-mono"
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

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={isSubmitting || otp.length !== 6}
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2"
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
                  className="w-full text-xs font-semibold text-gray-500 hover:text-gray-700 py-2"
                >
                  แก้ไขเบอร์โทรศัพท์
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Profile */}
        {step === 'profile' && (
          <div className="space-y-3.5">
            <header>
              <h1 className="text-xl font-extrabold text-[#0C2918] tracking-tight">
                ข้อมูลส่วนบุคคล
              </h1>
              <p className="text-xs text-[#027A36] mt-0.5 flex items-center gap-1 font-bold">
                <IconCheck className="w-3.5 h-3.5" />
                ยืนยันเบอร์ {formatDisplayPhone(phone)} สำเร็จแล้ว
              </p>
            </header>

            <form
              onSubmit={handleProfileSubmit}
              className="w-full overflow-hidden bg-white rounded-[22px] p-4 border border-[#04A148]/12 tj-surface-shadow space-y-3.5"
            >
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
                  className="w-full min-w-0 max-w-full box-border text-base border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 transition bg-[#F9FBFA]"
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
                  className="block w-full min-w-0 max-w-full box-border appearance-none text-base border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 transition bg-[#F9FBFA]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#183524] mb-1.5 flex items-center gap-1.5">
                  <IconBuilding className="w-3.5 h-3.5 text-[#04A148]" />
                  สาขาหลักที่ใช้บริการ <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <select
                  value={branchCode}
                  onChange={(event) => setBranchCode(event.target.value)}
                  className="w-full min-w-0 max-w-full box-border text-base border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 transition bg-[#F9FBFA] text-[#183524]"
                >
                  <option value="">เลือกสาขาใกล้บ้าน</option>
                  <option value="HQ">สำนักงานใหญ่ (HQ)</option>
                  <option value="BR001">สาขาเมืองอุบลราชธานี</option>
                  <option value="BR002">สาขาวารินชำราบ</option>
                  <option value="BR003">สาขาเดชอุดม</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_rgba(2,122,54,0.24)] transition active:scale-[0.98] flex items-center justify-center gap-2"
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
          <div className="bg-white rounded-[28px] p-6 border border-[#04A148]/15 tj-surface-shadow text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#E9F7EF] border border-[#04A148]/25 text-[#027A36] flex items-center justify-center mx-auto">
              <IconCheck className="w-8 h-8" />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-[#0C2918]">สมัครสมาชิกสำเร็จ</h1>
              <p className="text-xs text-gray-600 mt-1">
                ข้อมูลของคุณถูกบันทึกในระบบเรียบร้อยแล้ว
              </p>
            </div>

            <div className="bg-[#F4FBF6] rounded-2xl p-4 text-left border border-[#04A148]/15 space-y-2 text-xs">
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

            <div className="space-y-2.5 pt-2">
              {isLoggedIn ? (
                <button
                  onClick={() => router.replace('/liff-test')}
                  type="button"
                  className="w-full bg-[#027A36] hover:bg-[#025625] text-white font-bold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98]"
                >
                  เข้าสู่บัตรสมาชิกดิจิทัล
                </button>
              ) : (
                <Link
                  href="/welcome"
                  className="block w-full bg-[#027A36] hover:bg-[#025625] text-white font-bold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98]"
                >
                  กลับหน้าหลัก
                </Link>
              )}
            </div>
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

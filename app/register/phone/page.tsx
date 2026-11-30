'use client';

import { useState, useEffect, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLiff } from '@/app/components/LiffProvider';
import { normalizePhoneNumber, formatDisplayPhone } from '@/app/utils/formatters';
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
} from '@/app/components/Icons';
import { Member } from '@/app/types/member';

type Step = 'phone' | 'otp' | 'profile' | 'completed';

export default function PhoneRegisterPage() {
  const router = useRouter();
  const { setAccessToken, isLoggedIn } = useLiff();

  const [step, setStep] = useState<Step>('phone');

  const [phone, setPhone] = useState('');
  const [challengeId, setChallengeId] = useState('');
  const [otp, setOtp] = useState('');
  const [cooldown, setCooldown] = useState(0);

  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [branchCode, setBranchCode] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [registeredMember, setRegisteredMember] = useState<Member | null>(null);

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
    <main className="min-h-screen bg-[#F6F9F5] px-4 py-6">
      <div className="max-w-md mx-auto">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/welcome"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#187B43] hover:text-[#12472B] py-1 px-2 -ml-2 rounded-lg"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลัก</span>
          </Link>
          <span className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase">
            TJ Member Direct
          </span>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 mb-6">
          {['phone', 'otp', 'profile'].map((item, index) => {
            const steps: Step[] = ['phone', 'otp', 'profile'];
            const currentIndex = steps.indexOf(step === 'completed' ? 'profile' : step);
            const active = index <= currentIndex;

            return (
              <div
                key={item}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  active ? 'bg-[#187B43]' : 'bg-gray-200'
                }`}
              />
            );
          })}
        </div>

        {/* Error Alert Banner */}
        {errorMessage && (
          <div className="mb-5 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
            <div className="text-red-500 mt-0.5 shrink-0">
              <IconAlertTriangle className="w-5 h-5" />
            </div>
            <div className="flex-1 text-xs text-red-700 leading-relaxed">
              <p className="font-semibold text-red-800">เกิดข้อผิดพลาด</p>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* STEP 1: Phone */}
        {step === 'phone' && (
          <div className="space-y-5">
            <header>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                สมัครสมาชิกด้วยเบอร์โทร
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                สมัครสมาชิกได้สะดวก รวดเร็ว พร้อมรับสิทธิประโยชน์ทันที
              </p>
            </header>

            <form
              onSubmit={handlePhoneSubmit}
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-5"
            >
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconPhone className="w-3.5 h-3.5 text-gray-400" />
                  เบอร์โทรศัพท์มือถือ <span className="text-red-500">*</span>
                </label>
                <input
                  autoFocus
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value.replace(/\D/g, ''))
                  }
                  placeholder="08XXXXXXXX"
                  className="w-full text-base border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50 font-mono tracking-wider"
                />
                <p className="text-[11px] text-gray-400 mt-1.5">
                  เราจะส่งรหัสยืนยัน OTP ไปยังเบอร์นี้เพื่อความปลอดภัย
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || phone.length !== 10}
                  className="w-full bg-[#187B43] hover:bg-[#12472B] disabled:bg-gray-300 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98] flex items-center justify-center gap-2"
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
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                ยืนยันเบอร์โทรศัพท์
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                กรอกรหัส OTP 6 หลักที่ระบบส่งไปยังเบอร์{' '}
                <span className="font-semibold text-gray-800">
                  {formatDisplayPhone(phone)}
                </span>
              </p>
            </header>

            {/* Demo Notice */}
            <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900">
              <div className="flex items-center gap-1.5 font-semibold">
                <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                <span>DEMO ENVIRONMENT</span>
              </div>
              <p className="mt-1 text-amber-800 leading-relaxed">
                ในระบบทดสอบ รหัส OTP จะถูกบันทึกใน Terminal Log ของ Backend
                หรือใช้รหัสยืนยัน 6 หลักที่ระบบสร้างขึ้น
              </p>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 text-center mb-3">
                  รหัสยืนยัน OTP 6 หลัก
                </label>
                <input
                  autoFocus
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
                  className="w-full text-center tracking-[0.5em] text-2xl font-bold text-gray-800 border border-gray-200 rounded-2xl py-3.5 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] bg-gray-50/50 font-mono"
                />
              </div>

              {/* Resend Cooldown */}
              <div className="text-center">
                {cooldown > 0 ? (
                  <p className="text-xs text-gray-400">
                    ขอรหัสใหม่ได้ใน <span className="font-semibold text-gray-600">{cooldown}</span> วินาที
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#187B43] hover:text-[#12472B]"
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
                  className="w-full bg-[#187B43] hover:bg-[#12472B] disabled:bg-gray-300 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98] flex items-center justify-center gap-2"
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
                  className="w-full text-xs font-medium text-gray-400 hover:text-gray-600 py-2"
                >
                  แก้ไขเบอร์โทรศัพท์
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Profile */}
        {step === 'profile' && (
          <div className="space-y-5">
            <header>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                ข้อมูลส่วนบุคคล
              </h1>
              <p className="text-xs text-green-700 mt-1 flex items-center gap-1 font-medium">
                <IconCheck className="w-3.5 h-3.5" />
                ยืนยันเบอร์ {formatDisplayPhone(phone)} สำเร็จแล้ว
              </p>
            </header>

            <form
              onSubmit={handleProfileSubmit}
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconUser className="w-3.5 h-3.5 text-gray-400" />
                  ชื่อ - นามสกุล <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  autoFocus
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="ระบุชื่อและนามสกุลจริง"
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconCalendar className="w-3.5 h-3.5 text-gray-400" />
                  วันเกิด <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(event) => setBirthDate(event.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconBuilding className="w-3.5 h-3.5 text-gray-400" />
                  สาขาหลักที่ใช้บริการ <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <select
                  value={branchCode}
                  onChange={(event) => setBranchCode(event.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50 text-gray-700"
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
                  className="w-full bg-[#187B43] hover:bg-[#12472B] disabled:bg-gray-300 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98] flex items-center justify-center gap-2"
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
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-[#187B43] flex items-center justify-center mx-auto">
              <IconCheck className="w-8 h-8" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">สมัครสมาชิกสำเร็จ</h1>
              <p className="text-xs text-gray-500 mt-1">
                ข้อมูลของคุณถูกบันทึกในระบบเรียบร้อยแล้ว
              </p>
            </div>

            <div className="bg-[#F8FAF7] rounded-2xl p-4 text-left border border-gray-100 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">ชื่อสมาชิก</span>
                <span className="font-semibold text-gray-800">
                  {registeredMember?.name || name}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">หมายเลขสมาชิก</span>
                <span className="font-mono font-semibold text-[#187B43]">
                  {registeredMember?.memberCode || 'TJ-MEMBER'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">เบอร์โทรศัพท์</span>
                <span className="font-mono text-gray-700">{formatDisplayPhone(phone)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">สถานะสมาชิก</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <IconCrown className="w-3.5 h-3.5" />
                  สมาชิกทั่วไป
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {isLoggedIn ? (
                <button
                  onClick={() => router.replace('/liff-test')}
                  className="w-full bg-[#187B43] hover:bg-[#12472B] text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98]"
                >
                  เข้าสู่บัตรสมาชิกดิจิทัล
                </button>
              ) : (
                <Link
                  href="/welcome"
                  className="block w-full bg-[#187B43] hover:bg-[#12472B] text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98]"
                >
                  กลับหน้าหลัก
                </Link>
              )}
            </div>
          </div>
        )}

        <footer className="mt-8 text-center">
          <p className="text-[11px] text-gray-400 font-medium">
            TJ Member Platform · Tuenjai Panit Group
          </p>
        </footer>
      </div>
    </main>
  );
}

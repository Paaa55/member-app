/* eslint-disable @next/next/no-img-element */
'use client';

import { useState, useEffect, useCallback } from 'react';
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
  IconLock,
} from '@/app/components/Icons';
import { Member } from '@/app/types/member';

export default function LineRegisterPage() {
  const router = useRouter();
  const {
    loading: liffLoading,
    isLoggedIn,
    user,
    idToken,
    login,
    registrationToken,
    setRegistrationToken,
    setAccessToken,
  } = useLiff();

  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form');
  const [name, setName] = useState(() => user?.displayName || '');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [branchCode, setBranchCode] = useState('');

  const [challengeId, setChallengeId] = useState('');
  const [otp, setOtp] = useState('');
  const [cooldown, setCooldown] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [registeredMember, setRegisteredMember] = useState<Member | null>(null);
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
  }, [isLoggedIn, idToken, registrationToken, ensureRegistrationToken]);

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
  if (liffLoading || tokenLoading) {
    return (
      <main className="min-h-screen bg-[#F6F9F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-full border-3 border-[#187B43]/20 border-t-[#187B43] animate-spin mb-4" />
        <h2 className="text-base font-semibold text-gray-800">กำลังตรวจสอบข้อมูล LINE</h2>
        <p className="text-xs text-gray-400 mt-1">กรุณารอสักครู่ ระบบกำลังจัดเตรียมข้อมูลสมาชิก</p>
      </main>
    );
  }

  // Not logged in with LINE
  if (!isLoggedIn || !user) {
    return (
      <main className="min-h-screen bg-[#F6F9F5] flex flex-col items-center justify-center p-6">
        <div className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto mb-4 text-[#187B43]">
            <IconLock className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">กรุณาเข้าสู่ระบบ LINE</h1>
          <p className="text-sm text-gray-500 mt-2">
            เพื่อความปลอดภัยและเชื่อมต่อข้อมูลสมาชิก TJ Member กรุณาเข้าสู่ระบบผ่าน LINE
          </p>
          <button
            onClick={login}
            className="w-full mt-6 bg-[#06C755] hover:bg-[#05b34c] text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98]"
          >
            เข้าสู่ระบบด้วย LINE
          </button>
          <Link
            href="/welcome"
            className="inline-block mt-4 text-xs font-medium text-gray-400 hover:text-gray-600"
          >
            กลับหน้าหลัก
          </Link>
        </div>
      </main>
    );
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
            TJ Member Register
          </span>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center gap-2 mb-6">
          <div
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              step === 'form' || step === 'otp' || step === 'success'
                ? 'bg-[#187B43]'
                : 'bg-gray-200'
            }`}
          />
          <div
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              step === 'otp' || step === 'success' ? 'bg-[#187B43]' : 'bg-gray-200'
            }`}
          />
          <div
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              step === 'success' ? 'bg-[#187B43]' : 'bg-gray-200'
            }`}
          />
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

        {/* STEP 1: Registration Form */}
        {step === 'form' && (
          <div className="space-y-5">
            <header>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                สมัครสมาชิกด้วย LINE
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                กรอกข้อมูลเบื้องต้นเพื่อเชื่อมโยงบัญชีและรับสิทธิประโยชน์
              </p>
            </header>

            {/* LINE Connected Card */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3.5">
              {user.pictureUrl ? (
                <img
                  src={user.pictureUrl}
                  alt={user.displayName}
                  className="w-13 h-13 rounded-2xl object-cover border border-emerald-100 shrink-0"
                />
              ) : (
                <div className="w-13 h-13 rounded-2xl bg-emerald-50 text-[#187B43] flex items-center justify-center shrink-0">
                  <IconUser className="w-6 h-6" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold text-[#187B43] bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <IconCheck className="w-2.5 h-2.5" />
                    LINE Connected
                  </span>
                </div>
                <p className="font-semibold text-sm text-gray-900 truncate mt-1">
                  {user.displayName}
                </p>
                <p className="text-[11px] text-gray-400">บัญชีนี้จะถูกผูกกับบัตรดิจิทัล TJ Member</p>
              </div>
            </div>

            {/* Registration Form */}
            <form
              onSubmit={handleRequestOtp}
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconUser className="w-3.5 h-3.5 text-gray-400" />
                  ชื่อ - นามสกุล <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ระบุชื่อและนามสกุลจริง"
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconPhone className="w-3.5 h-3.5 text-gray-400" />
                  เบอร์โทรศัพท์มือถือ <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="08XXXXXXXX"
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50 font-mono"
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  ใช้สำหรับยืนยัน OTP และค้นหาสมาชิกหน้าร้าน
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconCalendar className="w-3.5 h-3.5 text-gray-400" />
                  วันเกิด <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#187B43] focus:ring-1 focus:ring-[#187B43] transition bg-gray-50/50"
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  เพื่อรับสิทธิพิเศษและของขวัญในเดือนเกิด
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <IconBuilding className="w-3.5 h-3.5 text-gray-400" />
                  สาขาหลักที่ใช้บริการ <span className="text-gray-400 font-normal">(ไม่บังคับ)</span>
                </label>
                <select
                  value={branchCode}
                  onChange={(e) => setBranchCode(e.target.value)}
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

        {/* STEP 2: OTP Verification */}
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

            {/* Demo Mode Notice */}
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

            <form
              onSubmit={handleVerifyAndRegister}
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-5"
            >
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
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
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
                  type="submit"
                  disabled={isSubmitting || otp.length !== 6}
                  className="w-full bg-[#187B43] hover:bg-[#12472B] disabled:bg-gray-300 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98] flex items-center justify-center gap-2"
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
                  className="w-full text-xs font-medium text-gray-400 hover:text-gray-600 py-2"
                >
                  แก้ไขข้อมูลเบอร์โทรศัพท์
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: Success Screen */}
        {step === 'success' && (
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-[#187B43] flex items-center justify-center mx-auto">
              <IconCheck className="w-8 h-8" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">สมัครสมาชิกสำเร็จ</h1>
              <p className="text-xs text-gray-500 mt-1">
                ยินดีต้อนรับสู่ TJ Member บัญชีของคุณพร้อมใช้งานแล้ว
              </p>
            </div>

            <div className="bg-[#F8FAF7] rounded-2xl p-4 text-left border border-gray-100 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">ชื่อสมาชิก</span>
                <span className="font-semibold text-gray-800">{registeredMember?.name || name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">หมายเลขสมาชิก</span>
                <span className="font-mono font-semibold text-[#187B43]">
                  {registeredMember?.memberCode || 'TJ-MEMBER'}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">เบอร์โทรศัพท์</span>
                <span className="font-mono text-gray-700">{formatDisplayPhone(phone)}</span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#187B43] animate-ping" />
              <span>กำลังเปิดบัตรสมาชิกดิจิทัล...</span>
            </p>

            <button
              onClick={() => router.replace('/liff-test')}
              className="w-full bg-[#187B43] hover:bg-[#12472B] text-white font-semibold py-3.5 px-6 rounded-2xl shadow-sm transition active:scale-[0.98]"
            >
              เข้าสู่บัตรสมาชิก
            </button>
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

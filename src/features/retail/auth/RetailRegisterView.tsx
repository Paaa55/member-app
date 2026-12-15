'use client';

import { type FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';
import {
  IconCheck,
  IconCoins,
  IconCrown,
  IconGift,
  IconPhone,
  IconShield,
  IconUser,
} from '@/components/ui/Icons';
import { DEMO_BRANCHES } from '@/data/demoBranches';
import { RETAIL_ROUTES } from '@/lib/routes';
import {
  buildRetailLoginUrl,
  consumeRetailReturnTo,
  peekRetailReturnTo,
} from '@/lib/retailReturnTo';
import { useRetailAuth } from '@/providers/RetailAuthProvider';
import {
  getBffRegistrationStatus,
  requestBffOtp,
  SessionApiError,
  submitBffRegistration,
} from '@/services/sessionApi';

type RegisterStep = 'form' | 'otp' | 'success';

const ACTIVE_BRANCHES = DEMO_BRANCHES.filter((b) => b.isActive);

function normalizeThaiPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 10) {
    return `+66${digits.slice(1)}`;
  }
  return digits;
}

export default function RetailRegisterView() {
  const router = useRouter();
  const { member, pictureUrl: sessionAvatar, isAuthenticated, loading: authLoading, refreshSession } =
    useRetailAuth();

  const [checkingLineStatus, setCheckingLineStatus] = useState(true);
  const [hasLinePending, setHasLinePending] = useState(false);
  const [pendingAvatar, setPendingAvatar] = useState<string | null>(null);
  const [avatarBroken, setAvatarBroken] = useState(false);

  const [step, setStep] = useState<RegisterStep>('form');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [homeBranchCode, setHomeBranchCode] = useState('');

  const [challengeId, setChallengeId] = useState('');
  const [otp, setOtp] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const lineContinueHref = buildRetailLoginUrl(peekRetailReturnTo() ?? RETAIL_ROUTES.HOME);

  useEffect(() => {
    const controller = new AbortController();
    getBffRegistrationStatus(controller.signal)
      .then((status) => {
        if (!controller.signal.aborted) {
          setHasLinePending(status.hasLinePending);
          setPendingAvatar(status.pictureUrl);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setHasLinePending(false);
          setPendingAvatar(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCheckingLineStatus(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleRequestOtp = async (event?: FormEvent) => {
    if (event) event.preventDefault();

    const cleanDigits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setErrorMessage('กรุณากรอกชื่อ - นามสกุล');
      return;
    }
    if (cleanDigits.length !== 10 || !cleanDigits.startsWith('0')) {
      setErrorMessage('กรุณากรอกเบอร์โทรศัพท์มือถือ 10 หลัก (เช่น 0812345678)');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const normalizedPhone = normalizeThaiPhone(cleanDigits);
      const res = await requestBffOtp(normalizedPhone);
      setChallengeId(res.challengeId);
      setOtp('');
      setCooldown(60);
      setStep('otp');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'ไม่สามารถส่งรหัส OTP ได้ กรุณาลองใหม่อีกครั้ง',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteRegistration = async (event: FormEvent) => {
    event.preventDefault();

    const cleanOtp = otp.replace(/\D/g, '');
    if (cleanOtp.length !== 6) {
      setErrorMessage('กรุณากรอกรหัส OTP 6 หลัก');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const normalizedPhone = normalizeThaiPhone(phone.replace(/\D/g, ''));
      await submitBffRegistration({
        mode: hasLinePending ? 'line' : 'phone',
        phone: normalizedPhone,
        challengeId,
        code: cleanOtp,
        name: name.trim(),
        birthDate: birthDate || undefined,
        homeBranchCode: homeBranchCode || undefined,
      });

      await refreshSession();
      setStep('success');

      const destination = consumeRetailReturnTo() ?? RETAIL_ROUTES.HOME;
      window.setTimeout(() => {
        router.replace(destination);
      }, 1800);
    } catch (err) {
      if (err instanceof SessionApiError && err.status === 401 && hasLinePending) {
        setHasLinePending(false);
      }
      setErrorMessage(
        err instanceof Error ? err.message : 'การสมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeDisplayAvatar =
    !avatarBroken && (pendingAvatar || sessionAvatar) ? (pendingAvatar || sessionAvatar) : null;

  return (
    <main className="flex-1 bg-gradient-to-b from-[#F4FAF6] via-[#F9FCF9] to-white py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#5A7264] mb-5">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href={RETAIL_ROUTES.HOME} className="hover:text-[#027A36] transition">
                หน้าแรก
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#027A36] font-bold">
              เข้าสู่ระบบ / สมัครสมาชิก
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Panel: TJ Member Retail Value Overview */}
          <aside className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#06381D] via-[#045228] to-[#027A36] text-white p-6 sm:p-8 shadow-[0_14px_34px_rgba(4,46,24,0.16)] relative overflow-hidden">
            <div className="absolute inset-0 tj-card-mesh opacity-20 pointer-events-none" aria-hidden="true" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-3.5">
                <TuenjaiLogo
                  variant="header"
                  className="h-13 w-13 rounded-2xl p-1.5 ring-2 ring-white/25"
                />
                <div className="leading-tight">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF08A] px-2.5 py-0.5 text-[10px] font-black text-[#062E18]">
                    <IconCrown className="w-3 h-3" />
                    <span>TJ MEMBER</span>
                  </span>
                  <h1 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight">
                    บัญชีเดียว ใช้ได้ทั้งเว็บและหน้าร้าน
                  </h1>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                เข้าสู่ระบบด้วยบัญชี LINE เดิมได้ทันที หากยังไม่เคยเป็นสมาชิกสามารถกรอกข้อมูลและยืนยัน OTP บนหน้านี้เพื่อเปิดบัญชีพร้อมใช้งานได้เลย
              </p>

              <ul className="space-y-3 text-xs sm:text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FFF08A]">
                    <IconCoins className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-extrabold text-white">สะสมแต้มทุกยอดช้อป</p>
                    <p className="text-xs text-emerald-100/80">ช้อปครบ 25 บาท รับ 1 แต้มสะสมทุกสาขา</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FFF08A]">
                    <IconGift className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-extrabold text-white">คูปองส่วนลด &amp; สิทธิพิเศษเดือนเกิด</p>
                    <p className="text-xs text-emerald-100/80">รับโปรโมชั่นเฉพาะสมาชิกและของขวัญเดือนเกิด</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#FFF08A]">
                    <IconShield className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-extrabold text-white">ปลอดภัยด้วย HttpOnly Session</p>
                    <p className="text-xs text-emerald-100/80">พร้อมรองรับการสั่งซื้อสินค้าออนไลน์บนเว็บไซต์</p>
                  </div>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Panel: Interactive Registration / Login Card */}
          <section className="lg:col-span-7 rounded-3xl border border-[#DCEAE1] bg-white p-5 sm:p-8 shadow-[0_8px_28px_rgba(12,41,24,0.06)]">
            {authLoading || checkingLineStatus ? (
              <div className="py-16 text-center space-y-3">
                <div className="mx-auto h-9 w-9 rounded-full border-3 border-[#04A148]/25 border-t-[#04A148] animate-spin" />
                <p className="text-xs font-bold text-[#526B5D]">กำลังตรวจสอบสถานะสมาชิก...</p>
              </div>
            ) : isAuthenticated && member && step !== 'success' ? (
              <div className="py-6 text-center space-y-5">
                <div className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#027A36] text-white ring-4 ring-[#E9F7EF] shadow-sm">
                  {activeDisplayAvatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeDisplayAvatar}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarBroken(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <IconUser className="w-8 h-8" />
                  )}
                </div>
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7EF] px-3 py-0.5 text-xs font-extrabold text-[#027A36]">
                    <IconCheck className="w-3.5 h-3.5" />
                    <span>เข้าสู่ระบบสมาชิกแล้ว</span>
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0C2918]">{member.name}</h2>
                  <p className="text-sm font-bold text-[#027A36]">
                    คะแนนสะสมปัจจุบัน: {member.currentPoints.toLocaleString('th-TH')} แต้ม
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    href={RETAIL_ROUTES.PRODUCTS}
                    className="rounded-full bg-[#027A36] hover:bg-[#025625] px-6 py-2.5 text-sm font-bold text-white transition"
                  >
                    เลือกชมสินค้า
                  </Link>
                  <Link
                    href={RETAIL_ROUTES.HOME}
                    className="rounded-full border border-[#D4E2DA] bg-white hover:bg-[#F4FAF6] px-6 py-2.5 text-sm font-bold text-[#0C2918] transition"
                  >
                    กลับหน้าแรก
                  </Link>
                </div>
              </div>
            ) : step === 'success' ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E9F7EF] text-[#027A36] ring-4 ring-[#04A148]/15">
                  <IconCheck className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0C2918]">
                  สมัครสมาชิกและเข้าสู่ระบบสำเร็จ!
                </h2>
                <p className="text-sm text-[#4A6254]">
                  กำลังพากลับไปยังหน้าเว็บไซต์เตือนใจพาณิชย์...
                </p>
                <Link
                  href={RETAIL_ROUTES.HOME}
                  className="inline-flex items-center justify-center rounded-full bg-[#027A36] hover:bg-[#025625] px-6 py-2.5 text-sm font-bold text-white transition"
                >
                  ไปหน้าแรกทันที
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Header & LINE Connection Status */}
                {hasLinePending ? (
                  <div className="rounded-2xl border border-[#04A148]/25 bg-[#EFF9F3] p-4 flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#06C755] text-white ring-2 ring-white shadow-xs">
                      {activeDisplayAvatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={activeDisplayAvatar}
                          alt="โปรไฟล์ LINE ของคุณ"
                          referrerPolicy="no-referrer"
                          onError={() => setAvatarBroken(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <IconCheck className="w-6 h-6" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#027A36]">
                        เชื่อมต่อบัญชี LINE สำเร็จ (ยังไม่พบข้อมูลสมาชิก)
                      </p>
                      <p className="text-xs text-[#3C5647] mt-0.5 leading-relaxed">
                        กรอกข้อมูลและยืนยัน OTP ด้านล่างเพื่อสมัครสมาชิก TJ Member และเข้าสู่ระบบบนหน้าเว็บทันที
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#0C2918]">
                        เข้าสู่ระบบ หรือ สมัครสมาชิก TJ Member
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-[#546B5E]">
                        หากมีบัญชีสมาชิกอยู่แล้ว กดเข้าสู่ระบบด้วย LINE เพื่อใช้งานต่อได้ทันที
                      </p>
                    </div>

                    <a
                      href={lineContinueHref}
                      className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.99] py-3.5 px-5 text-sm font-extrabold text-white shadow-sm transition"
                    >
                      <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
                      </svg>
                      <span>ดำเนินการต่อด้วย LINE (ล็อกอิน / สมัครอัตโนมัติ)</span>
                    </a>

                    <div className="relative flex items-center py-1">
                      <div className="flex-1 border-t border-[#E5EFE9]" />
                      <span className="px-3 text-xs font-bold text-[#6E8477]">
                        หรือ สมัครสมาชิกใหม่ด้วยเบอร์โทรศัพท์
                      </span>
                      <div className="flex-1 border-t border-[#E5EFE9]" />
                    </div>
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#F5C2C7] bg-[#FFF1F2] px-4 py-3 text-xs font-bold text-[#C81622]"
                  >
                    {errorMessage}
                  </div>
                )}

                {step === 'form' ? (
                  <form onSubmit={handleRequestOtp} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="retail-reg-name"
                          className="block text-xs font-extrabold text-[#193524]"
                        >
                          ชื่อ - นามสกุล <span className="text-[#E61E2A]">*</span>
                        </label>
                        <input
                          id="retail-reg-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="เช่น สมชาย ใจดี"
                          className="w-full rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] px-3.5 py-2.5 text-[16px] sm:text-sm font-medium text-[#0C2918] focus:border-[#04A148] focus:bg-white focus:outline-none transition"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="retail-reg-phone"
                          className="block text-xs font-extrabold text-[#193524]"
                        >
                          เบอร์โทรศัพท์มือถือ (รับ OTP) <span className="text-[#E61E2A]">*</span>
                        </label>
                        <input
                          id="retail-reg-phone"
                          type="tel"
                          required
                          inputMode="numeric"
                          autoComplete="tel"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="0812345678"
                          className="w-full rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] px-3.5 py-2.5 text-[16px] sm:text-sm font-medium text-[#0C2918] focus:border-[#04A148] focus:bg-white focus:outline-none transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="retail-reg-birthdate"
                          className="block text-xs font-extrabold text-[#193524]"
                        >
                          วันเกิด (รับสิทธิพิเศษเดือนเกิด)
                        </label>
                        <input
                          id="retail-reg-birthdate"
                          type="date"
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="w-full rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] px-3.5 py-2.5 text-[16px] sm:text-sm font-medium text-[#0C2918] focus:border-[#04A148] focus:bg-white focus:outline-none transition"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="retail-reg-branch"
                          className="block text-xs font-extrabold text-[#193524]"
                        >
                          สาขาที่ใช้บริการประจำ (ไม่บังคับ)
                        </label>
                        <select
                          id="retail-reg-branch"
                          value={homeBranchCode}
                          onChange={(e) => setHomeBranchCode(e.target.value)}
                          className="w-full rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] px-3.5 py-2.5 text-[16px] sm:text-sm font-medium text-[#0C2918] focus:border-[#04A148] focus:bg-white focus:outline-none transition"
                        >
                          <option value="">-- เลือกสาขาเตือนใจ --</option>
                          {ACTIVE_BRANCHES.map((branch) => (
                            <option key={branch.id} value={branch.branchCode}>
                              {branch.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.99] py-3.5 px-5 text-sm font-extrabold text-white shadow-sm transition disabled:opacity-60"
                    >
                      <IconPhone className="w-4 h-4" />
                      <span>
                        {isSubmitting
                          ? 'กำลังส่งรหัส OTP...'
                          : hasLinePending
                            ? 'ขอรหัส OTP เพื่อผูกบัญชี LINE และสมัครสมาชิก'
                            : 'ขอรหัส OTP เพื่อสมัครสมาชิก'}
                      </span>
                    </button>

                    <p className="text-center text-[11px] text-[#5B7465] leading-relaxed">
                      การดำเนินการสมัครสมาชิกถือว่าคุณรับทราบและยอมรับ{' '}
                      <Link
                        href={RETAIL_ROUTES.TERMS}
                        className="font-bold text-[#027A36] hover:underline"
                      >
                        ข้อกำหนดการใช้งาน
                      </Link>{' '}
                      และ{' '}
                      <Link
                        href={RETAIL_ROUTES.PRIVACY}
                        className="font-bold text-[#027A36] hover:underline"
                      >
                        นโยบายความเป็นส่วนตัว (PDPA)
                      </Link>
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handleCompleteRegistration} className="space-y-4">
                    <div className="rounded-2xl bg-[#F4FAF6] border border-[#DCECE2] p-4 space-y-1">
                      <p className="text-xs font-extrabold text-[#027A36]">
                        ส่งรหัส OTP 6 หลักไปยังเบอร์ {phone} แล้ว
                      </p>
                      <p className="text-xs text-[#4A6254]">
                        กรุณากรอกรหัสยืนยันที่ได้รับทาง SMS เพื่อเปิดใช้งานบัญชีสมาชิก
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="retail-reg-otp"
                        className="block text-xs font-extrabold text-[#193524]"
                      >
                        รหัส OTP 6 หลัก <span className="text-[#E61E2A]">*</span>
                      </label>
                      <input
                        id="retail-reg-otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="000000"
                        className="w-full rounded-xl border border-[#D4E2DA] bg-[#FAFDFB] px-4 py-3 text-center text-2xl font-black tracking-[0.45em] text-[#0C2918] focus:border-[#04A148] focus:bg-white focus:outline-none transition"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setStep('form');
                          setErrorMessage('');
                        }}
                        className="font-bold text-[#526B5D] hover:text-[#0C2918]"
                      >
                        ← แก้ไขข้อมูล
                      </button>

                      <button
                        type="button"
                        disabled={cooldown > 0 || isSubmitting}
                        onClick={() => void handleRequestOtp()}
                        className="font-extrabold text-[#027A36] hover:underline disabled:text-[#8A9D92] disabled:no-underline"
                      >
                        {cooldown > 0 ? `ขอรหัส OTP ใหม่ (${cooldown} วิ)` : 'ขอรหัส OTP อีกครั้ง'}
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || otp.length !== 6}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.99] py-3.5 px-5 text-sm font-extrabold text-white shadow-sm transition disabled:opacity-60"
                    >
                      <IconCheck className="w-4 h-4" />
                      <span>{isSubmitting ? 'กำลังยืนยันและสร้างบัญชี...' : 'ยืนยัน OTP และสมัครสมาชิก'}</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

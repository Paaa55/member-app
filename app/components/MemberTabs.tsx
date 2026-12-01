/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Member } from '../types/member';
import {
  COUPON_ITEMS,
  CouponItem,
  NOTIFICATION_ITEMS,
  PURCHASE_HISTORY_ITEMS,
  PurchaseHistoryItem,
  REDEEM_REWARDS,
} from '../data/memberCatalog';
import {
  formatDisplayPhone,
  formatMemberCode,
  formatThaiDate,
  getMemberBarcodePhone,
  getMemberTier,
} from '../utils/formatters';
import CouponSection from './CouponSection';
import MembershipCard from './MembershipCard';
import ReceiptDetailModal from './ReceiptDetailModal';
import TuenjaiCardBackground from './TuenjaiCardBackground';
import {
  IconArrowLeft,
  IconBarcode,
  IconBell,
  IconCalendar,
  IconCheck,
  IconChevronRight,
  IconClose,
  IconCoins,
  IconCrown,
  IconEdit,
  IconIdCard,
  IconLock,
  IconPhone,
  IconRefresh,
  IconTag,
  IconTicket,
  IconUser,
} from './Icons';

export function CouponsTabView({
  onSelectCoupon,
}: {
  onSelectCoupon: (coupon: CouponItem) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-0.5">
        <div>
          <h2 className="text-base font-extrabold text-[#0C2918]">คูปองของฉัน</h2>
          <p className="text-xs text-gray-500">แตะที่คูปองเพื่อเปิดภาพพร้อมบาร์โค้ดสแกน</p>
        </div>
        <span className="rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-3 py-1 text-xs font-extrabold text-[#C81622]">
          {COUPON_ITEMS.length} ใบ
        </span>
      </div>

      <CouponSection onSelectCoupon={onSelectCoupon} showHeader={false} />
    </div>
  );
}

export function PointsTabView({ member }: { member: Member }) {
  const [redeemedId, setRedeemedId] = useState<string | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<PurchaseHistoryItem | null>(null);

  return (
    <div className="space-y-4">
      {/* Points Hero (Exact same background as Home Membership Card) */}
      <div className="rounded-[20px] tj-card-shadow p-5 text-white relative overflow-hidden border border-white/25">
        <TuenjaiCardBackground />
        <div className="relative">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-white/95">คะแนนสะสมปัจจุบัน</p>
            <span className="rounded-full bg-[#013B19]/50 border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FFF7C2]">
              25 บาท = 1 แต้ม
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-4xl font-black text-[#FFF08A] tabular-nums">
              {member.currentPoints.toLocaleString()}
            </span>
            <span className="text-sm font-bold text-white/95">แต้ม</span>
          </div>
          <p className="text-xs text-emerald-100/95 mt-2">
            เทียบเท่าส่วนลดเงินสด {(member.currentPoints * 0.1).toFixed(0)} บาท
          </p>
        </div>
      </div>

      {/* Redeem Rewards (with reward illustrations) */}
      <section>
        <h3 className="text-xs font-extrabold text-[#0C2918] mb-2.5 px-0.5">แลกของรางวัลด้วยคะแนน</h3>
        <div className="space-y-2.5">
          {REDEEM_REWARDS.map((reward) => {
            const canRedeem = member.currentPoints >= reward.pointsCost;
            const isDone = redeemedId === reward.id;
            return (
              <div
                key={reward.id}
                className="rounded-[20px] bg-white p-2.5 tj-surface-shadow border border-[#04A148]/12 flex items-center gap-3"
              >
                <img
                  src={reward.image}
                  alt={reward.title}
                  className="h-[74px] w-[74px] shrink-0 rounded-[14px] object-cover shadow-xs"
                />
                <div className="flex-1 min-w-0 py-0.5">
                  <span className="inline-block rounded-full bg-[#E9F7EF] px-2 py-0.5 text-[10px] font-bold text-[#027A36] leading-none">
                    {reward.tag}
                  </span>
                  <h4 className="text-xs font-extrabold text-[#0C2918] mt-1 truncate leading-tight">
                    {reward.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1 leading-tight">
                    {reward.desc}
                  </p>
                  <p className="text-xs font-extrabold text-[#027A36] mt-1 leading-none">
                    {reward.pointsCost.toLocaleString()} แต้ม
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!canRedeem || isDone}
                  onClick={() => setRedeemedId(reward.id)}
                  className="shrink-0 mr-0.5 rounded-xl bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-200 disabled:text-gray-500 text-white px-3.5 py-2 text-xs font-bold transition active:scale-95"
                >
                  {isDone ? 'แลกแล้ว' : canRedeem ? 'แลกแต้ม' : 'แต้มไม่พอ'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Point Activity (Tappable to open itemized receipt) */}
      <section>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h3 className="text-xs font-extrabold text-[#0C2918]">ประวัติการซื้อและการได้รับแต้ม</h3>
          <span className="text-[11px] text-gray-500">แตะเพื่อดูบิล</span>
        </div>
        <div className="rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/10 divide-y divide-gray-100 overflow-hidden">
          {PURCHASE_HISTORY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedReceipt(item)}
              className="w-full p-3.5 flex items-center justify-between gap-2 text-left hover:bg-[#F5FBF7] active:bg-[#EAF6EE] transition"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0C2918] truncate">{item.branch}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {item.date} · {item.itemsCount}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="text-right">
                  <span className="text-xs font-extrabold text-[#027A36]">{item.pointsEarned}</span>
                  <p className="text-[11px] text-gray-500">{item.amount}</p>
                </div>
                <IconChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <ReceiptDetailModal
        receipt={selectedReceipt}
        onClose={() => setSelectedReceipt(null)}
      />
    </div>
  );
}

export function NotificationsTabView({
  readIds,
  onMarkRead,
  onOpenCoupons,
}: {
  readIds: string[];
  onMarkRead: (id: string) => void;
  onOpenCoupons: () => void;
}) {
  return (
    <div className="space-y-3">
      <div className="px-0.5">
        <h2 className="text-base font-extrabold text-[#0C2918]">แจ้งเตือน</h2>
        <p className="text-xs text-gray-500">ข่าวสารโปรโมชั่น คูปอง และคะแนนสะสมของคุณ</p>
      </div>

      <div className="space-y-2.5">
        {NOTIFICATION_ITEMS.map((item) => {
          const isUnread = item.unread && !readIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onMarkRead(item.id);
                if (item.category === 'coupon') onOpenCoupons();
              }}
              className={`w-full text-left rounded-[20px] p-4 tj-surface-shadow border transition active:scale-[0.99] flex items-start gap-3 ${
                isUnread
                  ? 'bg-[#F3FBF6] border-[#04A148]/25'
                  : 'bg-white border-[#04A148]/10'
              }`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white ${
                  item.category === 'coupon'
                    ? 'bg-gradient-to-br from-[#FF3B47] to-[#D91620] shadow-[0_5px_12px_rgba(230,30,42,0.28)]'
                    : item.category === 'points'
                      ? 'bg-gradient-to-br from-[#FFB020] to-[#EA580C] shadow-[0_5px_12px_rgba(234,88,12,0.28)]'
                      : 'bg-gradient-to-br from-[#06B853] to-[#027A36] shadow-[0_5px_12px_rgba(4,161,72,0.28)]'
                }`}
              >
                {item.category === 'coupon' && <IconTicket className="w-5 h-5" />}
                {item.category === 'points' && <IconCoins className="w-5 h-5" />}
                {item.category === 'promo' && <IconTag className="w-5 h-5" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-extrabold text-[#0C2918] leading-snug">
                    {item.title}
                  </h3>
                  {isUnread && (
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#E61E2A] shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">{item.body}</p>
                <p className="text-[10px] text-gray-400 font-semibold mt-1.5 flex items-center gap-1">
                  <IconBell className="w-3 h-3" />
                  <span>{item.time}</span>
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProfileTabView({
  member,
  linePictureUrl,
  lineDisplayName,
  onOpenScanner,
  onRefresh,
  onUpdateMemberName,
  isRefreshing,
}: {
  member: Member;
  linePictureUrl?: string;
  lineDisplayName?: string;
  onOpenScanner: () => void;
  onRefresh: () => void;
  onUpdateMemberName: (newName: string) => Promise<void>;
  isRefreshing: boolean;
}) {
  const [showMemberInfo, setShowMemberInfo] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState(member.name);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const tier = getMemberTier(member.currentPoints);
  const barcodePhone = getMemberBarcodePhone(member.phone);
  const formattedPhone = barcodePhone ? formatDisplayPhone(barcodePhone) : null;
  const formattedBirthDate = member.birthDate ? formatThaiDate(member.birthDate) : 'ยังไม่ได้ระบุ';
  const displayMemberCode = formatMemberCode(member.memberCode, member.id);
  const formattedCreatedDate = formatThaiDate(member.createdAt);

  const openEditModal = () => {
    setEditName(member.name);
    setSaveError('');
    setIsEditOpen(true);
  };

  useEffect(() => {
    if (!isEditOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) setIsEditOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEditOpen, isSaving]);

  const handleSaveName = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = editName.trim();
    if (!trimmed) {
      setSaveError('กรุณาระบุชื่อ - นามสกุล');
      return;
    }

    setIsSaving(true);
    setSaveError('');
    try {
      await onUpdateMemberName(trimmed);
      setIsEditOpen(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2600);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'ไม่สามารถบันทึกชื่อได้ กรุณาลองใหม่');
    } finally {
      setIsSaving(false);
    }
  };

  const editProfileModal = isEditOpen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="แก้ไขโปรไฟล์"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/75 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
      onClick={() => {
        if (!isSaving) setIsEditOpen(false);
      }}
    >
      <form
        onSubmit={handleSaveName}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden"
      >
        {/* Fixed Header */}
        <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7] to-[#7E22CE] text-white">
              <IconEdit className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#0C2918]">แก้ไขโปรไฟล์</h3>
              <p className="text-[11px] text-gray-500">สามารถแก้ไขชื่อสมาชิกได้เท่านั้น</p>
            </div>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={() => setIsEditOpen(false)}
            aria-label="ปิดหน้าต่างแก้ไขโปรไฟล์"
            className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
          {saveError && (
            <div className="rounded-xl bg-[#FFF1F2] border border-[#E61E2A]/25 px-3.5 py-2.5 text-xs font-semibold text-[#C81622]">
              {saveError}
            </div>
          )}

          {/* Editable: Member Name (16px font prevents iOS Safari / LINE WebView auto-zoom on focus) */}
          <div>
            <label
              htmlFor="edit-member-name"
              className="text-xs font-bold text-[#143020] mb-1.5 flex items-center gap-1.5"
            >
              <IconUser className="w-3.5 h-3.5 text-[#04A148]" />
              <span>ชื่อ - นามสกุล</span>
              <span className="text-[#E61E2A]">*</span>
            </label>
            <input
              id="edit-member-name"
              type="text"
              required
              maxLength={80}
              value={editName}
              onChange={(e) => {
                setEditName(e.target.value);
                setSaveError('');
              }}
              placeholder="ระบุชื่อและนามสกุล"
              className="w-full text-[16px] leading-normal font-semibold text-[#0C2918] border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 bg-[#F9FBFA] transition"
            />
          </div>

          {/* Read-only: Birthday */}
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <IconCalendar className="w-3.5 h-3.5 text-gray-400" />
                <span>วันเกิดสมาชิก</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400">
                <IconLock className="w-3 h-3" />
                แก้ไขไม่ได้
              </span>
            </label>
            <div className="w-full text-sm font-semibold text-gray-500 border border-gray-200/80 rounded-xl px-3.5 py-3 bg-gray-100/80 select-none">
              {formattedBirthDate}
            </div>
          </div>

          {/* Read-only: Phone */}
          {formattedPhone && (
            <div>
              <label className="text-xs font-bold text-gray-500 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <IconPhone className="w-3.5 h-3.5 text-gray-400" />
                  <span>เบอร์โทรศัพท์สมาชิก</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400">
                  <IconLock className="w-3 h-3" />
                  แก้ไขไม่ได้
                </span>
              </label>
              <div className="w-full text-sm font-mono font-semibold text-gray-500 border border-gray-200/80 rounded-xl px-3.5 py-3 bg-gray-100/80 select-none">
                {formattedPhone}
              </div>
            </div>
          )}

          <p className="text-[11px] text-gray-500 leading-relaxed">
            หากต้องการเปลี่ยนแปลงวันเกิดหรือเบอร์โทรศัพท์ กรุณาติดต่อพนักงานที่จุดบริการลูกค้าเตือนใจทุกสาขา
          </p>
        </div>

        {/* Fixed Footer */}
        <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white flex gap-2.5">
          <button
            type="button"
            disabled={isSaving}
            onClick={() => setIsEditOpen(false)}
            className="flex-1 rounded-2xl bg-[#EDF5F0] py-3 text-xs font-bold text-[#0C2918] hover:bg-[#DFECE4] transition"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={isSaving || !editName.trim() || editName.trim() === member.name}
            className="flex-[1.5] rounded-2xl bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white py-3 text-xs font-bold shadow-sm transition active:scale-[0.98]"
          >
            {isSaving ? 'กำลังบันทึก...' : 'บันทึกชื่อใหม่'}
          </button>
        </div>
      </form>
    </div>
  ) : null;

  // Drill-down view: ข้อมูลสมาชิก (includes full Member Card + Details with Birthday)
  if (showMemberInfo) {
    return (
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowMemberInfo(false)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36] hover:text-[#025625] py-1 px-2 -ml-2 rounded-xl hover:bg-[#E9F7EF] transition"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>กลับหน้าโปรไฟล์</span>
          </button>

          <button
            type="button"
            onClick={openEditModal}
            className="inline-flex items-center gap-1 rounded-full bg-[#E9F7EF] px-3 py-1 text-xs font-bold text-[#027A36] hover:bg-[#DAF2E4] transition"
          >
            <IconEdit className="w-3.5 h-3.5" />
            <span>แก้ไขชื่อ</span>
          </button>
        </div>

        {saveSuccess && (
          <div className="rounded-2xl bg-[#E9F7EF] border border-[#04A148]/25 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#027A36]">
            <IconCheck className="w-4 h-4 shrink-0" />
            <span>อัปเดตชื่อสมาชิกเรียบร้อยแล้ว</span>
          </div>
        )}

        {/* Member Card inside Member Info */}
        <MembershipCard
          member={member}
          linePictureUrl={linePictureUrl}
          lineDisplayName={lineDisplayName}
          onExpandScanner={onOpenScanner}
        />

        {/* Official Membership Details Table */}
        <section className="rounded-[20px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
          <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
            <h2 className="text-sm font-extrabold text-[#0C2918] flex items-center gap-2">
              <span className="h-4 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
              <span>ข้อมูลสมาชิก</span>
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[10px] font-bold text-[#027A36]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#04A148]" />
              {member.status === 'ACTIVE' ? 'สถานะปกติ' : member.status}
            </span>
          </div>

          <dl className="mt-2 divide-y divide-gray-100 text-xs">
            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">ชื่อสมาชิก</dt>
              <dd className="font-bold text-[#0C2918]">{member.name}</dd>
            </div>

            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">วันเกิด</dt>
              <dd className="font-semibold text-[#183524]">{formattedBirthDate}</dd>
            </div>

            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">ระดับสมาชิก</dt>
              <dd className="inline-flex items-center gap-1 font-bold text-amber-700">
                <IconCrown className="w-3.5 h-3.5 text-amber-500" />
                <span>{tier.name}</span>
              </dd>
            </div>

            {formattedPhone && (
              <div className="flex items-center justify-between py-3">
                <dt className="text-gray-500">เบอร์โทรศัพท์สมาชิก</dt>
                <dd className="font-mono font-bold text-[#027A36] tracking-wider">
                  {formattedPhone}
                </dd>
              </div>
            )}

            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">รหัสอ้างอิงสมาชิก</dt>
              <dd className="font-mono font-semibold text-[#183524] tracking-wider">
                {displayMemberCode}
              </dd>
            </div>

            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">วันที่สมัครสมาชิก</dt>
              <dd className="font-semibold text-[#183524]">{formattedCreatedDate}</dd>
            </div>

            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">สาขาหลัก</dt>
              <dd className="font-semibold text-[#183524]">
                {member.homeBranchCode || 'สาขาสำนักงานใหญ่ (HQ)'}
              </dd>
            </div>

            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">ช่องทางเชื่อมต่อ</dt>
              <dd className="inline-flex items-center gap-1.5 font-bold text-[#049940]">
                <svg className="w-3.5 h-3.5 fill-[#06C755]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
                </svg>
                LINE MINI App
              </dd>
            </div>
          </dl>
        </section>

        {editProfileModal}
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      {saveSuccess && (
        <div className="rounded-2xl bg-[#E9F7EF] border border-[#04A148]/25 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#027A36]">
          <IconCheck className="w-4 h-4 shrink-0" />
          <span>อัปเดตชื่อสมาชิกเรียบร้อยแล้ว</span>
        </div>
      )}

      {/* Redesigned Profile Header Card */}
      <section className="overflow-hidden rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/14">
        {/* Top Lush Emerald Banner with Tier Pill + Edit Button */}
        <div className="relative h-22 px-4 pt-3.5 flex items-start justify-between overflow-hidden">
          <TuenjaiCardBackground />

          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-[#013B19]/55 border border-[#FFF08A]/50 px-3 py-1 text-[11px] font-extrabold text-[#FFF7C2] backdrop-blur-md">
            <IconCrown className="w-3.5 h-3.5 text-[#FFF08A]" />
            <span>{tier.name}</span>
          </span>

          <button
            type="button"
            onClick={openEditModal}
            aria-label="แก้ไขชื่อโปรไฟล์"
            className="relative inline-flex items-center gap-1 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md active:scale-95 transition"
          >
            <IconEdit className="w-3 h-3" />
            <span>แก้ไข</span>
          </button>
        </div>

        {/* Overlapping Avatar + Member Summary */}
        <div className="px-5 pb-5 text-center">
          <div className="-mt-9 mb-2.5 flex justify-center relative z-10">
            {linePictureUrl ? (
              <img
                src={linePictureUrl}
                alt={member.name}
                className="h-18 w-18 rounded-full object-cover ring-4 ring-white shadow-md bg-white"
              />
            ) : (
              <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[#04A148] text-white font-extrabold text-2xl ring-4 ring-white shadow-md">
                {member.name.charAt(0) || 'ต'}
              </div>
            )}
          </div>

          <h2 className="text-lg font-extrabold text-[#0C2918] tracking-tight truncate">
            {member.name}
          </h2>
          <p className="text-xs font-medium text-gray-500 mt-0.5 font-mono">
            {formattedPhone ? formattedPhone : tier.nameTh}
          </p>

          {/* 2-Column Compact Highlights: Points + Birthday */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
            <div className="rounded-2xl bg-[#F4FBF6] border border-[#04A148]/14 px-3.5 py-2.5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-xs">
                <IconCoins className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-gray-500 leading-tight">คะแนนสะสม</p>
                <p className="text-sm font-black text-[#0C2918] tabular-nums leading-tight mt-0.5 truncate">
                  {member.currentPoints.toLocaleString()}{' '}
                  <span className="text-[11px] font-bold text-[#027A36]">แต้ม</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4FBF6] border border-[#04A148]/14 px-3.5 py-2.5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B47] to-[#D91620] text-white shadow-xs">
                <IconCalendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-gray-500 leading-tight">วันเกิด</p>
                <p className="text-xs font-extrabold text-[#0C2918] leading-tight mt-0.5 truncate">
                  {formattedBirthDate}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Menu Items (Matching Home Sub-Menu Vibrant Gradient Icon Style) */}
      <div className="rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/12 divide-y divide-gray-100 overflow-hidden">
        {/* Tap to view Member Card & Details */}
        <button
          type="button"
          onClick={() => setShowMemberInfo(true)}
          className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F6FBF8] active:bg-[#EDF7F1] transition text-left"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#06B853] to-[#027A36] text-white shadow-[0_6px_14px_rgba(4,161,72,0.30)]">
              <IconIdCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#0C2918]">ข้อมูลสมาชิก</p>
              <p className="text-[11px] text-gray-500">ดูบัตรสมาชิก วันเกิด เบอร์โทร และสาขาหลัก</p>
            </div>
          </div>
          <IconChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
        </button>

        {/* Open Barcode Scanner */}
        <button
          type="button"
          onClick={onOpenScanner}
          className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F6FBF8] active:bg-[#EDF7F1] transition text-left"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-[0_6px_14px_rgba(234,88,12,0.28)]">
              <IconBarcode className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#0C2918]">แสดงบาร์โค้ดสมาชิก</p>
              <p className="text-[11px] text-gray-500">เปิดบาร์โค้ดเต็มจอสำหรับแคชเชียร์สแกน</p>
            </div>
          </div>
          <IconChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
        </button>

        {/* Refresh Member Data */}
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F6FBF8] active:bg-[#EDF7F1] transition text-left disabled:opacity-50"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#22A7F0] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.28)]">
              <div className={isRefreshing ? 'animate-spin' : ''}>
                <IconRefresh className="w-5 h-5" />
              </div>
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#0C2918]">อัปเดตข้อมูลสมาชิก</p>
              <p className="text-[11px] text-gray-500">
                {isRefreshing ? 'กำลังโหลดข้อมูลล่าสุด...' : 'ซิงก์คะแนนและข้อมูลบัตรล่าสุด'}
              </p>
            </div>
          </div>
          <IconChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
        </button>
      </div>

      {editProfileModal}
    </div>
  );
}

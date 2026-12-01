'use client';

import { useEffect, useState } from 'react';
import { Member } from '../types/member';
import { getMemberTier } from '../utils/formatters';
import {
  IconCoins,
  IconTicket,
  IconReceipt,
  IconCrown,
  IconClose,
  IconCheck,
} from './Icons';

interface QuickActionsProps {
  member: Member;
}

type ActionModalType = 'points' | 'coupons' | 'history' | 'benefits' | null;

export default function QuickActions({ member }: QuickActionsProps) {
  const [activeModal, setActiveModal] = useState<ActionModalType>(null);
  const tier = getMemberTier(member.currentPoints);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  const demoCoupons = [
    {
      id: 'CPN-01',
      title: 'ส่วนลด 50 บาท',
      desc: 'เมื่อซื้อสินค้าในเครือเตือนใจพาณิชย์ครบ 500 บาท',
      exp: '31 ธ.ค. 2026',
      tag: 'ยอดนิยม',
      code: 'TJ50OFF',
    },
    {
      id: 'CPN-02',
      title: 'ฟรี เครื่องดื่มกาแฟ 1 แก้ว',
      desc: 'รับสิทธิ์เครื่องดื่มฟรีที่มุมกาแฟทุกสาขา',
      exp: '15 ธ.ค. 2026',
      tag: 'สิทธิพิเศษ',
      code: 'TJCOFFEE',
    },
    {
      id: 'CPN-03',
      title: 'คะแนนสะสม x2 เท่า',
      desc: 'สำหรับการซื้อสินค้าแผนกของใช้ในครัวเรือน',
      exp: '31 ม.ค. 2027',
      tag: 'โบนัสแต้ม',
      code: 'TJDOUBLE',
    },
  ];

  const demoHistory = [
    {
      id: 'INV-2026-0891',
      date: '25 พ.ย. 2026, 14:32 น.',
      branch: 'สาขาสำนักงานใหญ่ (HQ)',
      amount: '580.00 บาท',
      pointsEarned: '+23 แต้ม',
      itemsCount: '4 รายการ',
    },
    {
      id: 'INV-2026-0744',
      date: '18 พ.ย. 2026, 11:15 น.',
      branch: 'สาขาตลาดสดเตือนใจ',
      amount: '1,240.00 บาท',
      pointsEarned: '+49 แต้ม',
      itemsCount: '8 รายการ',
    },
    {
      id: 'INV-2026-0610',
      date: '02 พ.ย. 2026, 17:50 น.',
      branch: 'สาขาสำนักงานใหญ่ (HQ)',
      amount: '320.00 บาท',
      pointsEarned: '+12 แต้ม',
      itemsCount: '2 รายการ',
    },
  ];

  return (
    <section aria-label="บริการและสิทธิประโยชน์" className="w-full mt-5">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
          <h3 className="text-xs font-extrabold text-[#0C2918] tracking-wide">
            บริการและสิทธิประโยชน์
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-[#027A36]">
          เมนูด่วน
        </span>
      </div>

      {/* 4 Action Buttons Grid */}
      <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
        {/* Action 1: My Points */}
        <button
          onClick={() => setActiveModal('points')}
          type="button"
          className="group flex flex-col items-center justify-center rounded-2xl bg-white p-3 tj-surface-shadow border border-[#04A148]/10 hover:border-[#04A148]/35 active:scale-[0.97] transition text-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 ring-1 ring-amber-200/70 group-hover:scale-105 transition">
            <IconCoins className="w-5 h-5" />
          </div>
          <span className="mt-2 text-xs font-bold text-[#102418] leading-tight">
            คะแนนสะสม
          </span>
          <span className="text-[10px] text-amber-800 font-bold mt-0.5 tabular-nums">
            {member.currentPoints.toLocaleString()} แต้ม
          </span>
        </button>

        {/* Action 2: Coupons (with Tuenjai Heart Red notification badge) */}
        <button
          onClick={() => setActiveModal('coupons')}
          type="button"
          className="group relative flex flex-col items-center justify-center rounded-2xl bg-white p-3 tj-surface-shadow border border-[#04A148]/10 hover:border-[#04A148]/35 active:scale-[0.97] transition text-center"
        >
          <span
            aria-label="มีคูปอง 3 ใบ"
            className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-[#E61E2A] text-[10px] font-extrabold text-white shadow-[0_3px_10px_rgba(230,30,42,0.38)] ring-2 ring-white"
          >
            3
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E9F7EF] text-[#027A36] ring-1 ring-[#04A148]/20 group-hover:scale-105 transition">
            <IconTicket className="w-5 h-5" />
          </div>
          <span className="mt-2 text-xs font-bold text-[#102418] leading-tight">
            คูปองของฉัน
          </span>
          <span className="text-[10px] text-[#027A36] font-bold mt-0.5">
            3 ใบพร้อมใช้
          </span>
        </button>

        {/* Action 3: Purchase History */}
        <button
          onClick={() => setActiveModal('history')}
          type="button"
          className="group flex flex-col items-center justify-center rounded-2xl bg-white p-3 tj-surface-shadow border border-[#04A148]/10 hover:border-[#04A148]/35 active:scale-[0.97] transition text-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700 ring-1 ring-sky-200/70 group-hover:scale-105 transition">
            <IconReceipt className="w-5 h-5" />
          </div>
          <span className="mt-2 text-xs font-bold text-[#102418] leading-tight">
            ประวัติซื้อ
          </span>
          <span className="text-[10px] text-gray-500 font-semibold mt-0.5">
            ใบเสร็จ
          </span>
        </button>

        {/* Action 4: Member Benefits */}
        <button
          onClick={() => setActiveModal('benefits')}
          type="button"
          className="group flex flex-col items-center justify-center rounded-2xl bg-white p-3 tj-surface-shadow border border-[#04A148]/10 hover:border-[#04A148]/35 active:scale-[0.97] transition text-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#C81622] ring-1 ring-[#E61E2A]/20 group-hover:scale-105 transition">
            <IconCrown className="w-5 h-5" />
          </div>
          <span className="mt-2 text-xs font-bold text-[#102418] leading-tight">
            สิทธิพิเศษ
          </span>
          <span className="text-[10px] text-[#C81622] font-bold mt-0.5">
            {tier.name.split(' ')[0]}
          </span>
        </button>
      </div>

      {/* Interactive Detail Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#081A10]/70 p-0 sm:p-4 backdrop-blur-sm transition-opacity"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] bg-white p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36]">
                  {activeModal === 'points' && <IconCoins className="w-5 h-5 text-amber-600" />}
                  {activeModal === 'coupons' && <IconTicket className="w-5 h-5 text-[#027A36]" />}
                  {activeModal === 'history' && <IconReceipt className="w-5 h-5 text-sky-700" />}
                  {activeModal === 'benefits' && <IconCrown className="w-5 h-5 text-[#C81622]" />}
                </div>
                <div>
                  <h4 className="font-bold text-[#0C2918] text-sm">
                    {activeModal === 'points' && 'คะแนนสะสมของฉัน'}
                    {activeModal === 'coupons' && 'คูปองและส่วนลดพิเศษ'}
                    {activeModal === 'history' && 'ประวัติการซื้อสินค้า'}
                    {activeModal === 'benefits' && 'สิทธิประโยชน์สมาชิก'}
                  </h4>
                  <span className="text-[11px] text-gray-500 font-medium">
                    ข้อมูลตัวอย่างสำหรับการสาธิต (Demo Preview)
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                type="button"
                aria-label="ปิดหน้าต่าง"
                className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body: Points Detail */}
            {activeModal === 'points' && (
              <div className="py-4 space-y-4">
                <div className="rounded-2xl tj-card-gradient p-5 text-white text-center shadow-md border border-white/20">
                  <p className="text-xs text-white/90 font-medium">คะแนนสะสมปัจจุบันของคุณ</p>
                  <p className="text-3xl font-black mt-1 text-[#FFE066] tabular-nums">
                    {member.currentPoints.toLocaleString()} แต้ม
                  </p>
                  <p className="text-xs text-white/95 mt-2 font-medium">
                    เทียบเท่าส่วนลดเงินสด {(member.currentPoints * 0.1).toFixed(0)} บาท
                  </p>
                </div>
                <div className="rounded-2xl border border-[#04A148]/15 bg-[#F6FBF8] p-3.5 space-y-2.5 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>เกณฑ์การสะสมแต้ม</span>
                    <span className="font-bold text-[#0C2918]">ยอดซื้อ 25 บาท = 1 คะแนน</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>คะแนนที่จะหมดอายุสิ้นปีนี้</span>
                    <span className="font-bold text-[#027A36]">0 แต้ม (ยังไม่มีแต้มหมดอายุ)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Body: Coupons List */}
            {activeModal === 'coupons' && (
              <div className="py-4 space-y-3">
                {demoCoupons.map((coupon) => (
                  <div
                    key={coupon.id}
                    className="rounded-2xl border border-[#04A148]/20 bg-[#F4FBF6] p-4 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold bg-[#FFF1F2] text-[#C81622] border border-[#E61E2A]/15 px-2.5 py-0.5 rounded-full">
                          {coupon.tag}
                        </span>
                        <h5 className="font-bold text-[#0C2918] text-sm mt-1.5">{coupon.title}</h5>
                        <p className="text-xs text-gray-600 mt-0.5">{coupon.desc}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#04A148]/15 flex items-center justify-between text-xs">
                      <span className="text-gray-500 text-[11px]">ใช้ได้ถึง {coupon.exp}</span>
                      <button
                        type="button"
                        onClick={() => alert(`คูปองโค้ด: ${coupon.code}`)}
                        className="rounded-xl bg-[#027A36] text-white px-3.5 py-1.5 text-xs font-bold hover:bg-[#025625] active:scale-95 transition shadow-sm"
                      >
                        กดรับสิทธิ์
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Modal Body: Purchase History */}
            {activeModal === 'history' && (
              <div className="py-4 space-y-3">
                {demoHistory.map((history) => (
                  <div key={history.id} className="rounded-2xl border border-gray-100 bg-[#F8FAF9] p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold text-[#0C2918]">{history.branch}</span>
                        <p className="text-[11px] text-gray-500 mt-0.5">{history.date}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-[#0C2918]">{history.amount}</span>
                        <p className="text-[11px] font-bold text-[#027A36]">{history.pointsEarned}</p>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-200/70 flex items-center justify-between text-[11px] text-gray-500">
                      <span>เลขที่ใบเสร็จ: {history.id}</span>
                      <span>{history.itemsCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Modal Body: Member Benefits */}
            {activeModal === 'benefits' && (
              <div className="py-4 space-y-3">
                <div className="rounded-2xl bg-[#FFF1F2] p-4 border border-[#E61E2A]/15 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#C81622] shadow-xs">
                    <IconCrown className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#7F1D1D] text-sm">สิทธิประโยชน์ {tier.name}</h5>
                    <p className="text-xs text-[#991B1B]">{tier.nameTh}</p>
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-[#183524]">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className="flex items-center gap-2.5 rounded-xl bg-[#F4FBF6] border border-[#04A148]/10 p-2.5">
                      <IconCheck className="w-4 h-4 text-[#04A148] shrink-0" />
                      <span className="font-medium">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Footer Close */}
            <div className="mt-4 pt-3 border-t border-gray-100 text-center">
              <button
                onClick={() => setActiveModal(null)}
                type="button"
                className="w-full rounded-xl bg-[#EDF5F0] py-3 text-xs font-bold text-[#0C2918] hover:bg-[#DFECE4] transition"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

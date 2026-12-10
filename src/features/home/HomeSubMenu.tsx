/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { Member } from '@/types/member';
import {
  MISSION_ITEMS,
  PURCHASE_HISTORY_ITEMS,
  PurchaseHistoryItem,
  REDEEM_REWARDS,
} from '@/data/memberCatalog';
import MissionCard from './MissionCard';
import ReceiptDetailModal from '@/features/points/ReceiptDetailModal';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import {
  IconTag,
  IconTarget,
  IconStore,
  IconReceipt,
  IconGift,
  IconClose,
  IconChevronRight,
} from '@/components/ui/Icons';

interface HomeSubMenuProps {
  member: Member;
  onOpenAllPromos: () => void;
  onOpenBranches: () => void;
}

type SubModalType = 'missions' | 'history' | 'redeem' | null;

export default function HomeSubMenu({
  member,
  onOpenAllPromos,
  onOpenBranches,
}: HomeSubMenuProps) {
  const [activeModal, setActiveModal] = useState<SubModalType>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<PurchaseHistoryItem | null>(null);
  const [redeemedId, setRedeemedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal || selectedReceipt) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal, selectedReceipt]);

  const items = [
    {
      id: 'promos',
      label: 'โปรโมชั่น',
      icon: IconTag,
      tileStyle:
        'bg-gradient-to-br from-[#FF3B47] to-[#D91620] text-white shadow-[0_6px_14px_rgba(230,30,42,0.32)]',
      onClick: onOpenAllPromos,
    },
    {
      id: 'missions',
      label: 'ภารกิจสะสม',
      icon: IconTarget,
      tileStyle:
        'bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-[0_6px_14px_rgba(234,88,12,0.30)]',
      onClick: () => setActiveModal('missions'),
    },
    {
      id: 'branches',
      label: 'เตือนใจใกล้ฉัน',
      icon: IconStore,
      tileStyle:
        'bg-gradient-to-br from-[#06B853] to-[#027A36] text-white shadow-[0_6px_14px_rgba(4,161,72,0.32)]',
      onClick: onOpenBranches,
    },
    {
      id: 'history',
      label: 'ประวัติการซื้อ',
      icon: IconReceipt,
      tileStyle:
        'bg-gradient-to-br from-[#22A7F0] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.30)]',
      onClick: () => setActiveModal('history'),
    },
    {
      id: 'redeem',
      label: 'แลกแต้ม',
      icon: IconGift,
      tileStyle:
        'bg-gradient-to-br from-[#A855F7] to-[#7E22CE] text-white shadow-[0_6px_14px_rgba(126,34,206,0.30)]',
      onClick: () => setActiveModal('redeem'),
    },
  ];

  return (
    <section aria-label="เมนูย่อย" className="w-full mt-4">
      <div className="rounded-[20px] bg-white px-2 py-3.5 tj-surface-shadow border border-[#04A148]/12">
        <div className="grid grid-cols-5 gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="group flex flex-col items-center text-center px-0.5 py-0.5 rounded-xl active:scale-95 transition"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl group-hover:scale-105 transition ${item.tileStyle}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="mt-2 text-[11px] font-extrabold text-[#0C2918] leading-tight tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Menu Detail Modal (Fixed Header + Scrollable Middle + Fixed Footer) */}
      {activeModal && !selectedReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/70 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[86dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed Modal Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${
                    activeModal === 'missions'
                      ? 'bg-gradient-to-br from-[#FFB020] to-[#EA580C]'
                      : activeModal === 'history'
                        ? 'bg-gradient-to-br from-[#22A7F0] to-[#0284C7]'
                        : 'bg-gradient-to-br from-[#A855F7] to-[#7E22CE]'
                  }`}
                >
                  {activeModal === 'missions' && <IconTarget className="w-5 h-5" />}
                  {activeModal === 'history' && <IconReceipt className="w-5 h-5" />}
                  {activeModal === 'redeem' && <IconGift className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-extrabold text-[#0C2918] text-sm">
                    {activeModal === 'missions' && 'ภารกิจสะสม'}
                    {activeModal === 'history' && 'ประวัติการซื้อ'}
                    {activeModal === 'redeem' && 'แลกแต้มสะสม'}
                  </h3>
                  {activeModal === 'history' && (
                    <p className="text-[11px] text-gray-500">แตะที่รายการเพื่อดูรายละเอียดบิล</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="ปิดหน้าต่าง"
                className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              {/* Missions (with icons & adaptive joint steppers) */}
              {activeModal === 'missions' && (
                <div className="space-y-3">
                  {MISSION_ITEMS.map((mission) => (
                    <MissionCard key={mission.id} mission={mission} />
                  ))}
                </div>
              )}

              {/* Purchase History (Upgraded Summary Hero + Rich Digital Receipt Cards) */}
              {activeModal === 'history' && (() => {
                const totalSpend = PURCHASE_HISTORY_ITEMS.reduce((sum, i) => sum + i.netTotal, 0);
                const totalPoints = PURCHASE_HISTORY_ITEMS.reduce(
                  (sum, i) => sum + i.pointsEarnedNum,
                  0,
                );
                const totalSavings = PURCHASE_HISTORY_ITEMS.reduce((sum, i) => sum + i.discount, 0);

                return (
                  <div className="space-y-3.5">
                    {/* Emerald Spending Summary Card */}
                    <div className="relative overflow-hidden rounded-[20px] tj-card-shadow p-4 text-white border border-white/20">
                      <TuenjaiCardBackground />
                      <div className="relative">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-semibold text-white/90">
                              ยอดช้อปสะสมล่าสุด
                            </p>
                            <p className="mt-0.5 text-2xl font-black text-[#FFF08A] tabular-nums">
                              {totalSpend.toLocaleString('th-TH', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}{' '}
                              <span className="text-xs font-bold text-white/90">บาท</span>
                            </p>
                          </div>
                          <span className="rounded-xl bg-[#013B19]/45 border border-white/20 px-2.5 py-1 text-[11px] font-bold text-white">
                            {PURCHASE_HISTORY_ITEMS.length} ใบเสร็จ
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <div className="rounded-xl bg-[#013B19]/35 border border-white/15 px-3 py-2 backdrop-blur-xs">
                            <p className="text-[10px] font-medium text-emerald-100/90">
                              คะแนนที่ได้รับรวม
                            </p>
                            <p className="mt-0.5 text-sm font-extrabold text-[#FFF08A] tabular-nums">
                              +{totalPoints.toLocaleString()} แต้ม
                            </p>
                          </div>
                          <div className="rounded-xl bg-[#013B19]/35 border border-white/15 px-3 py-2 backdrop-blur-xs">
                            <p className="text-[10px] font-medium text-emerald-100/90">
                              ประหยัดจากส่วนลด
                            </p>
                            <p className="mt-0.5 text-sm font-extrabold text-white tabular-nums">
                              {totalSavings.toLocaleString()} บาท
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section Label */}
                    <div className="flex items-center justify-between px-0.5">
                      <span className="text-xs font-extrabold text-[#0C2918]">
                        รายการบิลล่าสุด
                      </span>
                      <span className="text-[11px] text-gray-500">แตะเพื่อเปิดใบเสร็จ</span>
                    </div>

                    {/* Digital Bill Cards */}
                    <div className="space-y-2.5">
                      {PURCHASE_HISTORY_ITEMS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedReceipt(item)}
                          className="group w-full text-left rounded-[20px] border border-[#04A148]/16 bg-white hover:border-[#04A148]/40 hover:bg-[#FAFDFA] active:scale-[0.99] p-3.5 tj-surface-shadow transition"
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36] border border-[#04A148]/12">
                              <IconReceipt className="w-5 h-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <span className="block text-xs font-extrabold text-[#0C2918] truncate">
                                    {item.branch}
                                  </span>
                                  <p className="text-[11px] text-gray-500 mt-0.5">{item.date}</p>
                                </div>

                                <div className="text-right shrink-0">
                                  <span className="text-sm font-black text-[#0C2918] tabular-nums">
                                    {item.amount}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] font-extrabold text-[#027A36]">
                                    {item.pointsEarned}
                                  </span>
                                </div>
                              </div>

                              {/* Item preview + payment chip */}
                              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                <span className="rounded-lg bg-[#F2F7F4] px-2 py-0.5 text-[10px] font-bold text-[#1D3B29]">
                                  {item.paymentMethod}
                                </span>
                                <span className="rounded-lg bg-[#F2F7F4] px-2 py-0.5 text-[10px] font-semibold text-gray-600">
                                  {item.itemsCount}
                                </span>
                                {item.discount > 0 && (
                                  <span className="rounded-lg bg-[#FFF1F2] px-2 py-0.5 text-[10px] font-bold text-[#C81622]">
                                    ลด {item.discount}฿
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Perforated Receipt Footer Row */}
                          <div className="mt-3 pt-2.5 border-t border-dashed border-[#04A148]/20 flex items-center justify-between text-[11px]">
                            <span className="font-mono text-[10px] font-semibold text-gray-500">
                              #{item.id}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-xl bg-[#E9F7EF] px-2.5 py-1 text-[11px] font-extrabold text-[#027A36] group-hover:bg-[#027A36] group-hover:text-white transition">
                              <span>ดูใบเสร็จ</span>
                              <IconChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Redeem Points (with promo-1 card bg & reward illustrations) */}
              {activeModal === 'redeem' && (
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-[20px] tj-card-shadow p-4 text-white border border-white/20">
                    <TuenjaiCardBackground />
                    <div className="relative flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-white/90">คะแนนสะสมปัจจุบัน</p>
                        <p className="text-2xl font-black text-[#FFF08A] tabular-nums mt-0.5">
                          {member.currentPoints.toLocaleString()} แต้ม
                        </p>
                      </div>
                      <span className="rounded-full bg-[#013B19]/50 border border-white/20 px-3 py-1 text-[11px] font-bold">
                        25฿ = 1 แต้ม
                      </span>
                    </div>
                  </div>

                  {REDEEM_REWARDS.map((reward) => {
                    const canRedeem = member.currentPoints >= reward.pointsCost;
                    const isDone = redeemedId === reward.id;
                    return (
                      <div
                        key={reward.id}
                        className="rounded-[20px] border border-[#04A148]/15 bg-[#F6FBF8] p-2.5 flex items-center gap-3"
                      >
                        <img
                          src={reward.image}
                          alt={reward.title}
                          className="h-[74px] w-[74px] shrink-0 rounded-[14px] object-cover shadow-xs"
                        />
                        <div className="flex-1 min-w-0 py-0.5">
                          <span className="inline-block rounded-full bg-[#FFF1F2] px-2 py-0.5 text-[10px] font-bold text-[#C81622] leading-none">
                            {reward.tag}
                          </span>
                          <h4 className="text-xs font-extrabold text-[#0C2918] mt-1 truncate leading-tight">
                            {reward.title}
                          </h4>
                          <p className="text-[11px] text-gray-600 mt-0.5 line-clamp-1 leading-tight">
                            {reward.desc}
                          </p>
                          <p className="text-xs font-extrabold text-[#027A36] mt-1 leading-none">
                            ใช้ {reward.pointsCost.toLocaleString()} แต้ม
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={!canRedeem || isDone}
                          onClick={() => setRedeemedId(reward.id)}
                          className="shrink-0 mr-0.5 rounded-xl bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-200 disabled:text-gray-500 text-white px-3 py-2 text-xs font-bold transition active:scale-95"
                        >
                          {isDone ? 'แลกแล้ว' : canRedeem ? 'แลกสิทธิ์' : 'แต้มไม่พอ'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Fixed Modal Footer */}
            <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-full rounded-xl bg-[#EDF5F0] py-3 text-xs font-bold text-[#0C2918] hover:bg-[#DFECE4] transition"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Itemized Receipt Detail Modal */}
      <ReceiptDetailModal
        receipt={selectedReceipt}
        onClose={() => {
          setSelectedReceipt(null);
          setActiveModal(null);
        }}
        onBack={() => setSelectedReceipt(null)}
      />
    </section>
  );
}

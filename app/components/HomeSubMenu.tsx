'use client';

import { useEffect, useState } from 'react';
import { Member } from '../types/member';
import {
  BRANCH_ITEMS,
  MISSION_ITEMS,
  PURCHASE_HISTORY_ITEMS,
  REDEEM_REWARDS,
} from '../data/memberCatalog';
import {
  IconTag,
  IconTarget,
  IconStore,
  IconReceipt,
  IconGift,
  IconClose,
  IconPin,
} from './Icons';

interface HomeSubMenuProps {
  member: Member;
  onOpenAllPromos: () => void;
}

type SubModalType = 'missions' | 'branches' | 'history' | 'redeem' | null;

export default function HomeSubMenu({ member, onOpenAllPromos }: HomeSubMenuProps) {
  const [activeModal, setActiveModal] = useState<SubModalType>(null);
  const [redeemedId, setRedeemedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  const items = [
    {
      id: 'promos',
      label: 'โปรโมชั่น',
      icon: IconTag,
      iconBg: 'bg-[#FFF1F2] text-[#C81622] ring-[#E61E2A]/15',
      onClick: onOpenAllPromos,
    },
    {
      id: 'missions',
      label: 'ภารกิจสะสม',
      icon: IconTarget,
      iconBg: 'bg-amber-50 text-amber-700 ring-amber-200/80',
      onClick: () => setActiveModal('missions'),
    },
    {
      id: 'branches',
      label: 'เตือนใจใกล้ฉัน',
      icon: IconStore,
      iconBg: 'bg-[#E9F7EF] text-[#027A36] ring-[#04A148]/20',
      onClick: () => setActiveModal('branches'),
    },
    {
      id: 'history',
      label: 'ประวัติการซื้อ',
      icon: IconReceipt,
      iconBg: 'bg-sky-50 text-sky-700 ring-sky-200/80',
      onClick: () => setActiveModal('history'),
    },
    {
      id: 'redeem',
      label: 'แลกแต้ม',
      icon: IconGift,
      iconBg: 'bg-purple-50 text-purple-700 ring-purple-200/80',
      onClick: () => setActiveModal('redeem'),
    },
  ];

  return (
    <section aria-label="เมนูย่อย" className="w-full mt-4">
      <div className="rounded-2xl bg-white px-2 py-3 tj-surface-shadow border border-[#04A148]/10">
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
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 group-hover:scale-105 transition ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="mt-1.5 text-[11px] font-bold text-[#143020] leading-tight tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Menu Detail Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/70 p-0 sm:p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] bg-white p-5 pb-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36]">
                  {activeModal === 'missions' && <IconTarget className="w-5 h-5 text-amber-600" />}
                  {activeModal === 'branches' && <IconStore className="w-5 h-5 text-[#027A36]" />}
                  {activeModal === 'history' && <IconReceipt className="w-5 h-5 text-sky-700" />}
                  {activeModal === 'redeem' && <IconGift className="w-5 h-5 text-purple-700" />}
                </div>
                <h3 className="font-extrabold text-[#0C2918] text-sm">
                  {activeModal === 'missions' && 'ภารกิจสะสม'}
                  {activeModal === 'branches' && 'เตือนใจใกล้ฉัน'}
                  {activeModal === 'history' && 'ประวัติการซื้อ'}
                  {activeModal === 'redeem' && 'แลกแต้มสะสม'}
                </h3>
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

            {/* Missions */}
            {activeModal === 'missions' && (
              <div className="py-4 space-y-3">
                {MISSION_ITEMS.map((mission) => {
                  const pct = Math.min(100, Math.round((mission.current / mission.target) * 100));
                  return (
                    <div
                      key={mission.id}
                      className="rounded-2xl border border-[#04A148]/15 bg-[#F6FBF8] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-extrabold text-[#0C2918]">{mission.title}</h4>
                          <p className="text-[11px] text-gray-600 mt-0.5">{mission.desc}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FFF1F2] border border-[#E61E2A]/15 px-2.5 py-0.5 text-[10px] font-extrabold text-[#C81622]">
                          {mission.reward}
                        </span>
                      </div>
                      <div className="mt-3">
                        <div className="flex justify-between text-[11px] font-semibold mb-1">
                          <span className="text-gray-600">
                            คืบหน้า {mission.current.toLocaleString()} / {mission.target.toLocaleString()} {mission.unit}
                          </span>
                          <span className="text-[#027A36] font-bold">{pct}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-[#DCEFE3] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#04A148] transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Nearby Branches */}
            {activeModal === 'branches' && (
              <div className="py-4 space-y-2.5">
                {BRANCH_ITEMS.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-2xl border border-[#04A148]/15 bg-[#F8FCF9] p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36] mt-0.5">
                        <IconPin className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-extrabold text-[#0C2918]">{branch.name}</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5">{branch.address}</p>
                        <p className="text-[11px] text-[#027A36] font-semibold mt-1">
                          เปิดบริการ {branch.hours}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white border border-[#04A148]/20 px-2.5 py-1 text-[10px] font-bold text-[#027A36]">
                      {branch.distance}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Purchase History */}
            {activeModal === 'history' && (
              <div className="py-4 space-y-2.5">
                {PURCHASE_HISTORY_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-gray-100 bg-[#F8FAF9] p-3.5"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold text-[#0C2918]">{item.branch}</span>
                        <p className="text-[11px] text-gray-500 mt-0.5">{item.date}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-[#0C2918]">{item.amount}</span>
                        <p className="text-[11px] font-bold text-[#027A36]">{item.pointsEarned}</p>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-200/70 flex items-center justify-between text-[11px] text-gray-500">
                      <span>ใบเสร็จ: {item.id}</span>
                      <span>{item.itemsCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Redeem Points */}
            {activeModal === 'redeem' && (
              <div className="py-4 space-y-3">
                <div className="rounded-2xl tj-card-gradient p-4 text-white flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-white/90">คะแนนที่แลกได้ตอนนี้</p>
                    <p className="text-2xl font-black text-[#FFE066] tabular-nums">
                      {member.currentPoints.toLocaleString()} แต้ม
                    </p>
                  </div>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
                    25฿ = 1 แต้ม
                  </span>
                </div>

                {REDEEM_REWARDS.map((reward) => {
                  const canRedeem = member.currentPoints >= reward.pointsCost;
                  const isDone = redeemedId === reward.id;
                  return (
                    <div
                      key={reward.id}
                      className="rounded-2xl border border-[#04A148]/15 bg-[#F6FBF8] p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-[#FFF1F2] px-2 py-0.5 text-[10px] font-bold text-[#C81622]">
                          {reward.tag}
                        </span>
                        <h4 className="text-xs font-extrabold text-[#0C2918] mt-1">{reward.title}</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5">{reward.desc}</p>
                        <p className="text-xs font-extrabold text-[#027A36] mt-1">
                          ใช้ {reward.pointsCost.toLocaleString()} แต้ม
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!canRedeem || isDone}
                        onClick={() => setRedeemedId(reward.id)}
                        className="shrink-0 rounded-xl bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-200 disabled:text-gray-500 text-white px-3.5 py-2 text-xs font-bold transition active:scale-95"
                      >
                        {isDone ? 'แลกแล้ว' : canRedeem ? 'แลกสิทธิ์' : 'แต้มไม่พอ'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="w-full rounded-xl bg-[#EDF5F0] py-3 text-xs font-bold text-[#0C2918] hover:bg-[#DFECE4] transition"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { Member } from '@/types/member';
import {
  PURCHASE_HISTORY_ITEMS,
  PurchaseHistoryItem,
  REDEEM_REWARDS,
} from '@/data/memberCatalog';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import { IconChevronRight } from '@/components/ui/Icons';
import ReceiptDetailModal from './ReceiptDetailModal';

interface PointsTabProps {
  member: Member;
}

export default function PointsTab({ member }: PointsTabProps) {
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

      {/* Redeem Rewards */}
      <section>
        <h3 className="text-xs font-extrabold text-[#0C2918] mb-2.5 px-0.5">
          แลกของรางวัลด้วยคะแนน
        </h3>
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

      {/* Recent Point Activity */}
      <section>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h3 className="text-xs font-extrabold text-[#0C2918]">
            ประวัติการซื้อและการได้รับแต้ม
          </h3>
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
                  <span className="text-xs font-extrabold text-[#027A36]">
                    {item.pointsEarned}
                  </span>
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

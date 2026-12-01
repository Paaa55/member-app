'use client';

import { NOTIFICATION_ITEMS } from '@/data/memberCatalog';
import { IconBell, IconCoins, IconTag, IconTicket } from '@/components/ui/Icons';

interface NotificationsTabProps {
  readIds: string[];
  onMarkRead: (id: string) => void;
  onOpenCoupons: () => void;
}

export default function NotificationsTab({
  readIds,
  onMarkRead,
  onOpenCoupons,
}: NotificationsTabProps) {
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

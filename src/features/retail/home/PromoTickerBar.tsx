'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MINIAPP_ROUTES, RETAIL_ROUTES } from '@/lib/routes';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';
import { useRetailHomeCms } from '@/features/retail/home/RetailHomeCmsProvider';
import { resolveCmsLink } from '@/services/cmsApi';

interface TickerItem {
  id: string;
  badge: string;
  text: string;
  href: string;
  isMiniApp?: boolean;
}

const TICKER_ITEMS: TickerItem[] = [
  {
    id: 't1',
    badge: 'NEW',
    text: 'แคตตาล็อกสินค้าเตือนใจหลากหลายราคา เริ่มต้น ฿20 คลิกดูรายละเอียดได้ทันที',
    href: RETAIL_ROUTES.PRODUCTS,
  },
  {
    id: 't2',
    badge: 'MEMBER',
    text: 'สมาชิก TJ Member ช้อปครบ 25 บาท รับ 1 แต้ม พร้อมคูปองส่วนลดพิเศษ',
    href: MINIAPP_ROUTES.ENTRY,
    isMiniApp: true,
  },
  {
    id: 't3',
    badge: 'WEEKLY DEAL',
    text: 'ช้อปประหยัดคู่บ้าน & ดีลหั่นราคาประจำสัปดาห์ อัปเดตทุกสาขาเตือนใจ',
    href: RETAIL_ROUTES.PROMOTIONS,
  },
  {
    id: 't4',
    badge: 'BRANCH',
    text: `ครอบคลุม ${TUENJAI_COMPANY_INFO.branchCount} สาขา ทั่ว ${TUENJAI_COMPANY_INFO.provinces.length} จังหวัดภาคใต้ ครบดี ถูกดี คู่ชุมชน`,
    href: RETAIL_ROUTES.BRANCHES,
  },
];

export default function PromoTickerBar() {
  const [isPaused, setIsPaused] = useState(false);
  const { blocks, isLoading } = useRetailHomeCms();

  const items = useMemo<TickerItem[]>(() => {
    const liveTickers = blocks.filter((b) => b.section === 'TICKER');
    if (liveTickers.length === 0) return TICKER_ITEMS;
    return liveTickers.map((b) => {
      const href = resolveCmsLink(b.linkUrl, RETAIL_ROUTES.PROMOTIONS);
      return {
        id: `cms-ticker-${b.id}`,
        badge: b.badge?.trim() || 'DEAL',
        text: b.title,
        href,
        isMiniApp: href.startsWith('/miniapp'),
      };
    });
  }, [blocks]);

  return (
    <div
      aria-label="แถบประกาศโปรโมชั่นและข่าวเด่น"
      className="bg-[#062E18] text-white border-b border-[#0E4A29] overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto flex items-center">
        {/* Left Fixed Brand Label */}
        <div className="hidden sm:flex items-center gap-2 bg-[#04A148] px-4 py-2 text-[11px] font-black tracking-wide uppercase text-white shrink-0 z-10 shadow-[4px_0_12px_rgba(0,0,0,0.2)]">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#FFF08A] opacity-75 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFF08A]" />
          </span>
          <span>LIVE DEALS</span>
        </div>

        {/* Scrolling Marquee Content */}
        <div className="flex-1 overflow-hidden py-2">
          {isLoading ? (
            <div aria-hidden="true" className="flex items-center gap-8 px-4 h-[20px]">
              <div className="h-3.5 w-64 rounded-full bg-white/15 animate-pulse shrink-0" />
              <div className="h-3.5 w-52 rounded-full bg-white/10 animate-pulse shrink-0 hidden sm:block" />
              <div className="h-3.5 w-60 rounded-full bg-white/15 animate-pulse shrink-0 hidden md:block" />
            </div>
          ) : (
            <div className="tj-marquee-track" data-paused={isPaused ? 'true' : 'false'}>
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1 ? true : undefined}
                  className="flex items-center gap-8 px-4 shrink-0"
                >
                  {items.map((item) => {
                    const content = (
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-50 hover:text-[#FFF08A] transition whitespace-nowrap">
                        <span className="rounded bg-[#FFF08A] px-1.5 py-0.5 text-[10px] font-black text-[#062E18]">
                          {item.badge}
                        </span>
                        <span>{item.text}</span>
                      </span>
                    );

                    if (item.isMiniApp) {
                      return (
                        <a
                          key={`${dupIndex}-${item.id}`}
                          href={item.href}
                          tabIndex={dupIndex === 1 ? -1 : undefined}
                        >
                          {content}
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={`${dupIndex}-${item.id}`}
                        href={item.href}
                        tabIndex={dupIndex === 1 ? -1 : undefined}
                      >
                        {content}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* WCAG 2.2.2 Accessible Pause/Play Control */}
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'เล่นแถบประกาศต่อ' : 'หยุดแถบประกาศชั่วคราว'}
          className="px-3 py-2 text-[11px] font-bold text-emerald-200 hover:text-white bg-[#052614] border-l border-white/10 shrink-0 transition"
        >
          {isPaused ? 'เล่นต่อ' : 'หยุดเลื่อน'}
        </button>
      </div>
    </div>
  );
}

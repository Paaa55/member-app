/* eslint-disable @next/next/no-img-element */
'use client';

import { Fragment } from 'react';
import { MissionItem } from '@/data/memberCatalog';
import { IconCheck, IconGift } from '@/components/ui/Icons';

function MissionBadgeIcon({ category }: { category: MissionItem['category'] }) {
  if (category === 'shopping') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#06B853] to-[#027A36] text-white shadow-[0_6px_14px_rgba(4,161,72,0.28)]">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 8h12l-1 12H7L6 8z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 8V6a3 3 0 016 0v2" />
        </svg>
      </div>
    );
  }

  if (category === 'fresh') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-[0_6px_14px_rgba(234,88,12,0.28)]">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16l-1.5 8.5a2 2 0 01-2 1.5h-9a2 2 0 01-2-1.5L4 11z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 11l3-6m5 6l-3-6M9 15v2m6-2v2" />
        </svg>
      </div>
    );
  }

  if (category === 'coffee') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D97706] to-[#92400E] text-white shadow-[0_6px_14px_rgba(146,64,14,0.28)]">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 10h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5v-5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11h2a2.5 2.5 0 010 5h-2M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5" />
        </svg>
      </div>
    );
  }

  // invite
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF3B47] to-[#D91620] text-white shadow-[0_6px_14px_rgba(230,30,42,0.28)]">
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11a4 4 0 10-8 0 4 4 0 008 0zM4 20a6 6 0 0112 0M19 8v6m3-3h-6" />
      </svg>
    </div>
  );
}

export default function MissionCard({ mission }: { mission: MissionItem }) {
  const safeTarget = Math.max(1, mission.target);
  const pct = Math.min(100, Math.round((mission.current / safeTarget) * 100));
  const useMultiJoints = safeTarget <= 5;
  const stepNumbers = useMultiJoints
    ? Array.from({ length: safeTarget }, (_, idx) => idx + 1)
    : [];

  return (
    <div className="rounded-[20px] border border-[#04A148]/15 bg-[#F6FBF8] p-4">
      {/* Top Info Row with Theme Icon or Uploaded Mission Image */}
      <div className="flex items-start gap-3">
        {mission.imageUrl ? (
          <img
            src={mission.imageUrl}
            alt={mission.title}
            className="h-12 w-12 shrink-0 rounded-2xl object-cover border border-[#04A148]/15 bg-white shadow-[0_6px_14px_rgba(4,161,72,0.16)]"
          />
        ) : (
          <MissionBadgeIcon category={mission.category} />
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-xs font-extrabold text-[#0C2918] leading-snug">
              {mission.title}
            </h4>
            <span className="shrink-0 rounded-full bg-[#FFF1F2] border border-[#E61E2A]/18 px-2.5 py-0.5 text-[10px] font-extrabold text-[#C81622]">
              {mission.reward}
            </span>
          </div>
          <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">{mission.desc}</p>
        </div>
      </div>

      {/* Progress Label */}
      <div className="mt-3.5 flex items-center justify-between text-[11px] font-semibold">
        <span className="text-gray-600">
          สะสมแล้ว{' '}
          <strong className="text-[#0C2918] font-extrabold tabular-nums">
            {mission.current.toLocaleString()}
          </strong>{' '}
          / {mission.target.toLocaleString()} {mission.unit}
        </span>
        <span className="text-[#027A36] font-extrabold tabular-nums">{pct}%</span>
      </div>

      {/* Adaptive Joint Progress UI */}
      {useMultiJoints ? (
        /* <= 5 items: Multi-node connected joints (ข้อต่อทีละขั้น) */
        <div
          className="mt-2.5 flex items-center"
          role="progressbar"
          aria-valuenow={mission.current}
          aria-valuemin={0}
          aria-valuemax={mission.target}
          aria-label={mission.title}
        >
          {mission.target === 1 ? (
            /* 1-step mission: Start Joint ──── Goal Reward Joint */
            <>
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#04A148] text-[10px] font-extrabold text-white shadow-xs">
                0
              </div>
              <div className="mx-1.5 h-2 flex-1 rounded-full bg-[#DCEFE3] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#027A36] to-[#04A148] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  mission.current >= 1
                    ? 'border-[#04A148] bg-[#04A148] text-white shadow-[0_2px_8px_rgba(4,161,72,0.3)]'
                    : 'border-[#04A148]/30 bg-white text-[#C81622]'
                }`}
              >
                {mission.current >= 1 ? (
                  <IconCheck className="w-3.5 h-3.5" />
                ) : (
                  <IconGift className="w-3.5 h-3.5" />
                )}
              </div>
            </>
          ) : (
            /* 2-5 steps: Step-by-step connected nodes */
            stepNumbers.map((step, index) => {
              const isCompleted = step <= mission.current;
              const isNext = step === mission.current + 1;
              const isFinal = step === mission.target;
              const connectorDone = step < mission.current;

              return (
                <Fragment key={step}>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold transition ${
                      isCompleted
                        ? 'bg-[#04A148] text-white shadow-[0_2px_8px_rgba(4,161,72,0.32)]'
                        : isFinal
                          ? 'border-2 border-[#E61E2A]/35 bg-[#FFF1F2] text-[#C81622]'
                          : isNext
                            ? 'border-2 border-[#04A148] bg-white text-[#027A36]'
                            : 'border border-[#04A148]/25 bg-white text-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <IconCheck className="w-3.5 h-3.5" />
                    ) : isFinal ? (
                      <IconGift className="w-3.5 h-3.5" />
                    ) : (
                      step
                    )}
                  </div>

                  {index < stepNumbers.length - 1 && (
                    <div className="mx-1 h-1.5 flex-1 rounded-full bg-[#DCEFE3] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          connectorDone
                            ? 'w-full bg-[#04A148]'
                            : isCompleted
                              ? 'w-1/2 bg-[#04A148]/60'
                              : 'w-0'
                        }`}
                      />
                    </div>
                  )}
                </Fragment>
              );
            })
          )}
        </div>
      ) : (
        /* > 5 items: Single continuous joint bar (ข้อต่อเดียว) */
        <div
          className="mt-2.5 flex items-center"
          role="progressbar"
          aria-valuenow={mission.current}
          aria-valuemin={0}
          aria-valuemax={mission.target}
          aria-label={mission.title}
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#04A148] ring-2 ring-[#04A148]/25"
          />
          <div className="mx-1 h-2.5 flex-1 rounded-full bg-[#DCEFE3] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#027A36] via-[#04A148] to-[#22C55E] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
              pct >= 100
                ? 'border-[#04A148] bg-[#04A148] text-white'
                : 'border-[#E61E2A]/35 bg-[#FFF1F2] text-[#C81622]'
            }`}
          >
            {pct >= 100 ? (
              <IconCheck className="w-3.5 h-3.5" />
            ) : (
              <IconGift className="w-3.5 h-3.5" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

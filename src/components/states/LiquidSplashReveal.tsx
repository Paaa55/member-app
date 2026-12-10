'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface LiquidSplashRevealProps {
  onComplete: () => void;
}

interface DropletSpec {
  angleDeg: number;
  distRatio: number;
  size: number;
  delayMs: number;
  durationMs: number;
}

const DROPLETS: DropletSpec[] = [
  { angleDeg: 28, distRatio: 0.42, size: 22, delayMs: 30, durationMs: 490 },
  { angleDeg: 58, distRatio: 0.54, size: 28, delayMs: 65, durationMs: 520 },
  { angleDeg: 82, distRatio: 0.46, size: 18, delayMs: 45, durationMs: 470 },
  { angleDeg: 44, distRatio: 0.34, size: 14, delayMs: 110, durationMs: 440 },
];

const APP_ICON_GREEN = '#04A148';
const BASE_SIZE = 40; // Exact 40x40px size of the Tuenjai icon in DashboardHeader
const MAIN_DURATION_MS = 640;

/**
 * 100% GPU-composited liquid reveal animation (locked 60/120fps on LINE WebView).
 * Uses hardware-accelerated `transform` and `opacity` via Web Animations API —
 * zero SVG filters and zero per-frame JS path recalculation.
 */
export default function LiquidSplashReveal({ onComplete }: LiquidSplashRevealProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const mainPoolRef = useRef<HTMLDivElement | null>(null);
  const trailingWaveRef = useRef<HTMLDivElement | null>(null);
  const sheenWaveRef = useRef<HTMLDivElement | null>(null);
  const dropletRefs = useRef<Array<HTMLDivElement | null>>([]);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const overlay = overlayRef.current;
      if (overlay) {
        overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 220,
          easing: 'ease-out',
          fill: 'forwards',
        });
      }
      const timer = window.setTimeout(onComplete, 240);
      return () => window.clearTimeout(timer);
    }

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Measure exact center & size of the Tuenjai icon in DashboardHeader
    const targetEl = document.querySelector('[data-tj-brand-icon="true"]');
    const rect = targetEl?.getBoundingClientRect();
    const tx = rect ? rect.left + rect.width / 2 : 36;
    const ty = rect ? rect.top + rect.height / 2 : 30;
    const iconSize = rect ? rect.width : BASE_SIZE;

    // Scale needed for a circle centered at (tx, ty) to cover all 4 viewport corners
    const maxRadius = Math.hypot(Math.max(tx, w - tx), Math.max(ty, h - ty)) * 1.06;
    const startScale = (maxRadius * 2) / iconSize;

    const animations: Animation[] = [];
    const timers: number[] = [];

    const placeAtTarget = (el: HTMLDivElement) => {
      el.style.width = `${iconSize}px`;
      el.style.height = `${iconSize}px`;
      el.style.left = `${tx - iconSize / 2}px`;
      el.style.top = `${ty - iconSize / 2}px`;
    };

    // 1. Main green water pool collapsing smoothly into the exact icon box (GPU transform only)
    if (mainPoolRef.current) {
      const pool = mainPoolRef.current;
      placeAtTarget(pool);
      pool.style.transform = `translate3d(0, 0, 0) scale(${startScale})`;

      animations.push(
        pool.animate(
          [
            { transform: `translate3d(0, 0, 0) scale(${startScale})` },
            { transform: 'translate3d(0, 0, 0) scale(1.06)', offset: 0.84 },
            { transform: 'translate3d(0, 0, 0) scale(0.92)' },
          ],
          {
            duration: MAIN_DURATION_MS,
            easing: 'cubic-bezier(0.68, 0, 0.22, 1)',
            fill: 'forwards',
          },
        ),
      );
    }

    // Remove solid fallback bg immediately once mainPoolRef is positioned at full-screen scale
    if (overlayRef.current) {
      overlayRef.current.style.backgroundColor = 'transparent';
    }

    // 2. Soft translucent trailing water wave (gives layered receding liquid edge)
    if (trailingWaveRef.current) {
      const wave = trailingWaveRef.current;
      placeAtTarget(wave);
      animations.push(
        wave.animate(
          [
            { transform: `translate3d(0, 0, 0) scale(${startScale * 1.04})`, opacity: 0.42 },
            { transform: 'translate3d(0, 0, 0) scale(1.2)', opacity: 0.28, offset: 0.72 },
            { transform: 'translate3d(0, 0, 0) scale(0.95)', opacity: 0 },
          ],
          {
            duration: MAIN_DURATION_MS + 90,
            delay: 35,
            easing: 'cubic-bezier(0.62, 0, 0.2, 1)',
            fill: 'forwards',
          },
        ),
      );
    }

    // 3. Subtle wet white sheen gliding inward on the liquid surface
    if (sheenWaveRef.current) {
      const sheen = sheenWaveRef.current;
      placeAtTarget(sheen);
      animations.push(
        sheen.animate(
          [
            { transform: `translate3d(0, 0, 0) scale(${startScale * 0.72})`, opacity: 0 },
            { transform: `translate3d(0, 0, 0) scale(${startScale * 0.36})`, opacity: 0.22, offset: 0.45 },
            { transform: 'translate3d(0, 0, 0) scale(0.9)', opacity: 0 },
          ],
          {
            duration: MAIN_DURATION_MS - 40,
            delay: 20,
            easing: 'cubic-bezier(0.55, 0, 0.2, 1)',
            fill: 'forwards',
          },
        ),
      );
    }

    // 4. Four glossy water droplets racing inward on the GPU compositor thread
    DROPLETS.forEach((drop, idx) => {
      const el = dropletRefs.current[idx];
      if (!el) return;

      const rad = (drop.angleDeg * Math.PI) / 180;
      const startX = tx + Math.cos(rad) * maxRadius * drop.distRatio;
      const startY = ty + Math.sin(rad) * maxRadius * drop.distRatio;
      const midAngle = rad + (idx % 2 === 0 ? 0.16 : -0.16);
      const midX = tx + Math.cos(midAngle) * maxRadius * drop.distRatio * 0.45;
      const midY = ty + Math.sin(midAngle) * maxRadius * drop.distRatio * 0.45;
      const rotDeg = (Math.atan2(ty - startY, tx - startX) * 180) / Math.PI;
      const half = drop.size / 2;

      el.style.width = `${drop.size}px`;
      el.style.height = `${drop.size}px`;

      animations.push(
        el.animate(
          [
            {
              transform: `translate3d(${startX - half}px, ${startY - half}px, 0) rotate(${rotDeg}deg) scale(0.35, 0.35)`,
              opacity: 0,
            },
            {
              transform: `translate3d(${midX - half}px, ${midY - half}px, 0) rotate(${rotDeg}deg) scale(1.25, 0.82)`,
              opacity: 0.95,
              offset: 0.48,
            },
            {
              transform: `translate3d(${tx - half}px, ${ty - half}px, 0) rotate(${rotDeg}deg) scale(0.5, 0.5)`,
              opacity: 0,
            },
          ],
          {
            duration: drop.durationMs,
            delay: drop.delayMs,
            easing: 'cubic-bezier(0.55, 0, 0.25, 1)',
            fill: 'forwards',
          },
        ),
      );
    });

    // 5. Center loading emblem glides swiftly toward the icon and dissolves
    if (badgeRef.current) {
      const dx = (tx - w / 2) * 0.55;
      const dy = (ty - h / 2) * 0.55;
      animations.push(
        badgeRef.current.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
            { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.52)`, opacity: 0 },
          ],
          {
            duration: 300,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            fill: 'forwards',
          },
        ),
      );
    }

    // 6. Trigger double water ripple & soft pop on the real brand icon right as water arrives
    timers.push(
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('tj:brand-icon-absorb'));
      }, MAIN_DURATION_MS - 110),
    );

    // 7. Gentle crossfade of the final 40x40 #04A148 rounded-xl square into the real icon
    if (overlayRef.current) {
      animations.push(
        overlayRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 180,
          delay: MAIN_DURATION_MS - 80,
          easing: 'ease-out',
          fill: 'forwards',
        }),
      );
    }

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, MAIN_DURATION_MS + 120),
    );

    return () => {
      animations.forEach((anim) => anim.cancel());
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ backgroundColor: APP_ICON_GREEN }}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden will-change-[opacity]"
    >
      {/* Trailing translucent emerald water rim */}
      <div
        ref={trailingWaveRef}
        style={{ backgroundColor: APP_ICON_GREEN, opacity: 0 }}
        className="fixed rounded-full will-change-transform"
      />

      {/* Main #04A148 liquid pool */}
      <div
        ref={mainPoolRef}
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #09B856 0%, #04A148 52%, #038C3F 100%)',
        }}
        className="fixed rounded-full will-change-transform"
      />

      {/* Glossy wet surface highlight */}
      <div
        ref={sheenWaveRef}
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85) 0%, rgba(167,243,208,0.28) 45%, rgba(255,255,255,0) 75%)',
          opacity: 0,
        }}
        className="fixed rounded-full will-change-transform"
      />

      {/* Glossy GPU water droplets */}
      {DROPLETS.map((_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            dropletRefs.current[idx] = el;
          }}
          style={{
            background:
              'radial-gradient(circle at 32% 30%, #6EE7B7 0%, #04A148 48%, #027A36 100%)',
            opacity: 0,
          }}
          className="fixed top-0 left-0 rounded-full will-change-transform"
        />
      ))}

      {/* Center brand emblem gliding swiftly into the icon */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <div
          ref={badgeRef}
          className="flex flex-col items-center will-change-transform"
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <TuenjaiLogo
              variant="icon"
              priority
              className="h-20 w-20 aspect-square rounded-[22px] shadow-[0_12px_28px_rgba(1,59,25,0.28)] ring-4 ring-white/95"
            />
          </div>
          <p className="mt-2.5 text-base font-extrabold text-white tracking-tight">
            เตือนใจ Member
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface LiquidSplashRevealProps {
  onComplete: () => void;
}

interface DropletConfig {
  angle: number;
  startDistRatio: number;
  delay: number;
  maxRadius: number;
}

const DROPLETS: DropletConfig[] = [
  { angle: 0.45, startDistRatio: 0.92, delay: 0.04, maxRadius: 22 },
  { angle: 1.05, startDistRatio: 0.98, delay: 0.08, maxRadius: 28 },
  { angle: 1.55, startDistRatio: 0.88, delay: 0.02, maxRadius: 18 },
  { angle: 2.15, startDistRatio: 0.95, delay: 0.11, maxRadius: 24 },
  { angle: 0.78, startDistRatio: 0.78, delay: 0.15, maxRadius: 15 },
];

const APP_ICON_GREEN = '#04A148';
const VERTEX_COUNT = 28;
const TOTAL_DURATION_MS = 980;
const HOLD_BEFORE_PULL_MS = 90;

/** Smooth liquid-pull easing: gentle release then swift organic suction into target */
function easeLiquidPull(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Builds a smooth closed SVG quadratic-midpoint wave contour around (cx, cy) */
function buildOrganicLiquidPath(
  cx: number,
  cy: number,
  baseRadius: number,
  progress: number,
  phase: number,
  wobbleScale = 1,
): string {
  const wobbleEnvelope = Math.sin(progress * Math.PI);
  const maxWobble = Math.min(baseRadius * 0.17, 42) * wobbleScale;

  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < VERTEX_COUNT; i += 1) {
    const theta = (i / VERTEX_COUNT) * Math.PI * 2;
    const harmonic =
      0.52 * Math.sin(3 * theta + phase) +
      0.31 * Math.sin(5 * theta - phase * 1.45) +
      0.17 * Math.cos(2 * theta + phase * 0.75);

    const r = Math.max(8, baseRadius + wobbleEnvelope * maxWobble * harmonic);
    pts.push({
      x: cx + Math.cos(theta) * r,
      y: cy + Math.sin(theta) * r,
    });
  }

  // Smooth closed quadratic curve using midpoints
  const firstMidX = (pts[VERTEX_COUNT - 1].x + pts[0].x) / 2;
  const firstMidY = (pts[VERTEX_COUNT - 1].y + pts[0].y) / 2;
  let d = `M ${firstMidX.toFixed(1)} ${firstMidY.toFixed(1)}`;

  for (let i = 0; i < VERTEX_COUNT; i += 1) {
    const curr = pts[i];
    const next = pts[(i + 1) % VERTEX_COUNT];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }

  return `${d} Z`;
}

/**
 * Full-screen liquid reveal overlay matching the exact #04A148 Tuenjai app icon color.
 * Seamless handoff from LoadingView: the green water coalesces with trailing droplets
 * and smoothly absorbs directly into the Tuenjai brand icon in DashboardHeader.
 */
export default function LiquidSplashReveal({ onComplete }: LiquidSplashRevealProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const mainPathRef = useRef<SVGPathElement | null>(null);
  const sheenPathRef = useRef<SVGPathElement | null>(null);
  const dropletRefs = useRef<Array<SVGCircleElement | null>>([]);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const overlay = overlayRef.current;
      if (overlay) {
        overlay.style.transition = 'opacity 220ms ease-out';
        overlay.style.opacity = '0';
      }
      const timer = window.setTimeout(onComplete, 240);
      return () => window.clearTimeout(timer);
    }

    const w = window.innerWidth;
    const h = window.innerHeight;

    if (svgRef.current) {
      svgRef.current.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }

    // Measure the exact position & size of the Tuenjai icon in DashboardHeader
    const targetEl = document.querySelector('[data-tj-brand-icon="true"]');
    const rect = targetEl?.getBoundingClientRect();
    const tx = rect ? rect.left + rect.width / 2 : 36;
    const ty = rect ? rect.top + rect.height / 2 : 30;
    const targetRadius = rect ? Math.max(rect.width, rect.height) * 0.48 : 20;

    // Max distance from target icon to the farthest viewport corner
    const maxRadius =
      Math.hypot(Math.max(tx, w - tx), Math.max(ty, h - ty)) * 1.12;

    // Paint initial full-screen green path synchronously before clearing container solid bg (zero flash!)
    if (mainPathRef.current) {
      mainPathRef.current.setAttribute(
        'd',
        buildOrganicLiquidPath(tx, ty, maxRadius, 0, 0, 1),
      );
    }
    if (overlayRef.current) {
      overlayRef.current.style.backgroundColor = 'transparent';
    }

    let rafId = 0;
    let absorbedDispatched = false;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      if (elapsed < HOLD_BEFORE_PULL_MS) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const rawT = Math.min(1, (elapsed - HOLD_BEFORE_PULL_MS) / TOTAL_DURATION_MS);
      const pull = easeLiquidPull(rawT);

      // Fade out center loading emblem quickly as water begins coalescing
      if (badgeRef.current) {
        const badgeOpacity = Math.max(0, 1 - rawT * 4.2);
        const badgeScale = 1 - Math.min(1, rawT * 3) * 0.14;
        badgeRef.current.style.opacity = String(badgeOpacity);
        badgeRef.current.style.transform = `scale(${badgeScale.toFixed(3)})`;
      }

      // Shrink main organic liquid pool straight into the app icon center (tx, ty)
      const currentRadius = maxRadius * (1 - pull) + targetRadius * pull;
      const phase = rawT * 9.5;

      if (mainPathRef.current) {
        mainPathRef.current.setAttribute(
          'd',
          buildOrganicLiquidPath(tx, ty, currentRadius, rawT, phase, 1),
        );
      }

      // Subtle swirling wet sheen inside the shrinking liquid
      if (sheenPathRef.current) {
        const sheenRadius = currentRadius * 0.72;
        sheenPathRef.current.setAttribute(
          'd',
          buildOrganicLiquidPath(tx, ty, sheenRadius, rawT, -phase * 1.15, 1.25),
        );
        const sheenAlpha = Math.sin(rawT * Math.PI) * 0.16;
        sheenPathRef.current.style.opacity = sheenAlpha.toFixed(3);
      }

      // Animate trailing water droplets rushing inward to coalesce into the icon
      DROPLETS.forEach((drop, idx) => {
        const el = dropletRefs.current[idx];
        if (!el) return;

        const localT = Math.max(0, Math.min(1, (rawT - drop.delay) / (0.86 - drop.delay)));
        if (localT <= 0 || localT >= 1) {
          el.style.opacity = '0';
          return;
        }

        const dropPull = easeLiquidPull(localT);
        const startDist = maxRadius * 0.55 * drop.startDistRatio;
        const dist = startDist * (1 - dropPull);
        const dx = tx + Math.cos(drop.angle) * dist;
        const dy = ty + Math.sin(drop.angle) * dist;
        const dr = drop.maxRadius * Math.sin(localT * Math.PI) * (1 - dropPull * 0.35);

        el.setAttribute('cx', dx.toFixed(1));
        el.setAttribute('cy', dy.toFixed(1));
        el.setAttribute('r', Math.max(0, dr).toFixed(1));
        el.style.opacity = (1 - Math.pow(localT, 3)).toFixed(3);
      });

      // Trigger subtle splash-absorb pop on the real brand icon right as liquid lands inside it
      if (!absorbedDispatched && rawT >= 0.82) {
        absorbedDispatched = true;
        window.dispatchEvent(new CustomEvent('tj:brand-icon-absorb'));
      }

      // Dissolve the final tiny #04A148 circle seamlessly into the exact #04A148 icon
      if (overlayRef.current && rawT > 0.84) {
        const fadeOut = Math.max(0, 1 - (rawT - 0.84) / 0.16);
        overlayRef.current.style.opacity = fadeOut.toFixed(3);
      }

      if (rawT < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ backgroundColor: APP_ICON_GREEN }}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      {/* Full-viewport organic liquid SVG matching exact #04A148 app icon green */}
      <svg
        ref={svgRef}
        className="block h-full w-full"
        preserveAspectRatio="none"
      >
        <path ref={mainPathRef} fill={APP_ICON_GREEN} />
        <path ref={sheenPathRef} fill="#FFFFFF" style={{ opacity: 0 }} />
        {DROPLETS.map((_, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              dropletRefs.current[idx] = el;
            }}
            fill={APP_ICON_GREEN}
            r="0"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* Center brand emblem fading cleanly as the green water pulls away */}
      <div
        ref={badgeRef}
        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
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
  );
}

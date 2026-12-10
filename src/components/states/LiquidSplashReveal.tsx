'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface LiquidSplashRevealProps {
  onComplete: () => void;
}

interface DropletConfig {
  /** Starting viewport position ratio [0..1] matching LoadingView's outer droplets */
  startXRatio: number;
  startYRatio: number;
  delay: number;
  startRadius: number;
}

const DROPLETS: DropletConfig[] = [
  { startXRatio: 0.14, startYRatio: 0.11, delay: 0.02, startRadius: 15 },
  { startXRatio: 0.88, startYRatio: 0.13, delay: 0.06, startRadius: 12 },
  { startXRatio: 0.9, startYRatio: 0.86, delay: 0.09, startRadius: 18 },
  { startXRatio: 0.13, startYRatio: 0.87, delay: 0.05, startRadius: 14 },
  { startXRatio: 0.56, startYRatio: 0.82, delay: 0.12, startRadius: 11 },
];

const APP_ICON_GREEN = '#04A148';
const VERTEX_COUNT = 28;
const TOTAL_DURATION_MS = 960;
const HOLD_BEFORE_PULL_MS = 80;

/** Smooth liquid-pull easing: gentle release then swift organic suction into target */
function easeLiquidPull(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Builds an organic smooth closed SVG blob morphing from an ~80% centered vertical
 * watercolor puddle (with white margins around all edges) down into a compact droplet
 * at the target icon coordinates (tx, ty).
 */
function buildOrganicLiquidPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  progress: number,
  phase: number,
  wobbleScale = 1,
): string {
  // Keep gentle organic puddle edges even at t=0, peaking mid-flight, settling to 0 at target
  const organicFactor = (0.35 * (1 - progress) + 0.95 * Math.sin(progress * Math.PI)) * wobbleScale;

  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < VERTEX_COUNT; i += 1) {
    const theta = (i / VERTEX_COUNT) * Math.PI * 2;
    const harmonic =
      0.5 * Math.sin(3 * theta + phase) +
      0.32 * Math.sin(5 * theta - phase * 1.4) +
      0.18 * Math.cos(2 * theta + phase * 0.8);

    const localRx = Math.max(8, rx * (1 + organicFactor * 0.13 * harmonic));
    const localRy = Math.max(8, ry * (1 + organicFactor * 0.13 * harmonic));
    pts.push({
      x: cx + Math.cos(theta) * localRx,
      y: cy + Math.sin(theta) * localRy,
    });
  }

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
 * Seamless liquid reveal overlay from the white-bordered ~80% green LoadingView puddle.
 * The white outer canvas fades away to expose Home while the green water puddle & satellite
 * droplets coalesce and pull directly into the #04A148 Tuenjai app icon in DashboardHeader.
 */
export default function LiquidSplashReveal({ onComplete }: LiquidSplashRevealProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const whiteBackdropRef = useRef<HTMLDivElement | null>(null);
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

    // Starting center & radii matching LoadingView's ~80% centered organic green puddle
    const startCx = w * 0.5;
    const startCy = h * 0.5;
    const startRx = w * 0.43;
    const startRy = h * 0.42;

    // Exact target icon center & size in DashboardHeader
    const targetEl = document.querySelector('[data-tj-brand-icon="true"]');
    const rect = targetEl?.getBoundingClientRect();
    const tx = rect ? rect.left + rect.width / 2 : 36;
    const ty = rect ? rect.top + rect.height / 2 : 30;
    const targetRadius = rect ? Math.max(rect.width, rect.height) * 0.48 : 20;

    // Draw initial ~80% green puddle synchronously before first paint (zero flash!)
    if (mainPathRef.current) {
      mainPathRef.current.setAttribute(
        'd',
        buildOrganicLiquidPath(startCx, startCy, startRx, startRy, 0, 0.4, 1),
      );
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

      // Fade out white outer margin early so Home emerges cleanly behind the shrinking green water
      if (whiteBackdropRef.current) {
        const bgOpacity = Math.max(0, 1 - rawT * 2.8);
        whiteBackdropRef.current.style.opacity = bgOpacity.toFixed(3);
      }

      // Fade out center emblem quickly as the green water starts pulling upward
      if (badgeRef.current) {
        const badgeOpacity = Math.max(0, 1 - rawT * 4.2);
        const badgeScale = 1 - Math.min(1, rawT * 3) * 0.14;
        badgeRef.current.style.opacity = badgeOpacity.toFixed(3);
        badgeRef.current.style.transform = `scale(${badgeScale.toFixed(3)})`;
      }

      // Morph center & radii from the ~80% screen puddle straight into the Tuenjai icon
      const cx = startCx + (tx - startCx) * pull;
      const cy = startCy + (ty - startCy) * pull;
      const rx = startRx * (1 - pull) + targetRadius * pull;
      const ry = startRy * (1 - pull) + targetRadius * pull;
      const phase = 0.4 + rawT * 9.5;

      if (mainPathRef.current) {
        mainPathRef.current.setAttribute(
          'd',
          buildOrganicLiquidPath(cx, cy, rx, ry, rawT, phase, 1),
        );
      }

      if (sheenPathRef.current) {
        sheenPathRef.current.setAttribute(
          'd',
          buildOrganicLiquidPath(cx, cy, rx * 0.68, ry * 0.68, rawT, -phase * 1.15, 1.2),
        );
        const sheenAlpha = Math.sin(rawT * Math.PI) * 0.15;
        sheenPathRef.current.style.opacity = sheenAlpha.toFixed(3);
      }

      // Pull outer watercolor droplets smoothly into the icon alongside the main puddle
      DROPLETS.forEach((drop, idx) => {
        const el = dropletRefs.current[idx];
        if (!el) return;

        const localT = Math.max(0, Math.min(1, (rawT - drop.delay) / (0.85 - drop.delay)));
        const dropPull = easeLiquidPull(localT);
        const sx = w * drop.startXRatio;
        const sy = h * drop.startYRatio;
        const dx = sx + (tx - sx) * dropPull;
        const dy = sy + (ty - sy) * dropPull;
        const dr = drop.startRadius * (1 - dropPull * 0.72);

        el.setAttribute('cx', dx.toFixed(1));
        el.setAttribute('cy', dy.toFixed(1));
        el.setAttribute('r', Math.max(0, dr).toFixed(1));
        el.style.opacity = (localT >= 1 ? 0 : 1 - Math.pow(localT, 3)).toFixed(3);
      });

      // Trigger bouncy liquid-absorb pop on the real brand icon right as water enters it
      if (!absorbedDispatched && rawT >= 0.82) {
        absorbedDispatched = true;
        window.dispatchEvent(new CustomEvent('tj:brand-icon-absorb'));
      }

      // Dissolve final tiny #04A148 droplet seamlessly into the matching #04A148 app icon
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
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      {/* Pure white outer margin matching LINE's white navbar — fades out to reveal Home */}
      <div ref={whiteBackdropRef} className="absolute inset-0 bg-white" />

      {/* Organic ~80% green liquid SVG coalescing straight into the Tuenjai app icon */}
      <svg
        ref={svgRef}
        className="relative block h-full w-full"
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

      {/* Center brand emblem fading smoothly as the green liquid pulls up */}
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

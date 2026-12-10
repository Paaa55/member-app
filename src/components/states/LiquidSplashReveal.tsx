'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface LiquidSplashRevealProps {
  onComplete: () => void;
}

interface DropletConfig {
  /** Starting polar angle (radians) relative to target icon */
  angle: number;
  /** Slight curve swirl offset (radians) so droplet glides in a graceful arc */
  curveSwirl: number;
  /** Starting distance multiplier relative to maxRadius */
  startDistRatio: number;
  /** Normalized start delay [0..1] */
  delay: number;
  /** Base droplet diameter in px */
  size: number;
}

const DROPLETS: DropletConfig[] = [
  { angle: 0.42, curveSwirl: 0.24, startDistRatio: 0.56, delay: 0.04, size: 32 },
  { angle: 1.02, curveSwirl: -0.22, startDistRatio: 0.64, delay: 0.09, size: 38 },
  { angle: 1.48, curveSwirl: 0.2, startDistRatio: 0.52, delay: 0.06, size: 26 },
  { angle: 0.72, curveSwirl: -0.18, startDistRatio: 0.44, delay: 0.14, size: 22 },
];

const APP_ICON_GREEN = '#04A148';
const VERTEX_COUNT = 32;
const TOTAL_DURATION_MS = 1120;
const HOLD_BEFORE_PULL_MS = 60;

/** Extra-silky S-curve (quintic ease-in-out) with zero abrupt velocity jumps */
function easeInOutQuint(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 16 * t * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

/** Smooth cubic ease-out for gentle landing and crossfades */
function easeOutCubic(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Builds a silky closed organic liquid path around (cx, cy) that smoothly morphs
 * from a gentle wavy water pool (circle-like, n = 2) into the exact rounded-square
 * silhouette of the Tuenjai app icon (superellipse, n -> 5.8) as progress -> 1.
 */
function buildLiquidMorphPath(
  cx: number,
  cy: number,
  radiusX: number,
  radiusY: number,
  progress: number,
  phase: number,
  wobbleScale = 1,
): string {
  // Smooth bell curve: 0 at start & end, soft peak in the middle (sin^2 feels calmer & silkier)
  const sinP = Math.sin(progress * Math.PI);
  const wobbleEnvelope = sinP * sinP;
  const maxWobble = Math.min(Math.min(radiusX, radiusY) * 0.12, 30) * wobbleScale;

  // Gradually morph from circle (n = 2) to rounded-xl squircle (n = 5.8) in the final 45%
  const squircleT = easeOutCubic(Math.max(0, (progress - 0.52) / 0.48));
  const exponent = 2 + squircleT * 3.8;
  const invExp = 2 / exponent;

  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < VERTEX_COUNT; i += 1) {
    const theta = (i / VERTEX_COUNT) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    // Slow, calm dual-harmonic liquid surface ripple (no high-frequency jitter)
    const ripple =
      0.62 * Math.sin(3 * theta + phase) +
      0.38 * Math.cos(2 * theta - phase * 0.72);

    const rx = Math.max(6, radiusX + wobbleEnvelope * maxWobble * ripple);
    const ry = Math.max(6, radiusY + wobbleEnvelope * maxWobble * ripple);

    // Superellipse coordinate (n = 2 => circle, n = 5.8 => rounded-xl square)
    const sx = Math.sign(cosT) * Math.pow(Math.abs(cosT), invExp);
    const sy = Math.sign(sinT) * Math.pow(Math.abs(sinT), invExp);

    pts.push({
      x: cx + sx * rx,
      y: cy + sy * ry,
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
 * Silky 60fps liquid-absorb transition matching the exact #04A148 Tuenjai app icon color.
 * The full-screen green surface coalesces smoothly with curved trailing droplets,
 * morphs into the exact rounded-square shape of the brand icon, and absorbs into it.
 */
export default function LiquidSplashReveal({ onComplete }: LiquidSplashRevealProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const mainPathRef = useRef<SVGPathElement | null>(null);
  const sheenPathRef = useRef<SVGPathElement | null>(null);
  const dropletRefs = useRef<Array<HTMLDivElement | null>>([]);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const overlay = overlayRef.current;
      if (overlay) {
        overlay.style.transition = 'opacity 260ms ease-out';
        overlay.style.opacity = '0';
      }
      const timer = window.setTimeout(onComplete, 280);
      return () => window.clearTimeout(timer);
    }

    const w = window.innerWidth;
    const h = window.innerHeight;

    if (svgRef.current) {
      svgRef.current.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }

    // Measure the exact bounding box of the Tuenjai icon in DashboardHeader
    const targetEl = document.querySelector('[data-tj-brand-icon="true"]');
    const rect = targetEl?.getBoundingClientRect();
    const tx = rect ? rect.left + rect.width / 2 : 36;
    const ty = rect ? rect.top + rect.height / 2 : 30;
    const targetHalfW = rect ? rect.width / 2 : 20;
    const targetHalfH = rect ? rect.height / 2 : 20;

    // Max distance from target icon to farthest corner (covers full viewport seamlessly)
    const maxRadius =
      Math.hypot(Math.max(tx, w - tx), Math.max(ty, h - ty)) * 1.12;

    // Center-to-target vector so the loading emblem glides naturally into the pulling water
    const glideDeltaX = tx - w / 2;
    const glideDeltaY = ty - h / 2;

    // Paint initial full-screen green path synchronously before clearing container solid bg (zero flash)
    if (mainPathRef.current) {
      mainPathRef.current.setAttribute(
        'd',
        buildLiquidMorphPath(tx, ty, maxRadius, maxRadius, 0, 0, 1),
      );
    }
    if (overlayRef.current) {
      overlayRef.current.style.backgroundColor = 'transparent';
    }

    let rafId = 0;
    let absorbedDispatched = false;
    let lastTimestamp: number | null = null;
    let elapsedMs = 0;

    const tick = (now: number) => {
      // Clamp frame delta to max 32ms so initial mount/layout cost never causes a visual jump
      if (lastTimestamp === null) {
        lastTimestamp = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(32, Math.max(0, now - lastTimestamp));
      lastTimestamp = now;
      elapsedMs += dt;

      if (elapsedMs < HOLD_BEFORE_PULL_MS) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const rawT = Math.min(1, (elapsedMs - HOLD_BEFORE_PULL_MS) / TOTAL_DURATION_MS);
      const pull = easeInOutQuint(rawT);

      // Smoothly glide & dissolve the center emblem toward the top-left icon along with the water
      if (badgeRef.current) {
        const glideT = easeOutCubic(Math.min(1, rawT / 0.42));
        const fadeT = easeOutCubic(Math.min(1, rawT / 0.32));
        const gx = glideDeltaX * glideT * 0.42;
        const gy = glideDeltaY * glideT * 0.42;
        const scale = 1 - glideT * 0.36;
        badgeRef.current.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        badgeRef.current.style.opacity = Math.max(0, 1 - fadeT).toFixed(3);
      }

      if (labelRef.current) {
        const labelFade = easeOutCubic(Math.min(1, rawT / 0.18));
        labelRef.current.style.opacity = Math.max(0, 1 - labelFade).toFixed(3);
      }

      // Smoothly contract and morph the green liquid into the exact rounded-square icon bounds
      const currentRx = maxRadius * (1 - pull) + targetHalfW * pull;
      const currentRy = maxRadius * (1 - pull) + targetHalfH * pull;
      const phase = rawT * 4.4;

      if (mainPathRef.current) {
        mainPathRef.current.setAttribute(
          'd',
          buildLiquidMorphPath(tx, ty, currentRx, currentRy, rawT, phase, 1),
        );
      }

      // Soft translucent water highlight gliding gently inside the liquid pool
      if (sheenPathRef.current) {
        const sheenRx = currentRx * 0.68;
        const sheenRy = currentRy * 0.68;
        sheenPathRef.current.setAttribute(
          'd',
          buildLiquidMorphPath(tx, ty, sheenRx, sheenRy, rawT, -phase * 0.85, 1.15),
        );
        const sheenAlpha = Math.sin(rawT * Math.PI) ** 2 * 0.14;
        sheenPathRef.current.style.opacity = sheenAlpha.toFixed(3);
      }

      // GPU-accelerated curved trailing droplets merging smoothly into the icon
      DROPLETS.forEach((drop, idx) => {
        const el = dropletRefs.current[idx];
        if (!el) return;

        const localT = Math.max(
          0,
          Math.min(1, (rawT - drop.delay) / (0.84 - drop.delay)),
        );
        if (localT <= 0 || localT >= 1) {
          el.style.opacity = '0';
          return;
        }

        const dropPull = easeInOutQuint(localT);
        const currentAngle = drop.angle + drop.curveSwirl * Math.sin(localT * Math.PI);
        const dist = maxRadius * drop.startDistRatio * (1 - dropPull);
        const dx = tx + Math.cos(currentAngle) * dist;
        const dy = ty + Math.sin(currentAngle) * dist;

        // Subtle teardrop stretch aligned toward the icon
        const stretch = 1 + Math.sin(localT * Math.PI) * 0.35;
        const scale = Math.sin(localT * Math.PI) * (1 - dropPull * 0.28);
        const rotDeg = (Math.atan2(ty - dy, tx - dx) * 180) / Math.PI;

        el.style.transform = `translate3d(${(dx - drop.size / 2).toFixed(1)}px, ${(dy - drop.size / 2).toFixed(1)}px, 0) rotate(${rotDeg.toFixed(1)}deg) scale(${(scale * stretch).toFixed(3)}, ${(scale / Math.sqrt(stretch)).toFixed(3)})`;
        el.style.opacity = Math.min(1, Math.sin(localT * Math.PI) * 1.4).toFixed(3);
      });

      // Trigger gentle liquid-absorb settle on the real brand icon right as water settles in
      if (!absorbedDispatched && rawT >= 0.78) {
        absorbedDispatched = true;
        window.dispatchEvent(new CustomEvent('tj:brand-icon-absorb'));
      }

      // Gentle cubic crossfade over the final 22% once liquid matches the exact icon silhouette
      if (overlayRef.current && rawT > 0.78) {
        const fadeProgress = easeOutCubic((rawT - 0.78) / 0.22);
        overlayRef.current.style.opacity = Math.max(0, 1 - fadeProgress).toFixed(3);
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
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden will-change-[opacity]"
    >
      {/* Full-viewport organic liquid-to-squircle SVG matching exact #04A148 app icon */}
      <svg
        ref={svgRef}
        className="block h-full w-full"
        preserveAspectRatio="none"
      >
        <path ref={mainPathRef} fill={APP_ICON_GREEN} />
        <path ref={sheenPathRef} fill="#FFFFFF" style={{ opacity: 0 }} />
      </svg>

      {/* GPU-accelerated trailing water droplets */}
      {DROPLETS.map((drop, idx) => (
        <div
          key={idx}
          ref={(el) => {
            dropletRefs.current[idx] = el;
          }}
          style={{
            width: `${drop.size}px`,
            height: `${drop.size}px`,
            backgroundColor: APP_ICON_GREEN,
            opacity: 0,
          }}
          className="fixed top-0 left-0 rounded-full will-change-transform"
        />
      ))}

      {/* Center brand emblem gliding smoothly into the pulling liquid */}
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
          <p
            ref={labelRef}
            className="mt-2.5 text-base font-extrabold text-white tracking-tight"
          >
            เตือนใจ Member
          </p>
        </div>
      </div>
    </div>
  );
}

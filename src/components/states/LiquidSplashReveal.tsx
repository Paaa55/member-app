'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import TuenjaiLogo from '@/components/ui/TuenjaiLogo';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface LiquidSplashRevealProps {
  onComplete: () => void;
}

interface DropletConfig {
  /** Starting polar angle (radians) from target icon */
  angle: number;
  /** Gentle spiral swirl so droplets curve in organically like water flow */
  curveSwirl: number;
  /** Starting distance ratio relative to maxRadius */
  startDistRatio: number;
  /** Normalized start delay [0..1] */
  delay: number;
  /** Peak radius in px */
  maxRadius: number;
}

const DROPLETS: DropletConfig[] = [
  { angle: 0.35, curveSwirl: 0.28, startDistRatio: 0.52, delay: 0.02, maxRadius: 24 },
  { angle: 0.85, curveSwirl: -0.26, startDistRatio: 0.64, delay: 0.05, maxRadius: 30 },
  { angle: 1.32, curveSwirl: 0.24, startDistRatio: 0.56, delay: 0.04, maxRadius: 22 },
  { angle: 1.72, curveSwirl: -0.22, startDistRatio: 0.46, delay: 0.09, maxRadius: 18 },
  { angle: 0.6, curveSwirl: 0.3, startDistRatio: 0.38, delay: 0.12, maxRadius: 17 },
  { angle: 1.12, curveSwirl: -0.2, startDistRatio: 0.72, delay: 0.08, maxRadius: 20 },
];

const APP_ICON_GREEN = '#04A148';
const WATER_DEPTH_GREEN = '#038A3E';
const VERTEX_COUNT = 32;
const TOTAL_DURATION_MS = 760;
const HOLD_BEFORE_PULL_MS = 30;

/** Brisk liquid suction curve: responsive start, fluid momentum into the icon */
function easeLiquidSuction(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.45
    ? 8 * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function easeOutCubic(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Builds an organic fluid water contour that morphs smoothly from a wavy liquid pool
 * into the rounded-square silhouette of the Tuenjai icon (superellipse n: 2 -> 5.8).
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
  const sinP = Math.sin(progress * Math.PI);
  const wobbleEnvelope = sinP * sinP;
  const maxWobble = Math.min(Math.min(radiusX, radiusY) * 0.16, 38) * wobbleScale;

  // Morph smoothly into rounded-xl icon silhouette during the final 40%
  const squircleT = easeOutCubic(Math.max(0, (progress - 0.58) / 0.42));
  const exponent = 2 + squircleT * 3.8;
  const invExp = 2 / exponent;

  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < VERTEX_COUNT; i += 1) {
    const theta = (i / VERTEX_COUNT) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    // Fluid multi-wave water surface undulation
    const wave =
      0.56 * Math.sin(3 * theta + phase) +
      0.29 * Math.cos(4 * theta - phase * 1.15) +
      0.15 * Math.sin(2 * theta + phase * 0.65);

    const rx = Math.max(6, radiusX + wobbleEnvelope * maxWobble * wave);
    const ry = Math.max(6, radiusY + wobbleEnvelope * maxWobble * wave);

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
 * Real-water surface-tension liquid reveal matching the exact #04A148 Tuenjai app icon.
 * Uses an SVG gooey metaball filter so trailing water droplets form genuine liquid
 * surface-tension bridges as they fuse into the shrinking pool, layered with glossy
 * specular water reflections before absorbing cleanly into the brand icon.
 */
export default function LiquidSplashReveal({ onComplete }: LiquidSplashRevealProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const filterRef = useRef<SVGFilterElement | null>(null);
  const mainPathRef = useRef<SVGPathElement | null>(null);
  const depthRingRef = useRef<SVGPathElement | null>(null);
  const sheenPathRef = useRef<SVGPathElement | null>(null);
  const crestPathRef = useRef<SVGPathElement | null>(null);
  const dropletRefs = useRef<Array<SVGEllipseElement | null>>([]);
  const dropletGlintRefs = useRef<Array<SVGCircleElement | null>>([]);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);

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
    if (filterRef.current) {
      filterRef.current.setAttribute('x', '-40');
      filterRef.current.setAttribute('y', '-40');
      filterRef.current.setAttribute('width', String(w + 80));
      filterRef.current.setAttribute('height', String(h + 80));
    }

    // Measure exact bounding box of the Tuenjai icon in DashboardHeader
    const targetEl = document.querySelector('[data-tj-brand-icon="true"]');
    const rect = targetEl?.getBoundingClientRect();
    const tx = rect ? rect.left + rect.width / 2 : 36;
    const ty = rect ? rect.top + rect.height / 2 : 30;
    const targetHalfW = rect ? rect.width / 2 : 20;
    const targetHalfH = rect ? rect.height / 2 : 20;

    const maxRadius =
      Math.hypot(Math.max(tx, w - tx), Math.max(ty, h - ty)) * 1.14;

    const glideDeltaX = tx - w / 2;
    const glideDeltaY = ty - h / 2;

    // Synchronous first-frame paint to guarantee zero flash from LoadingView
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
      if (lastTimestamp === null) {
        lastTimestamp = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(28, Math.max(0, now - lastTimestamp));
      lastTimestamp = now;
      elapsedMs += dt;

      if (elapsedMs < HOLD_BEFORE_PULL_MS) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const rawT = Math.min(1, (elapsedMs - HOLD_BEFORE_PULL_MS) / TOTAL_DURATION_MS);
      const pull = easeLiquidSuction(rawT);

      // Swiftly glide and dissolve the center emblem into the suction current
      if (badgeRef.current) {
        const glideT = easeOutCubic(Math.min(1, rawT / 0.36));
        const fadeT = easeOutCubic(Math.min(1, rawT / 0.26));
        const gx = glideDeltaX * glideT * 0.48;
        const gy = glideDeltaY * glideT * 0.48;
        const scale = 1 - glideT * 0.42;
        badgeRef.current.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        badgeRef.current.style.opacity = Math.max(0, 1 - fadeT).toFixed(3);
      }

      if (labelRef.current) {
        const labelFade = easeOutCubic(Math.min(1, rawT / 0.16));
        labelRef.current.style.opacity = Math.max(0, 1 - labelFade).toFixed(3);
      }

      // Main liquid water pool contracting into the exact app icon bounds
      const currentRx = maxRadius * (1 - pull) + targetHalfW * pull;
      const currentRy = maxRadius * (1 - pull) + targetHalfH * pull;
      const phase = rawT * 5.2;

      const mainD = buildLiquidMorphPath(tx, ty, currentRx, currentRy, rawT, phase, 1);
      if (mainPathRef.current) {
        mainPathRef.current.setAttribute('d', mainD);
      }

      // Meniscus depth rim (gives wet translucent liquid edge weight)
      if (depthRingRef.current) {
        depthRingRef.current.setAttribute(
          'd',
          buildLiquidMorphPath(tx, ty, currentRx * 0.96, currentRy * 0.96, rawT, phase, 1),
        );
        const rimAlpha = Math.sin(rawT * Math.PI) ** 2 * 0.32;
        depthRingRef.current.style.opacity = rimAlpha.toFixed(3);
      }

      // Glossy wet caustic sheen gliding inside the water body
      if (sheenPathRef.current) {
        const offsetX = currentRx * 0.12 * Math.sin(rawT * Math.PI);
        const offsetY = currentRy * 0.12 * Math.sin(rawT * Math.PI);
        sheenPathRef.current.setAttribute(
          'd',
          buildLiquidMorphPath(
            tx - offsetX,
            ty - offsetY,
            currentRx * 0.62,
            currentRy * 0.56,
            rawT,
            -phase * 0.9,
            1.25,
          ),
        );
        const sheenAlpha = Math.sin(rawT * Math.PI) ** 2 * 0.2;
        sheenPathRef.current.style.opacity = sheenAlpha.toFixed(3);
      }

      // Bright water crest highlight along the leading inner curve
      if (crestPathRef.current) {
        crestPathRef.current.setAttribute(
          'd',
          buildLiquidMorphPath(
            tx + currentRx * 0.08 * Math.sin(rawT * Math.PI),
            ty + currentRy * 0.08 * Math.sin(rawT * Math.PI),
            currentRx * 0.84,
            currentRy * 0.84,
            rawT,
            phase * 1.15,
            1.1,
          ),
        );
        const crestAlpha = Math.sin(rawT * Math.PI) * 0.35 * (1 - rawT * 0.5);
        crestPathRef.current.style.opacity = crestAlpha.toFixed(3);
      }

      // Trailing water droplets inside the SVG gooey filter (form real liquid surface-tension bridges!)
      DROPLETS.forEach((drop, idx) => {
        const dropEl = dropletRefs.current[idx];
        const glintEl = dropletGlintRefs.current[idx];
        if (!dropEl) return;

        const localT = Math.max(
          0,
          Math.min(1, (rawT - drop.delay) / (0.82 - drop.delay)),
        );
        if (localT <= 0 || localT >= 1) {
          dropEl.style.opacity = '0';
          if (glintEl) glintEl.style.opacity = '0';
          return;
        }

        const dropPull = easeLiquidSuction(localT);
        const currentAngle = drop.angle + drop.curveSwirl * Math.sin(localT * Math.PI);
        const dist = maxRadius * drop.startDistRatio * (1 - dropPull);
        const dx = tx + Math.cos(currentAngle) * dist;
        const dy = ty + Math.sin(currentAngle) * dist;

        // Teardrop elongation pointing directly along the suction vector toward the icon
        const baseR = drop.maxRadius * Math.sin(localT * Math.PI) * (1 - dropPull * 0.22);
        const rx = baseR * (1 + Math.sin(localT * Math.PI) * 0.45);
        const ry = baseR * (1 - Math.sin(localT * Math.PI) * 0.14);
        const rotDeg = (Math.atan2(ty - dy, tx - dx) * 180) / Math.PI;

        dropEl.setAttribute('cx', dx.toFixed(1));
        dropEl.setAttribute('cy', dy.toFixed(1));
        dropEl.setAttribute('rx', Math.max(0, rx).toFixed(1));
        dropEl.setAttribute('ry', Math.max(0, ry).toFixed(1));
        dropEl.setAttribute('transform', `rotate(${rotDeg.toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)})`);
        dropEl.style.opacity = '1';

        // Tiny bright wet specular glint on each droplet
        if (glintEl) {
          glintEl.setAttribute('cx', (dx - baseR * 0.24).toFixed(1));
          glintEl.setAttribute('cy', (dy - baseR * 0.24).toFixed(1));
          glintEl.setAttribute('r', Math.max(0, baseR * 0.26).toFixed(1));
          glintEl.style.opacity = (Math.sin(localT * Math.PI) * 0.45).toFixed(3);
        }
      });

      // Trigger water-drop settle ripple on the real brand icon right as water absorbs in
      if (!absorbedDispatched && rawT >= 0.78) {
        absorbedDispatched = true;
        window.dispatchEvent(new CustomEvent('tj:brand-icon-absorb'));
      }

      // Silky crossfade over final 22% as the squircle aligns pixel-for-pixel with the icon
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
      <svg
        ref={svgRef}
        className="block h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          {/* SVG Gooey Surface-Tension Filter: fuses droplets and water pool like real liquid */}
          <filter
            ref={filterRef}
            id="tj-water-goo"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>

          {/* Glossy liquid specular gradient */}
          <linearGradient id="tj-water-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#A7F3D0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Gooey Liquid Layer (Main Pool + Merging Water Droplets) */}
        <g filter="url(#tj-water-goo)">
          <path ref={mainPathRef} fill={APP_ICON_GREEN} />
          {DROPLETS.map((_, idx) => (
            <ellipse
              key={idx}
              ref={(el) => {
                dropletRefs.current[idx] = el;
              }}
              fill={APP_ICON_GREEN}
              rx="0"
              ry="0"
              style={{ opacity: 0 }}
            />
          ))}
        </g>

        {/* Translucent Water Depth, Specular Caustic & Droplet Glints Layer */}
        <path
          ref={depthRingRef}
          fill="none"
          stroke={WATER_DEPTH_GREEN}
          strokeWidth="5"
          style={{ opacity: 0 }}
        />
        <path
          ref={sheenPathRef}
          fill="url(#tj-water-sheen)"
          style={{ opacity: 0 }}
        />
        <path
          ref={crestPathRef}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="48 160"
          style={{ opacity: 0 }}
        />
        {DROPLETS.map((_, idx) => (
          <circle
            key={`glint-${idx}`}
            ref={(el) => {
              dropletGlintRefs.current[idx] = el;
            }}
            fill="#FFFFFF"
            r="0"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* Center brand emblem gliding smoothly into the water current */}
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

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

/** EA waveform keypoints: phase 0–1 → height (up is negative). */
const U = [0, 0.1, 0.12, 0.14, 0.16, 0.18, 0.26, 0.29, 0.33, 0.37, 0.4, 0.52, 0.56, 0.59, 0.62, 0.66, 1];
const Y = [0, 0, -0.13, -0.18, -0.13, 0, 0, 0.22, -1, 0.45, 0, 0, -0.22, -0.3, -0.22, 0, 0];

/** Waveform height (-1..1) at x for a given period. */
function waveAt(x: number, period: number): number {
  const u = (((x % period) + period) % period) / period;
  for (let i = 1; i < U.length; i++) {
    if (u <= U[i]) {
      const t = (u - U[i - 1]) / (U[i] - U[i - 1] || 1);
      return Y[i - 1] + (Y[i] - Y[i - 1]) * t;
    }
  }
  return 0;
}

function buildPath(width: number, mid: number, amp: number, period: number): string {
  const parts: string[] = [];
  const periods = Math.ceil(width / period) + 1;
  for (let k = 0; k < periods; k++) {
    for (let i = 0; i < U.length; i++) {
      if (k > 0 && i === 0) continue;
      const x = k * period + U[i] * period;
      const y = mid + Y[i] * amp;
      parts.push(`${parts.length ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
      if (x > width + period) break;
    }
  }
  return parts.join("");
}

interface PulseLineProps {
  /** Height of the line area in px. */
  height?: number;
  /** Peak height as a fraction of half the height (0–1). */
  amplitude?: number;
  /** Waveform period in px (EA: ~120px). */
  period?: number;
  /** Head speed in px per second. */
  speed?: number;
  /** Length of the bright fading trail in px. */
  trail?: number;
  /** Gap ahead of the head in px. */
  gap?: number;
  /** Opacity of the dim base line. */
  baseOpacity?: number;
  strokeWidth?: number;
  /** Where the head rests when motion is reduced (0–1 of width). */
  restAt?: number;
  className?: string;
}

/**
 * Animated azure ECG line with a moving bright head, a fading trail and a
 * small gap ahead of the head — the same waveform as the EA dashboard.
 * Static when the user prefers reduced motion. Pauses when off-screen.
 */
export function PulseLine({
  height = 44,
  amplitude = 0.85,
  period = 120,
  speed = 150,
  trail = 200,
  gap = 22,
  baseOpacity = 0.32,
  strokeWidth = 1.6,
  restAt = 0.62,
  className,
}: PulseLineProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const reduced = useReducedMotion();

  const baseA = useRef<SVGRectElement>(null);
  const baseB = useRef<SVGRectElement>(null);
  const trailClip = useRef<SVGRectElement>(null);
  const grad = useRef<SVGLinearGradientElement>(null);
  const head = useRef<SVGGElement>(null);

  const mid = height / 2;
  const amp = (height / 2 - 3) * amplitude;
  const d = useMemo(() => (width ? buildPath(width, mid, amp, period) : ""), [width, mid, amp, period]);

  // Measure the container.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Animate (or place statically).
  useEffect(() => {
    if (!width) return;

    const place = (h: number) => {
      baseA.current?.setAttribute("width", String(Math.max(0, h)));
      baseB.current?.setAttribute("x", String(h + gap));
      trailClip.current?.setAttribute("x", String(h - trail));
      grad.current?.setAttribute("x1", String(h - trail));
      grad.current?.setAttribute("x2", String(h));
      const y = mid + waveAt(h, period) * amp;
      head.current?.setAttribute("transform", `translate(${h.toFixed(1)} ${y.toFixed(1)})`);
    };

    if (reduced) {
      place(width * restAt);
      return;
    }

    const loop = width + trail + gap;
    let pos = width * 0.35;
    let last = 0;
    let raf = 0;
    let visible = false;

    const frame = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      pos = (pos + speed * dt) % loop;
      place(pos);
      raf = requestAnimationFrame(frame);
    };

    place(pos);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    if (wrapRef.current) io.observe(wrapRef.current);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [width, reduced, gap, trail, mid, amp, period, speed, restAt]);

  return (
    <div ref={wrapRef} className={cn("pointer-events-none w-full", className)} style={{ height }} aria-hidden="true">
      {width > 0 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block overflow-visible">
          <defs>
            <clipPath id={`${uid}-base`}>
              <rect ref={baseA} x={0} y={-10} width={0} height={height + 20} />
              <rect ref={baseB} x={0} y={-10} width={width + period * 2} height={height + 20} />
            </clipPath>
            <clipPath id={`${uid}-trail`}>
              <rect ref={trailClip} x={0} y={-10} width={trail} height={height + 20} />
            </clipPath>
            <linearGradient ref={grad} id={`${uid}-grad`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={trail} y2={0}>
              <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
              <stop offset="0.7" stopColor="var(--accent)" stopOpacity="0.85" />
              <stop offset="1" stopColor="var(--accent-hi)" stopOpacity="1" />
            </linearGradient>
          </defs>

          <path
            d={d}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity={baseOpacity}
            strokeWidth={strokeWidth * 0.8}
            strokeLinejoin="round"
            strokeLinecap="round"
            clipPath={`url(#${uid}-base)`}
          />
          <path
            d={d}
            fill="none"
            stroke={`url(#${uid}-grad)`}
            strokeWidth={strokeWidth + 0.8}
            strokeLinejoin="round"
            strokeLinecap="round"
            clipPath={`url(#${uid}-trail)`}
          />
          <g ref={head}>
            <circle r={9} fill="var(--accent)" fillOpacity={0.18} />
            <circle r={5.5} fill="none" stroke="var(--accent-hi)" strokeOpacity={0.55} strokeWidth={1} />
            <circle r={2.8} fill="#fff" />
          </g>
        </svg>
      )}
    </div>
  );
}

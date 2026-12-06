"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { WINTER_ENABLED } from "./config";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  color: string;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(listener: () => void): () => void {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", listener);
  return () => mql.removeEventListener("change", listener);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

const TIER_PALETTES = [
  ["224, 242, 254", "186, 230, 253"],
  ["240, 249, 255", "224, 242, 254"],
  ["255, 255, 255", "240, 249, 255"],
];

function createFlake(width: number, height: number, randomY: boolean): Snowflake {
  const roll = Math.random();
  const tier = roll < 0.45 ? 0 : roll < 0.82 ? 1 : 2;

  const radius =
    tier === 0
      ? 0.8 + Math.random() * 0.45
      : tier === 1
      ? 1.3 + Math.random() * 0.6
      : 2.0 + Math.random() * 0.6;

  const opacity =
    tier === 0
      ? 0.25 + Math.random() * 0.18
      : tier === 1
      ? 0.44 + Math.random() * 0.2
      : 0.64 + Math.random() * 0.21;

  const speedY =
    tier === 0
      ? 16 + Math.random() * 10
      : tier === 1
      ? 28 + Math.random() * 15
      : 42 + Math.random() * 20;

  const swayAmp =
    tier === 0
      ? 8 + Math.random() * 8
      : tier === 1
      ? 14 + Math.random() * 12
      : 20 + Math.random() * 14;

  const palette = TIER_PALETTES[tier];
  const color = palette[Math.floor(Math.random() * palette.length)];

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius - Math.random() * 20,
    radius,
    speedY,
    swayAmp,
    swayFreq: 0.35 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    opacity,
    color,
  };
}

function getTargetFlakeCount(width: number): number {
  return width < 768 ? 30 : 70;
}

export default function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (!WINTER_ENABLED || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Snowflake[] = [];
    let rafId: number | null = null;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const configureCanvas = (reseedFlakes: boolean) => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetFlakeCount(width);
      if (reseedFlakes) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true)
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    configureCanvas(true);

    const drawFrame = (now: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const driftX =
          Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp * dt;
        f.x += driftX;

        if (f.y > height + f.radius * 2) {
          f.y = -f.radius * 2 - Math.random() * 14;
          f.x = Math.random() * width;
        }
        if (f.x > width + 18) {
          f.x = -18;
        } else if (f.x < -18) {
          f.x = width + 18;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${f.color}, ${f.opacity})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        configureCanvas(false);
      }, 150);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize, { passive: true });
    startLoop();

    return () => {
      stopLoop();
      if (resizeTimer) clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [prefersReducedMotion]);

  if (!WINTER_ENABLED || prefersReducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="winter-snow-canvas fixed inset-0 z-40 pointer-events-none"
    />
  );
}

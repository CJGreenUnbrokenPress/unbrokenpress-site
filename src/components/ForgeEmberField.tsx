/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef } from 'react';

interface ForgeEmberFieldProps {
  /** Visual palette preset: warm 24k forge gold or emerald-gold vault dust */
  variant?: 'forge' | 'vault';
  /** Number of ambient particles (kept lightweight for smooth 60fps on mobile & desktop) */
  density?: number;
  className?: string;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  kind: 'ember' | 'dust' | 'spark';
  hueMix: number; // 0..1 blend between primary and secondary accent
}

/**
 * Retina-crisp HTML5 Canvas ambient particle layer for Unbroken Press hero stages.
 * Features gentle rising 24k gold embers, soft bokeh dust, calligraphic micro-sparks,
 * subtle pointer breeze interaction, IntersectionObserver off-screen pausing,
 * and automatic static fallback under prefers-reduced-motion.
 */
export const ForgeEmberField: React.FC<ForgeEmberFieldProps> = ({
  variant = 'forge',
  density = 36,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = canvas.clientWidth || 1200;
    let height = canvas.clientHeight || 420;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      width = canvas.clientWidth || 1200;
      height = canvas.clientHeight || 420;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Scale particle count slightly down on narrow mobile viewports for battery efficiency
    const effectiveCount = width < 640 ? Math.max(16, Math.round(density * 0.58)) : density;

    const particles: EmberParticle[] = [];
    for (let i = 0; i < effectiveCount; i += 1) {
      const s1 = Math.sin(i * 19.19 + 7.13) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(i * 47.73 + 23.41) * 28461.1234;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(i * 89.31 + 11.77) * 19283.7465;
      const r3 = s3 - Math.floor(s3);

      const kind: EmberParticle['kind'] =
        i % 7 === 0 ? 'spark' : i % 3 === 0 ? 'ember' : 'dust';

      particles.push({
        x: r1 * width,
        y: r2 * height,
        vx: (r3 - 0.5) * (kind === 'ember' ? 10 : 6),
        vy: -(kind === 'ember' ? 11 + r1 * 14 : kind === 'spark' ? 7 + r2 * 9 : 4 + r3 * 7),
        radius:
          kind === 'spark'
            ? 1.8 + r1 * 1.6
            : kind === 'ember'
              ? 1.4 + r2 * 2.1
              : 0.85 + r3 * 1.6,
        alpha: kind === 'dust' ? 0.16 + r1 * 0.24 : 0.34 + r2 * 0.44,
        phase: r3 * Math.PI * 2,
        // Keep twinkle frequencies well below 1.2 Hz (WCAG 2.3.1 calm motion)
        twinkleSpeed: 0.65 + r1 * 0.85,
        kind,
        hueMix: r2,
      });
    }

    // Track pointer position relative to canvas for gentle ambient drift
    const pointer = { x: -9999, y: -9999, active: false };
    const parentEl = canvas.parentElement;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    if (parentEl && !prefersReducedMotion) {
      parentEl.addEventListener('pointermove', handlePointerMove, { passive: true });
      parentEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    const drawFrame = (timeSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (dt > 0) {
          const sway = Math.sin(timeSec * 0.65 + p.phase) * 9;
          p.x += (p.vx + sway) * dt;
          p.y += p.vy * dt;

          // Subtle pointer breeze deflection
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < 18000) {
              const dist = Math.sqrt(distSq);
              const push = ((134 - dist) / 134) * 34 * dt;
              p.x += (dx / dist) * push;
              p.y += (dy / dist) * push * 0.65;
            }
          }

          // Wrap seamlessly around viewport edges
          if (p.y < -14) {
            p.y = height + 10;
            p.x = ((p.x % width) + width) % width;
          }
          if (p.x < -16) p.x = width + 14;
          if (p.x > width + 16) p.x = -14;
        }

        const yNorm = Math.max(0, Math.min(1, p.y / Math.max(1, height)));
        const verticalFade = Math.sin(yNorm * Math.PI);
        const twinkle = 0.58 + 0.42 * Math.sin(timeSec * p.twinkleSpeed + p.phase);
        const alpha = p.alpha * verticalFade * twinkle;
        if (alpha <= 0.015) continue;

        // Palette selection: Forge (24k gold & warm copper-amber) vs Vault (emerald & burnished gold)
        const isEmerald = variant === 'vault' && p.hueMix > 0.42;
        const coreColor = isEmerald
          ? `rgba(167, 243, 208, ${alpha})`
          : `rgba(254, 243, 199, ${alpha})`;
        const midColor = isEmerald
          ? `rgba(16, 185, 129, ${alpha * 0.52})`
          : `rgba(245, 168, 36, ${alpha * 0.55})`;
        const outerColor = isEmerald
          ? 'rgba(16, 185, 129, 0)'
          : 'rgba(217, 119, 6, 0)';

        if (p.kind === 'spark') {
          // Delicate 4-point Kintsugi calligraphic star spark
          const arm = p.radius * 2.9;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.sin(timeSec * 0.35 + p.phase) * 0.35);

          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, arm * 1.4);
          glow.addColorStop(0, coreColor);
          glow.addColorStop(0.45, midColor);
          glow.addColorStop(1, outerColor);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, arm * 1.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = coreColor;
          ctx.beginPath();
          ctx.moveTo(0, -arm);
          ctx.quadraticCurveTo(0.45, -0.45, arm, 0);
          ctx.quadraticCurveTo(0.45, 0.45, 0, arm);
          ctx.quadraticCurveTo(-0.45, 0.45, -arm, 0);
          ctx.quadraticCurveTo(-0.45, -0.45, 0, -arm);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          // Soft depth-layered ember / bokeh dust orb
          const glowRadius = p.radius * (p.kind === 'ember' ? 3.8 : 2.8);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
          grad.addColorStop(0, coreColor);
          grad.addColorStop(0.42, midColor);
          grad.addColorStop(1, outerColor);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Reduced-motion users get a calm single static atmospheric constellation frame
    if (prefersReducedMotion) {
      drawFrame(2.4, 0);
      return;
    }

    let rafId = 0;
    let lastTs: number | null = null;
    let isVisible = true;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) lastTs = null;
        },
        { threshold: 0.02 }
      );
      observer.observe(canvas);
    }

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize, { passive: true });

    const tick = (ts: number) => {
      if (isVisible && !document.hidden) {
        const dt = lastTs === null ? 0.016 : Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;
        drawFrame(ts / 1000, dt);
      } else {
        lastTs = null;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
      if (parentEl) {
        parentEl.removeEventListener('pointermove', handlePointerMove);
        parentEl.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [variant, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};

/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Snowflake, Volume2, VolumeX, X } from 'lucide-react';

interface SnowflakeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  rotation: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  crystal: boolean;
}

interface GarlandBulb {
  xNorm: number;
  dropPx: number;
  color: string;
  glow: string;
  phase: number;
  speed: number;
}

interface ChristmasModeOverlayProps {
  active: boolean;
  onExitChristmas: () => void;
}

const GARLAND_PALETTE = [
  { color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' }, // Warm Gold
  { color: '#F87171', glow: 'rgba(239, 68, 68, 0.82)' }, // Ruby Red
  { color: '#34D399', glow: 'rgba(16, 185, 129, 0.8)' }, // Pine Emerald
  { color: '#BAE6FD', glow: 'rgba(125, 211, 252, 0.82)' }, // Frost Ice
  { color: '#FBBF24', glow: 'rgba(245, 158, 11, 0.85)' }, // Candle Amber
];

/**
 * Synthesizes a soft, warm music-box / sleigh-bell winter chord via Web Audio API
 * with zero external audio assets.
 */
function playHolidayChime(audioCtxRef: React.MutableRefObject<AudioContext | null>): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Festive major-9th celesta arpeggio (E5 - G#5 - B5 - D#6 - F#6)
    const notes = [659.25, 783.99, 987.77, 1174.66, 1318.51];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, start);

      const hGain = ctx.createGain();
      hGain.gain.setValueAtTime(0.14, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.055, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.15);

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + 1.2);
      harmonic.stop(start + 1.2);
    });
  } catch {
    // Gracefully ignore restricted audio contexts
  }
}

function drawCrystalFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(240, 249, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.85, r * 0.16);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 3) * i;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * r, sin * r);
    // Tiny crystalline chevron branch at 62% along each spoke
    const bx = cos * r * 0.62;
    const by = sin * r * 0.62;
    const branchLen = r * 0.3;
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(angle + 0.65) * branchLen,
      by + Math.sin(angle + 0.65) * branchLen
    );
    ctx.moveTo(bx, by);
    ctx.lineTo(
      bx + Math.cos(angle - 0.65) * branchLen,
      by + Math.sin(angle - 0.65) * branchLen
    );
    ctx.stroke();
  }
  ctx.restore();
}

export const ChristmasModeOverlay: React.FC<ChristmasModeOverlayProps> = ({
  active,
  onExitChristmas,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const flurryBoostRef = useRef(0);
  const statusTimerRef = useRef<number | null>(null);

  const [muted, setMuted] = useState(false);
  const [statusLabel, setStatusLabel] = useState('Holiday Hearth');

  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const triggerFlurry = useCallback(() => {
    flurryBoostRef.current = 1.0;
    setStatusLabel('Winter flurry…');
    if (!mutedRef.current) {
      playHolidayChime(audioCtxRef);
    }
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => {
      setStatusLabel('Holiday Hearth');
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const flakeCount = width < 768 ? 42 : 76;
    const flakes: SnowflakeParticle[] = Array.from({ length: flakeCount }, (_, i) => {
      const crystal = i % 4 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: crystal ? 0.55 + Math.random() * 0.65 : 0.4 + Math.random() * 0.9,
        radius: crystal ? 4.2 + Math.random() * 3.6 : 1.4 + Math.random() * 2.5,
        alpha: crystal ? 0.36 + Math.random() * 0.34 : 0.22 + Math.random() * 0.42,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.014,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.35 + Math.random() * 0.65,
        crystal,
      };
    });

    const bulbCount = width < 640 ? 11 : 19;
    const bulbs: GarlandBulb[] = Array.from({ length: bulbCount }, (_, i) => {
      const t = (i + 0.5) / bulbCount;
      // Gentle scalloped garland swag across top of viewport
      const swag = Math.abs(Math.sin(t * Math.PI * (width < 640 ? 2 : 3))) * 10;
      const tone = GARLAND_PALETTE[i % GARLAND_PALETTE.length];
      return {
        xNorm: t,
        dropPx: 6 + swag,
        color: tone.color,
        glow: tone.glow,
        phase: i * 0.85,
        speed: 0.55 + (i % 3) * 0.22, // Seizure-safe calm < 0.8 Hz breathing
      };
    });

    const pointer = { x: -9999, y: -9999, active: false };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    const drawAtmosphere = (elapsed: number) => {
      // Soft winter frost edge vignette + cozy fireside amber warmth along bottom
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.34,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8
      );
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(0.74, 'rgba(6, 22, 16, 0.14)');
      vig.addColorStop(1, 'rgba(186, 230, 253, 0.085)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      // Gentle bottom fireside hearth glow
      const hearth = ctx.createRadialGradient(
        width * 0.5,
        height * 1.04,
        10,
        width * 0.5,
        height * 1.04,
        Math.min(width * 0.55, 520)
      );
      hearth.addColorStop(0, 'rgba(245, 178, 65, 0.11)');
      hearth.addColorStop(0.5, 'rgba(185, 28, 28, 0.055)');
      hearth.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = hearth;
      ctx.fillRect(0, height * 0.65, width, height * 0.35);

      // Draped evergreen-wire string lights along top edge
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < bulbs.length; i += 1) {
        const bx = bulbs[i].xNorm * width;
        const by = bulbs[i].dropPx;
        if (i === 0) {
          ctx.moveTo(0, 2);
          ctx.lineTo(bx, by);
        } else {
          const prevX = bulbs[i - 1].xNorm * width;
          const prevY = bulbs[i - 1].dropPx;
          ctx.quadraticCurveTo((prevX + bx) * 0.5, Math.max(prevY, by) + 3, bx, by);
        }
      }
      ctx.lineTo(width, 2);
      ctx.strokeStyle = 'rgba(22, 101, 52, 0.52)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (const b of bulbs) {
        const bx = b.xNorm * width;
        const by = b.dropPx;
        const pulse = 0.62 + 0.38 * Math.sin(elapsed * b.speed * Math.PI * 2 + b.phase);

        const halo = ctx.createRadialGradient(bx, by + 3, 0.5, bx, by + 3, 14 + pulse * 6);
        halo.addColorStop(0, b.glow);
        halo.addColorStop(0.45, b.glow.replace(/0\.\d+\)/, `${(0.24 * pulse).toFixed(2)})`));
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(bx, by + 3, 14 + pulse * 6, 0, Math.PI * 2);
        ctx.fill();

        // Crisp vintage teardrop bulb
        ctx.fillStyle = b.color;
        ctx.globalAlpha = 0.72 + pulse * 0.28;
        ctx.beginPath();
        ctx.ellipse(bx, by + 3.5, 2.4, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    };

    const drawSnow = (elapsed: number, animate: boolean) => {
      const boost = flurryBoostRef.current;
      if (animate && boost > 0.005) {
        flurryBoostRef.current = Math.max(0, boost - 0.009);
      }

      for (const f of flakes) {
        if (animate) {
          const windX = Math.sin(elapsed * 0.7 + f.swayPhase) * f.swayAmp + boost * 3.1;
          f.x += f.vx + windX;
          f.y += f.vy * (1 + boost * 1.45);
          f.rotation += f.spin * (1 + boost * 2.2);

          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < 12000) {
              const dist = Math.sqrt(distSq);
              const push = ((110 - dist) / 110) * 1.25;
              f.x += (dx / dist) * push;
              f.y += (dy / dist) * push * 0.45;
            }
          }

          if (f.y > height + 14) {
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 14) f.x = -12;
          if (f.x < -14) f.x = width + 12;
        }

        if (f.crystal) {
          drawCrystalFlake(ctx, f.x, f.y, f.radius, f.rotation, f.alpha);
        } else {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 2.1);
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(224, 242, 254, ${(f.alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      drawAtmosphere(1.2);
      drawSnow(1.2, false);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (!document.hidden) {
        const elapsed = now / 1000;
        ctx.clearRect(0, 0, width, height);
        drawAtmosphere(elapsed);
        drawSnow(elapsed, true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[38]"
      />

      {/* Compact Holiday Hearth & Snow Flurry HUD */}
      <div
        data-christmas-hud="true"
        className="fixed bottom-4 right-4 z-[44] flex items-center gap-1.5 rounded-full border border-red-400/50 bg-[#081A12]/95 px-2.5 py-1.5 text-xs text-amber-50 shadow-[0_12px_32px_rgba(0,0,0,0.65),0_0_20px_rgba(245,196,81,0.16)] backdrop-blur-md transition-all duration-200 sm:bottom-5 sm:right-5"
      >
        <span className="inline-flex items-center gap-1.5 pl-1 font-mono text-[11px] font-semibold text-amber-200">
          <Snowflake className="h-3.5 w-3.5 text-sky-200" aria-hidden="true" />
          <span className="max-w-[132px] truncate">{statusLabel}</span>
        </span>

        <button
          type="button"
          onClick={triggerFlurry}
          className="rounded-full border border-red-400/60 bg-red-600/80 px-2.5 py-1 text-[11px] font-bold text-amber-50 hover:bg-red-500 transition-colors cursor-pointer whitespace-nowrap"
          title="Summon a gentle snow flurry and holiday chime"
        >
          Flurry
        </button>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute holiday chime sounds' : 'Mute holiday chime sounds'}
          title={muted ? 'Unmute holiday chimes' : 'Mute holiday chimes'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-amber-200 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={onExitChristmas}
          aria-label="Exit Christmas Mode"
          title="Exit Christmas Mode"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-amber-200 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  );
};

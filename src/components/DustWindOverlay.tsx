import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Brush, Wind, X } from 'lucide-react';

interface SandParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: string;
  wobblePhase: number;
}

interface DustWindOverlayProps {
  active: boolean;
  onExitDust: () => void;
}

const SAND_COLORS = [
  'rgba(244, 198, 132, ',
  'rgba(232, 168, 85, ',
  'rgba(214, 145, 76, ',
  'rgba(253, 232, 195, ',
  'rgba(198, 128, 68, ',
];

const DUNE_COLUMNS = 96;
const MAX_DUNE_HEIGHT = 76;

export const DustWindOverlay: React.FC<DustWindOverlayProps> = ({
  active,
  onExitDust,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gustBoostRef = useRef(0);
  const duneHeightsRef = useRef<Float32Array>(new Float32Array(DUNE_COLUMNS));
  const [windMph, setWindMph] = useState(14);
  const [isGusting, setIsGusting] = useState(false);

  const triggerGust = useCallback(() => {
    gustBoostRef.current = 1.45;
  }, []);

  const sweepDunes = useCallback(() => {
    const heights = duneHeightsRef.current;
    for (let i = 0; i < heights.length; i++) {
      heights[i] = heights[i] * 0.12;
    }
    gustBoostRef.current = Math.max(gustBoostRef.current, 0.8);
  }, []);

  useEffect(() => {
    if (!active) {
      // Reset CSS wind-shift variables cleanly when leaving Dust mode
      document.documentElement.style.removeProperty('--dust-shift-x');
      document.documentElement.style.removeProperty('--dust-skew');
      document.documentElement.style.removeProperty('--dust-blur');
      document.documentElement.style.removeProperty('--dust-gust');
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed gentle starting sand piles along bottom so dune crests appear immediately
    const dunes = duneHeightsRef.current;
    for (let i = 0; i < DUNE_COLUMNS; i++) {
      const t = i / (DUNE_COLUMNS - 1);
      const naturalWave =
        Math.sin(t * Math.PI * 2.5 + 0.4) * 6 +
        Math.sin(t * Math.PI * 5.2 + 1.3) * 3.5 +
        10;
      dunes[i] = Math.max(4, Math.min(MAX_DUNE_HEIGHT, naturalWave));
    }

    // Create drifting sand particles
    const particleCount = width < 768 ? 110 : 195;
    const particles: SandParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 1.6 + Math.random() * 3.2,
      vy: 0.25 + Math.random() * 0.75,
      size: 1.1 + Math.random() * 2.4,
      alpha: 0.25 + Math.random() * 0.55,
      hue: SAND_COLORS[Math.floor(Math.random() * SAND_COLORS.length)],
      wobblePhase: Math.random() * Math.PI * 2,
    }));

    // Subtle wind kick when moving pointer briskly
    let lastMouseX = 0;
    let lastMouseTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (lastMouseTime > 0) {
        const dx = Math.abs(e.clientX - lastMouseX);
        const dt = Math.max(16, now - lastMouseTime);
        if (dx / dt > 1.8) {
          gustBoostRef.current = Math.min(1.2, gustBoostRef.current + 0.16);
        }
      }
      lastMouseX = e.clientX;
      lastMouseTime = now;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId = 0;
    let startTime = performance.now();
    let lastUiUpdate = 0;

    // Initial welcome breeze gust
    gustBoostRef.current = 0.9;

    const drawDunes = (gustFactor: number) => {
      const colW = width / (DUNE_COLUMNS - 1);

      // Back translucent dune ridge (depth layer)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < DUNE_COLUMNS; i++) {
        const x = i * colW;
        const backH = dunes[(i + 14) % DUNE_COLUMNS] * 0.78 + 8;
        ctx.lineTo(x, height - backH);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const backGrad = ctx.createLinearGradient(0, height - MAX_DUNE_HEIGHT - 16, 0, height);
      backGrad.addColorStop(0, 'rgba(176, 114, 58, 0.34)');
      backGrad.addColorStop(1, 'rgba(92, 54, 24, 0.62)');
      ctx.fillStyle = backGrad;
      ctx.fill();

      // Main foreground sculpted sand piles
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < DUNE_COLUMNS; i++) {
        const x = i * colW;
        const y = height - dunes[i];
        if (i === 0) {
          ctx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * colW;
          const prevY = height - dunes[i - 1];
          const midX = (prevX + x) * 0.5;
          const midY = (prevY + y) * 0.5;
          ctx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
      }
      ctx.lineTo(width, height - dunes[DUNE_COLUMNS - 1]);
      ctx.lineTo(width, height);
      ctx.closePath();

      const frontGrad = ctx.createLinearGradient(0, height - MAX_DUNE_HEIGHT, 0, height);
      frontGrad.addColorStop(0, `rgba(242, 192, 120, ${0.58 + gustFactor * 0.12})`);
      frontGrad.addColorStop(0.45, 'rgba(196, 130, 68, 0.72)');
      frontGrad.addColorStop(1, 'rgba(116, 68, 30, 0.88)');
      ctx.fillStyle = frontGrad;
      ctx.fill();

      // Sunlit golden crest highlight along top of the sand piles
      ctx.beginPath();
      for (let i = 0; i < DUNE_COLUMNS; i++) {
        const x = i * colW;
        const y = height - dunes[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(255, 228, 178, ${0.38 + gustFactor * 0.28})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    };

    const renderStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      drawDunes(0.15);
    };

    if (prefersReducedMotion) {
      renderStaticFrame();
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;

      // Natural desert breeze + periodic gust waves + interactive boost
      const baseWave = 0.35 + 0.25 * Math.sin(elapsed * 0.55);
      const periodicGust = Math.pow(Math.max(0, Math.sin(elapsed * 0.42 - 0.6)), 6) * 1.05;
      gustBoostRef.current = Math.max(0, gustBoostRef.current * 0.975);

      const gustFactor = Math.min(1.65, baseWave + periodicGust + gustBoostRef.current);

      // Push subtle sand-drift variables to CSS so words shift and shimmer in the wind!
      const shiftPx = (gustFactor * 7.5 * Math.sin(elapsed * 2.1 + 0.4) + gustFactor * 4.2).toFixed(2);
      const skewDeg = (-gustFactor * 2.6).toFixed(2);
      const blurPx = (Math.max(0, gustFactor - 0.65) * 0.85).toFixed(2);

      document.documentElement.style.setProperty('--dust-shift-x', `${shiftPx}px`);
      document.documentElement.style.setProperty('--dust-skew', `${skewDeg}deg`);
      document.documentElement.style.setProperty('--dust-blur', `${blurPx}px`);
      document.documentElement.style.setProperty('--dust-gust', gustFactor.toFixed(2));

      // Update HUD readout smoothly every ~250ms
      if (now - lastUiUpdate > 240) {
        lastUiUpdate = now;
        setWindMph(Math.round(9 + gustFactor * 20));
        setIsGusting(gustFactor > 0.85);
      }

      ctx.clearRect(0, 0, width, height);

      // Soft hazy desert wind streaks during strong gusts
      if (gustFactor > 0.55) {
        const streakAlpha = Math.min(0.14, (gustFactor - 0.5) * 0.11);
        const hazeGrad = ctx.createLinearGradient(0, 0, width, height * 0.35);
        hazeGrad.addColorStop(0, `rgba(232, 168, 85, ${streakAlpha})`);
        hazeGrad.addColorStop(0.5, `rgba(253, 224, 171, ${streakAlpha * 0.55})`);
        hazeGrad.addColorStop(1, 'rgba(214, 145, 76, 0)');
        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Advance & draw sand grains + settle grains onto the bottom dunes!
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const speedMult = 1 + gustFactor * 2.45;
        p.x += p.vx * speedMult;
        p.y +=
          p.vy * (0.85 + gustFactor * 0.35) +
          Math.sin(elapsed * 2.4 + p.wobblePhase) * (0.45 + gustFactor * 0.5);

        // Check if grain lands on bottom sand dune pile
        const colIdx = Math.max(
          0,
          Math.min(DUNE_COLUMNS - 1, Math.floor((p.x / Math.max(1, width)) * (DUNE_COLUMNS - 1)))
        );
        const groundY = height - dunes[colIdx];

        if (p.y >= groundY) {
          // Deposit tiny amount of sand into the pile & spread gently to neighbors (avalanche smoothing)
          if (dunes[colIdx] < MAX_DUNE_HEIGHT) {
            const deposit = 0.22 * p.size;
            dunes[colIdx] = Math.min(MAX_DUNE_HEIGHT, dunes[colIdx] + deposit);
            if (colIdx > 0) {
              dunes[colIdx - 1] = Math.min(MAX_DUNE_HEIGHT, dunes[colIdx - 1] + deposit * 0.45);
            }
            if (colIdx < DUNE_COLUMNS - 1) {
              dunes[colIdx + 1] = Math.min(MAX_DUNE_HEIGHT, dunes[colIdx + 1] + deposit * 0.55);
            }
          }
          // Respawn grain on left/top edge
          p.x = -12 - Math.random() * 40;
          p.y = Math.random() * height * 0.92;
        } else if (p.x > width + 20) {
          p.x = -16;
          p.y = Math.random() * height * 0.94;
        }

        // Draw grain (elongates into subtle wind streak during strong gusts)
        const streakLen = p.size * (1.2 + gustFactor * 3.1);
        ctx.beginPath();
        ctx.strokeStyle = `${p.hue}${Math.min(0.88, p.alpha + gustFactor * 0.18).toFixed(2)})`;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - streakLen, p.y - p.vy * 0.9);
        ctx.stroke();
      }

      // Gently shift dune crests rightward in the breeze (saltation drift) + smooth slopes
      if (gustFactor > 0.35) {
        const driftRate = 0.015 * gustFactor;
        for (let i = DUNE_COLUMNS - 1; i > 0; i--) {
          const transfer = dunes[i - 1] * driftRate;
          dunes[i] = Math.min(MAX_DUNE_HEIGHT, dunes[i] + transfer * 0.96);
          dunes[i - 1] = Math.max(4, dunes[i - 1] - transfer);
        }
        // Gentle edge replenishment on the left windward side
        dunes[0] = Math.min(MAX_DUNE_HEIGHT * 0.65, dunes[0] + 0.08 * gustFactor);
      }

      // Natural sand-angle relaxation so piles stay smooth sculptural dunes
      for (let i = 1; i < DUNE_COLUMNS - 1; i++) {
        dunes[i] = dunes[i] * 0.94 + (dunes[i - 1] + dunes[i + 1]) * 0.03;
      }

      drawDunes(gustFactor);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[45]"
      />

      {/* Compact Desert Wind & Sand Pile Controls */}
      <div
        data-dust-hud="true"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-[#24160D]/92 px-2.5 py-1.5 text-xs text-amber-100 shadow-2xl backdrop-blur-md sm:bottom-5 sm:right-5"
      >
        <span className="inline-flex items-center gap-1.5 pl-1 font-mono text-[11px] font-semibold text-amber-300 tabular-nums">
          <Wind
            className={`h-3.5 w-3.5 ${isGusting ? 'text-amber-200 animate-pulse' : 'text-amber-400'}`}
            aria-hidden="true"
          />
          <span>{isGusting ? 'Gust' : 'Breeze'} {windMph} mph</span>
        </span>

        <button
          type="button"
          onClick={triggerGust}
          className="rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500 hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap"
          title="Kick up a gust of desert wind"
        >
          Gust
        </button>

        <button
          type="button"
          onClick={sweepDunes}
          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-amber-100 hover:border-amber-300/50 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
          title="Sweep down the piled sand dunes"
        >
          <Brush className="h-3 w-3" aria-hidden="true" />
          <span>Sweep</span>
        </button>

        <button
          type="button"
          onClick={onExitDust}
          aria-label="Exit Desert Dust Mode"
          title="Exit Desert Dust Mode"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-amber-200 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  );
};

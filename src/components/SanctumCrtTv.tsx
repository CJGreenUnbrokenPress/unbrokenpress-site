/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useRef } from 'react';

interface SanctumCrtTvProps {
  calmLights: boolean;
  label: string;
  subLabel: string;
  pausedLabel: string;
}

/**
 * Vintage B&W Corner CRT Television playing a 100% procedural HTML5 Canvas
 * 1929 "The Skeleton Dance"-inspired noir silhouette vignette.
 * Zero YouTube embeds; honors Calm Lights & prefers-reduced-motion.
 */
export const SanctumCrtTv: React.FC<SanctumCrtTvProps> = ({
  calmLights,
  label,
  subLabel,
  pausedLabel,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = 220;
    const height = 142;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const drawSkeleton = (
      cx: number,
      groundY: number,
      scale: number,
      t: number,
      phaseOffset: number
    ) => {
      // Smooth, playful 1929 bounce (< 1.5 Hz — strictly WCAG 2.3.1 safe)
      const beat = t * 2.4 + phaseOffset;
      const bounce = Math.abs(Math.sin(beat)) * 7 * scale;
      const sway = Math.sin(beat * 0.5) * 5 * scale;
      const armWave = Math.sin(beat) * 0.72;
      const legKick = Math.sin(beat) * 8 * scale;

      const hipY = groundY - 22 * scale - bounce;
      const shoulderY = hipY - 21 * scale;
      const headY = shoulderY - 10 * scale;
      const torsoX = cx + sway * 0.5;

      ctx.save();
      ctx.strokeStyle = 'rgba(238, 236, 224, 0.92)';
      ctx.fillStyle = 'rgba(238, 236, 224, 0.94)';
      ctx.lineWidth = Math.max(1.5, 2.2 * scale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Spine
      ctx.beginPath();
      ctx.moveTo(torsoX, shoulderY);
      ctx.lineTo(cx + sway * 0.2, hipY);
      ctx.stroke();

      // Ribcage (3 arched vintage xylophone ribs)
      for (let r = 0; r < 3; r++) {
        const ry = shoulderY + (4 + r * 4.2) * scale;
        const rw = (8 - r * 1.1) * scale;
        ctx.beginPath();
        ctx.moveTo(torsoX - rw, ry);
        ctx.quadraticCurveTo(torsoX, ry - 1.6 * scale, torsoX + rw, ry);
        ctx.stroke();
      }

      // Pelvis
      ctx.beginPath();
      ctx.moveTo(cx + sway * 0.2 - 5.5 * scale, hipY);
      ctx.lineTo(cx + sway * 0.2 + 5.5 * scale, hipY);
      ctx.stroke();

      // Left & right arms dancing rhythmically
      const lElbowX = torsoX - 10 * scale;
      const lElbowY = shoulderY + Math.sin(beat) * 6 * scale;
      const lHandX = lElbowX - Math.cos(armWave) * 9 * scale;
      const lHandY = lElbowY - Math.sin(armWave + 0.6) * 10 * scale;

      const rElbowX = torsoX + 10 * scale;
      const rElbowY = shoulderY - Math.sin(beat) * 6 * scale;
      const rHandX = rElbowX + Math.cos(armWave) * 9 * scale;
      const rHandY = rElbowY + Math.sin(armWave - 0.6) * 10 * scale;

      ctx.beginPath();
      ctx.moveTo(torsoX - 3 * scale, shoulderY + 1 * scale);
      ctx.lineTo(lElbowX, lElbowY);
      ctx.lineTo(lHandX, lHandY);
      ctx.moveTo(torsoX + 3 * scale, shoulderY + 1 * scale);
      ctx.lineTo(rElbowX, rElbowY);
      ctx.lineTo(rHandX, rHandY);
      ctx.stroke();

      // Legs with playful rubber-hose knee bend
      const hipX = cx + sway * 0.2;
      const lKneeX = hipX - 6 * scale + legKick * 0.35;
      const lKneeY = hipY + 11 * scale;
      const lFootX = hipX - 8 * scale - legKick * 0.45;
      const lFootY = groundY - Math.max(0, Math.sin(beat) * 6 * scale);

      const rKneeX = hipX + 6 * scale + legKick * 0.35;
      const rKneeY = hipY + 11 * scale;
      const rFootX = hipX + 8 * scale + legKick * 0.45;
      const rFootY = groundY - Math.max(0, -Math.sin(beat) * 6 * scale);

      ctx.beginPath();
      ctx.moveTo(hipX - 3.5 * scale, hipY);
      ctx.lineTo(lKneeX, lKneeY);
      ctx.lineTo(lFootX, lFootY);
      ctx.moveTo(hipX + 3.5 * scale, hipY);
      ctx.lineTo(rKneeX, rKneeY);
      ctx.lineTo(rFootX, rFootY);
      ctx.stroke();

      // Skull & jaw
      ctx.beginPath();
      ctx.arc(torsoX, headY, 6.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(torsoX - 3.2 * scale, headY + 3.8 * scale, 6.4 * scale, 3.2 * scale);

      // Dark hollow eyes & grin
      ctx.fillStyle = '#0D0E10';
      ctx.beginPath();
      ctx.arc(torsoX - 2.2 * scale, headY - 0.4 * scale, 1.5 * scale, 0, Math.PI * 2);
      ctx.arc(torsoX + 2.2 * scale, headY - 0.4 * scale, 1.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = (elapsedSec: number) => {
      // Monochrome CRT phosphor backdrop
      const sky = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        12,
        width * 0.5,
        height * 0.5,
        width * 0.72
      );
      sky.addColorStop(0, '#2A2C2F');
      sky.addColorStop(0.65, '#131517');
      sky.addColorStop(1, '#050607');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Full harvest moon glow
      ctx.save();
      const moonX = 166;
      const moonY = 34;
      const moonHalo = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 44);
      moonHalo.addColorStop(0, 'rgba(244, 244, 232, 0.34)');
      moonHalo.addColorStop(1, 'rgba(244, 244, 232, 0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(238, 238, 224, 0.88)';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Crooked silhouette trees & tombstone hillside
      ctx.fillStyle = '#070809';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, 108);
      ctx.quadraticCurveTo(60, 98, 114, 106);
      ctx.quadraticCurveTo(170, 114, width, 102);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Left crooked tree silhouette
      ctx.strokeStyle = '#0B0C0E';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(20, 112);
      ctx.quadraticCurveTo(14, 78, 28, 44);
      ctx.moveTo(22, 74);
      ctx.quadraticCurveTo(38, 62, 52, 54);
      ctx.moveTo(20, 62);
      ctx.quadraticCurveTo(6, 48, 2, 34);
      ctx.stroke();

      // Tilted vintage gravestone silhouettes
      ctx.fillStyle = '#191B1E';
      ctx.save();
      ctx.translate(42, 106);
      ctx.rotate(-0.12);
      ctx.fillRect(-7, -16, 14, 16);
      ctx.beginPath();
      ctx.arc(0, -16, 7, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(184, 108);
      ctx.rotate(0.1);
      ctx.fillRect(-6, -14, 12, 14);
      ctx.beginPath();
      ctx.arc(0, -14, 6, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      // Three articulated 1929 Skeleton Dance silhouettes
      drawSkeleton(66, 116, 0.72, elapsedSec, 0);
      drawSkeleton(112, 122, 0.94, elapsedSec, 1.05);
      drawSkeleton(156, 117, 0.76, elapsedSec, 2.1);

      // Subtle floating musical eighth-notes above the center dancer
      const noteRise = (elapsedSec * 12) % 24;
      ctx.fillStyle = `rgba(235, 235, 224, ${(0.55 - (noteRise / 24) * 0.45).toFixed(2)})`;
      ctx.font = 'bold 11px serif';
      ctx.fillText('♪', 94 + Math.sin(elapsedSec * 1.4) * 4, 46 - noteRise * 0.5);
      ctx.fillText('♫', 128 + Math.cos(elapsedSec * 1.2) * 4, 52 - ((noteRise + 10) % 24) * 0.5);

      // CRT horizontal scanlines (steady, non-strobing)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
      for (let y = 0; y < height; y += 3) {
        ctx.fillRect(0, y, width, 1);
      }

      // Soft curved tube glass vignette
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        width * 0.24,
        width * 0.5,
        height * 0.5,
        width * 0.65
      );
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(0, 0, 0, 0.72)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);
    };

    if (calmLights || prefersReducedMotion) {
      drawFrame(1.2);
      return;
    }

    let rafId = 0;
    const startMs = performance.now();

    const loop = (now: number) => {
      const elapsedSec = (now - startMs) / 1000;
      drawFrame(elapsedSec);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [calmLights]);

  return (
    <div className="relative w-full max-w-[264px] shrink-0 rounded-lg border border-amber-500/35 bg-gradient-to-b from-[#231B15] via-[#17120E] to-[#0E0B09] p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,220,160,0.14)]">
      <div className="flex items-start gap-2.5">
        {/* CRT Tube Screen */}
        <div className="relative flex-1 overflow-hidden rounded-[14px] border-2 border-zinc-800 bg-black shadow-[inset_0_0_16px_rgba(255,255,255,0.08)]">
          <canvas
            ref={canvasRef}
            width={220}
            height={142}
            aria-label="Vintage black and white television showing a procedural dancing skeleton silhouette"
            className="block h-[116px] w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[12px] bg-gradient-to-br from-white/10 via-transparent to-black/35"
          />
        </div>

        {/* Bakelite Rotary Knobs & Speaker Grille */}
        <div className="flex w-7 shrink-0 flex-col items-center justify-between self-stretch py-1">
          <div className="flex flex-col items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border border-amber-300/40 bg-zinc-900 shadow-inner"
            />
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border border-amber-300/30 bg-zinc-900 shadow-inner"
            />
          </div>
          <div aria-hidden="true" className="flex w-full flex-col gap-1 px-0.5 opacity-60">
            <span className="h-[2px] w-full rounded-full bg-zinc-700" />
            <span className="h-[2px] w-full rounded-full bg-zinc-700" />
            <span className="h-[2px] w-full rounded-full bg-zinc-700" />
            <span className="h-[2px] w-full rounded-full bg-zinc-700" />
          </div>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              calmLights ? 'bg-amber-600/60' : 'bg-amber-300 shadow-[0_0_6px_rgba(252,211,77,0.9)]'
            }`}
          />
        </div>
      </div>

      {/* Engraved Brass Plaque */}
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-amber-500/20 pt-1.5">
        <span className="font-mono text-[9px] font-semibold tracking-wider text-amber-300/90 uppercase">
          {label}
        </span>
        <span className="truncate font-mono text-[9px] text-zinc-400">
          {calmLights ? pausedLabel : subLabel}
        </span>
      </div>
    </div>
  );
};

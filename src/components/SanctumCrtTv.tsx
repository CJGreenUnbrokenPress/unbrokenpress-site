/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useRef, useState } from 'react';
import type { SanctumLang } from '../data/sanctumData';

type CrtChannel = 'ch1' | 'ch2' | 'ch3' | 'off';

interface SanctumCrtTvProps {
  calmLights: boolean;
  lang: SanctumLang;
  unlockedCount: number;
  pausedLabel: string;
  onRotaryClick?: () => void;
  onDuckSqueak?: () => void;
}

/**
 * Detailed miniature vintage CRT Television SVG icon featuring curved phosphor glass screen,
 * rotary VHF/UHF tuning dials, horizontal speaker louvers, and angled rabbit-ear antennas.
 */
export const SanctumCrtTvIcon: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = 'shrink-0', size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Chrome rabbit-ear antennas with brass finial tips */}
    <path
      d="M12.5 7.8L7.2 2.4M15.5 7.8L20.8 2.4"
      stroke="#D4D4D8"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="6.8" cy="2.1" r="1.05" fill="#FDE68A" />
    <circle cx="21.2" cy="2.1" r="1.05" fill="#FDE68A" />
    <path d="M11.2 8.2C11.8 6.8 16.2 6.8 16.8 8.2" fill="#8C6420" />

    {/* Walnut & Bakelite rounded CRT cabinet body */}
    <rect
      x="2.2"
      y="7.8"
      width="23.6"
      height="16.4"
      rx="3.2"
      fill="url(#miniCrtWood)"
      stroke="#E5B85C"
      strokeWidth="1"
    />
    {/* Cabinet feet */}
    <rect x="5" y="24.2" width="3.2" height="1.5" rx="0.6" fill="#785418" />
    <rect x="19.8" y="24.2" width="3.2" height="1.5" rx="0.6" fill="#785418" />

    {/* Recessed curved glass CRT screen with warm phosphor glow */}
    <path
      d="M5.2 10.6C8.6 9.8 13.8 9.8 17.2 10.6C17.8 13.2 17.8 18.6 17.2 21.2C13.8 22 8.6 22 5.2 21.2C4.6 18.6 4.6 13.2 5.2 10.6Z"
      fill="url(#miniCrtPhosphor)"
      stroke="#09090B"
      strokeWidth="1.1"
    />
    {/* Subtle scanlines & top-left curved glass specular highlight */}
    <path
      d="M6.2 12.2C8.4 11.4 11.4 11.3 13.6 11.8"
      stroke="#FFFBEB"
      strokeOpacity="0.45"
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    <path
      d="M5.8 15.2H16.6M5.8 17.6H16.6M5.8 19.8H16.6"
      stroke="#09090B"
      strokeOpacity="0.28"
      strokeWidth="0.6"
    />

    {/* Right-side rotary VHF & UHF dials */}
    <circle cx="21.4" cy="12" r="1.85" fill="#181410" stroke="#F3D479" strokeWidth="0.85" />
    <line x1="21.4" y1="12" x2="22.4" y2="11" stroke="#FDE68A" strokeWidth="0.8" strokeLinecap="round" />
    <circle cx="21.4" cy="16.1" r="1.55" fill="#181410" stroke="#D4A442" strokeWidth="0.8" />
    <line x1="21.4" y1="16.1" x2="22.2" y2="16.8" stroke="#FDE68A" strokeWidth="0.75" strokeLinecap="round" />

    {/* Horizontal speaker louver slats */}
    <path
      d="M19.5 19.2H23.3M19.5 20.6H23.3M19.5 22H23.3"
      stroke="#090705"
      strokeWidth="0.85"
      strokeLinecap="round"
    />

    <defs>
      <linearGradient id="miniCrtWood" x1="2" y1="7.5" x2="26" y2="24.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B2B1E" />
        <stop offset="0.5" stopColor="#231912" />
        <stop offset="1" stopColor="#120D0A" />
      </linearGradient>
      <radialGradient id="miniCrtPhosphor" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.5 15) rotate(25) scale(7.5 6.5)">
        <stop stopColor="#A7F3D0" stopOpacity="0.85" />
        <stop offset="0.55" stopColor="#1E3A3A" />
        <stop offset="1" stopColor="#091114" />
      </radialGradient>
    </defs>
  </svg>
);

const CHANNEL_ORDER: CrtChannel[] = ['ch1', 'ch2', 'ch3', 'off'];

const CHANNEL_META: Record<
  CrtChannel,
  {
    code: string;
    rotateClass: string;
    enTitle: string;
    esTitle: string;
  }
> = {
  ch1: {
    code: 'CH 1',
    rotateClass: '-rotate-45',
    enTitle: '1928 Steamboat Duck & Acorn',
    esTitle: '1928 Pato de Vapor y Bellota',
  },
  ch2: {
    code: 'CH 2',
    rotateClass: '-rotate-12',
    enTitle: 'Starlight Moon & Little Bat',
    esTitle: 'Luna Estelar y Murciélago',
  },
  ch3: {
    code: 'CH 3',
    rotateClass: 'rotate-[32deg]',
    enTitle: 'Kintsugi Harmonic Scope',
    esTitle: 'Osciloscopio Kintsugi',
  },
  off: {
    code: 'OFF',
    rotateClass: 'rotate-[112deg]',
    enTitle: 'Standby · Keystone Emblem',
    esTitle: 'Reposo · Clave Kintsugi',
  },
};

const EASTER_COPY: Record<
  SanctumLang,
  {
    duckAria: string;
    duckQuip: string;
    makerAria: string;
    makerQuip: string;
    knobAria: (current: string, next: string) => string;
    canvasAria: (title: string) => string;
  }
> = {
  en: {
    duckAria: 'Golden Kintsugi Rubber Duck — click for a secret quip',
    duckQuip: 'Quack! Enough acorns for winter, zero rubble in the vault.',
    makerAria: 'Unbroken Tube Co. Channel C105 engraved maker tag',
    makerQuip: 'Lords build thrones. We hold the ceiling—and tune the reception.',
    knobAria: (current, next) =>
      `Studio Monitor channel selector (${current}). Click to tune to ${next}.`,
    canvasAria: (title) => `3-Channel Bakelite and Brass Studio Monitor — ${title}`,
  },
  es: {
    duckAria: 'Pato de hule dorado Kintsugi — clic para un guiño secreto',
    duckQuip: '¡Cuac! Suficientes bellotas para el invierno.',
    makerAria: 'Placa grabada Unbroken Tube Co. Canal C105',
    makerQuip: 'Los señores construyen tronos. Nosotros sostenemos el techo—y sintonizamos la señal.',
    knobAria: (current, next) =>
      `Selector de canal del monitor (${current}). Clic para sintonizar ${next}.`,
    canvasAria: (title) => `Monitor de Estudio de Baquelita y Latón — ${title}`,
  },
};

const LOGICAL_W = 248;
const LOGICAL_H = 160;

// Authentic 75% SMPTE NTSC Color Bars palette
const SMPTE_TOP_BARS = [
  '#B4B4B4', // 75% Gray
  '#B4B410', // 75% Yellow
  '#10B4B4', // 75% Cyan
  '#10B410', // 75% Green
  '#B410B4', // 75% Magenta
  '#B41010', // 75% Red
  '#1010B4', // 75% Blue
];

const SMPTE_CASTELLATIONS = [
  '#1010B4', // Blue
  '#121212', // Black
  '#B410B4', // Magenta
  '#121212', // Black
  '#10B4B4', // Cyan
  '#121212', // Black
  '#B4B4B4', // Gray
];

/**
 * Draw authentic 75% SMPTE NTSC Color Bars frame (upper 67% 7-bar test pattern,
 * middle 8% castellation strip, lower 25% -I / White / +Q / PLUGE black-level blocks).
 */
function drawSmpteColorBarsPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
): void {
  const barW = w / 7;
  const topH = h * 0.67;
  const midH = h * 0.08;
  const botY = topH + midH;
  const botH = h - botY;

  // Upper 67%: 75% SMPTE NTSC primary/secondary bars
  for (let i = 0; i < 7; i += 1) {
    ctx.fillStyle = SMPTE_TOP_BARS[i];
    ctx.fillRect(i * barW, 0, barW + 0.6, topH + 0.5);
  }

  // Middle 8%: Reverse castellations
  for (let i = 0; i < 7; i += 1) {
    ctx.fillStyle = SMPTE_CASTELLATIONS[i];
    ctx.fillRect(i * barW, topH, barW + 0.6, midH + 0.5);
  }

  // Lower 25%: -I, 100% White, +Q, Black, and 3-step PLUGE strip
  const quadW = (w * 5) / 28; // matches broadcast 5/7 width split into 4 equal blocks
  ctx.fillStyle = '#10466A'; // -I
  ctx.fillRect(0, botY, quadW + 0.5, botH);
  ctx.fillStyle = '#EBEBEB'; // 100% White
  ctx.fillRect(quadW, botY, quadW + 0.5, botH);
  ctx.fillStyle = '#481076'; // +Q
  ctx.fillRect(quadW * 2, botY, quadW + 0.5, botH);
  ctx.fillStyle = '#121212'; // Reference Black
  ctx.fillRect(quadW * 3, botY, quadW + 0.5, botH);

  // PLUGE (Picture Line-Up Generation Equipment): -4 IRE / 0 IRE / +4 IRE + reference black
  const plugeStart = quadW * 4;
  const plugeTotal = barW;
  const plugeStep = plugeTotal / 3;
  ctx.fillStyle = '#090909'; // Super-black (-4 IRE)
  ctx.fillRect(plugeStart, botY, plugeStep + 0.5, botH);
  ctx.fillStyle = '#121212'; // Reference black (0 IRE)
  ctx.fillRect(plugeStart + plugeStep, botY, plugeStep + 0.5, botH);
  ctx.fillStyle = '#1D1D1D'; // +4 IRE calibration step
  ctx.fillRect(plugeStart + plugeStep * 2, botY, plugeStep + 0.5, botH);

  // Final rightmost reference black block
  ctx.fillStyle = '#121212';
  ctx.fillRect(plugeStart + plugeTotal, botY, w - (plugeStart + plugeTotal), botH);
}

/**
 * Draw nostalgic analog upward-rolling Vertical-Hold (V-HOLD) 75% SMPTE Color Bar shift.
 * Smooth, slow (<0.6 Hz), translucent, zero strobing (WCAG 2.3.1 compliant).
 * @param rollProgress 0..1 smooth progress of the upward vertical-hold transit
 */
function drawUpwardSmpteVerticalRoll(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rollProgress: number
): void {
  if (rollProgress <= 0 || rollProgress >= 1) return;

  // Smooth fade-in and fade-out envelope (zero abrupt flash)
  const envelope =
    rollProgress < 0.16
      ? rollProgress / 0.16
      : rollProgress > 0.82
        ? (1 - rollProgress) / 0.18
        : 1;
  const smoothEnv = envelope * envelope * (3 - 2 * envelope);

  // Smooth upward scroll from bottom (+h) through 0 to top (-h)
  const totalSpan = h + 24;
  const scrollY = h - rollProgress * (totalSpan * 1.12);
  const blankBarH = 14;

  ctx.save();
  // Translucent SMPTE color bar frame rolling upward with subtle horizontal RGB chroma shift
  const mainAlpha = 0.72 * smoothEnv;

  // Subtle horizontal Red/Cyan analog chroma offset pass (±1.6px)
  ctx.save();
  ctx.globalAlpha = mainAlpha * 0.22;
  ctx.translate(-1.6, scrollY);
  drawSmpteColorBarsPattern(ctx, w, h);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = mainAlpha * 0.2;
  ctx.translate(1.6, scrollY);
  drawSmpteColorBarsPattern(ctx, w, h);
  ctx.restore();

  // Primary 75% SMPTE Color Bar pass scrolling smoothly upward
  ctx.save();
  ctx.globalAlpha = mainAlpha;
  ctx.translate(0, scrollY);
  drawSmpteColorBarsPattern(ctx, w, h);
  ctx.restore();

  // Dark horizontal Vertical Sync-Blanking Bar leading the upward roll
  const barY = scrollY - blankBarH;
  ctx.save();
  ctx.globalAlpha = 0.88 * smoothEnv;
  const blankGrad = ctx.createLinearGradient(0, barY - 3, 0, barY + blankBarH + 3);
  blankGrad.addColorStop(0, 'rgba(6, 7, 10, 0)');
  blankGrad.addColorStop(0.2, 'rgba(6, 7, 10, 0.94)');
  blankGrad.addColorStop(0.8, 'rgba(6, 7, 10, 0.94)');
  blankGrad.addColorStop(1, 'rgba(6, 7, 10, 0)');
  ctx.fillStyle = blankGrad;
  ctx.fillRect(0, barY - 3, w, blankBarH + 6);

  // Subtle analog VITS telemetry white calibration dashes inside the sync-blanking bar
  ctx.fillStyle = `rgba(235, 238, 245, ${0.35 * smoothEnv})`;
  for (let d = 0; d < 12; d += 1) {
    const dx = 14 + d * 19;
    const dw = d % 3 === 0 ? 9 : 4;
    ctx.fillRect(dx, barY + 5, dw, 1.1);
  }
  ctx.fillRect(10, barY + blankBarH - 3, w - 20, 0.7);
  ctx.restore();

  // Soft trailing sync-blanking bar at the bottom edge of the SMPTE block
  const tailBarY = scrollY + h;
  if (tailBarY > -blankBarH && tailBarY < h + blankBarH) {
    ctx.save();
    ctx.globalAlpha = 0.82 * smoothEnv;
    ctx.fillStyle = 'rgba(6, 7, 10, 0.9)';
    ctx.fillRect(0, tailBarY, w, blankBarH);
    ctx.restore();
  }

  // Subtle broadcast V-HOLD micro-OSD tag in lower-right during the roll
  ctx.fillStyle = `rgba(248, 244, 224, ${0.62 * smoothEnv})`;
  ctx.font = '600 7px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('V-HOLD · NTSC 75%', w - 8, h - 7);
  ctx.restore();
}

/**
 * Shared Trinitron curved-CRT glass finish: fine horizontal scanlines, delicate vertical
 * RGB aperture-grille phosphor triads, soft analog film grain, curved glass specular arc,
 * and deep cinema bezel vignette.
 */
function drawTrinitronCrtFinish(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  bloomColor: string,
  tSec: number,
  isStatic: boolean,
  scanlineAlpha = 0.16
): void {
  // Subtle radial phosphor bloom from screen center
  const bloom = ctx.createRadialGradient(w * 0.5, h * 0.46, 8, w * 0.5, h * 0.5, w * 0.64);
  bloom.addColorStop(0, bloomColor);
  bloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, w, h);

  // Fine Trinitron vertical RGB aperture-grille micro-stripes (subtle, high-craft)
  ctx.save();
  for (let x = 0; x < w; x += 3) {
    ctx.fillStyle = 'rgba(255, 80, 80, 0.025)';
    ctx.fillRect(x, 0, 1, h);
    ctx.fillStyle = 'rgba(80, 255, 120, 0.022)';
    ctx.fillRect(x + 1, 0, 1, h);
    ctx.fillStyle = 'rgba(80, 140, 255, 0.025)';
    ctx.fillRect(x + 2, 0, 1, h);
  }
  ctx.restore();

  // Ultra-fine horizontal scanlines
  ctx.fillStyle = `rgba(0, 0, 0, ${scanlineAlpha})`;
  for (let y = 0; y < h; y += 2) {
    ctx.fillRect(0, y, w, 0.72);
  }

  // Soft organic film grain (gentle drift, non-strobing)
  const grainSeed = isStatic ? 1 : Math.floor(tSec * 6) % 12;
  ctx.fillStyle = 'rgba(255, 250, 236, 0.065)';
  for (let g = 0; g < 24; g += 1) {
    const gx = ((g * 61 + grainSeed * 37) % w + w) % w;
    const gy = ((g * 43 + grainSeed * 29) % h + h) % h;
    ctx.fillRect(gx, gy, 1, 1);
  }

  // Curved glass specular crescent highlight (top-left)
  ctx.save();
  const glare = ctx.createLinearGradient(0, 0, w * 0.58, h * 0.52);
  glare.addColorStop(0, 'rgba(255, 250, 240, 0.14)');
  glare.addColorStop(0.32, 'rgba(255, 250, 240, 0.03)');
  glare.addColorStop(1, 'rgba(255, 250, 240, 0)');
  ctx.fillStyle = glare;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.68, 0);
  ctx.quadraticCurveTo(w * 0.28, h * 0.26, 0, h * 0.64);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Deep curved CRT shadow bezel vignette
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.26, w * 0.5, h * 0.5, w * 0.72);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.74, 'rgba(5, 6, 9, 0.28)');
  vig.addColorStop(1, 'rgba(2, 3, 5, 0.76)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

/**
 * CH 1 — 1928 Steamboat Rubber Duck & Acorn (Multi-Value Silver-Nitrate Cinema Shading)
 */
function drawChannelSteamboat(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.save();
  const sx = w / 220;
  const sy = h / 142;
  ctx.scale(sx, sy);

  const vw = 220;
  const vh = 142;

  // Multi-value silver-nitrate cinema sky with warm upper vignette & sunlit horizon haze
  const sky = ctx.createLinearGradient(0, 0, 0, vh);
  sky.addColorStop(0, '#afa695');
  sky.addColorStop(0.35, '#ddd5c4');
  sky.addColorStop(0.62, '#f2ecde');
  sky.addColorStop(0.64, '#bcb3a0');
  sky.addColorStop(1, '#787164');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, vw, vh);

  // Soft sunlit cinema backlight behind horizon
  const sunGlow = ctx.createRadialGradient(112, 74, 6, 112, 74, 92);
  sunGlow.addColorStop(0, 'rgba(255, 251, 240, 0.65)');
  sunGlow.addColorStop(0.55, 'rgba(246, 238, 220, 0.18)');
  sunGlow.addColorStop(1, 'rgba(246, 238, 220, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, vw, vh);

  // Distant atmospheric riverbanks silhouette
  ctx.fillStyle = 'rgba(92, 86, 76, 0.34)';
  ctx.beginPath();
  ctx.moveTo(0, 96);
  ctx.bezierCurveTo(38, 84, 72, 92, 116, 88);
  ctx.bezierCurveTo(156, 84, 188, 79, vw, 90);
  ctx.lineTo(vw, 108);
  ctx.lineTo(0, 108);
  ctx.closePath();
  ctx.fill();

  // Parallax volumetric shaded vintage clouds
  const drawCloud = (cx: number, cy: number, scale: number, alpha: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    const cGrad = ctx.createLinearGradient(0, -14, 0, 8);
    cGrad.addColorStop(0, `rgba(255, 253, 246, ${alpha})`);
    cGrad.addColorStop(0.68, `rgba(232, 224, 208, ${alpha})`);
    cGrad.addColorStop(1, `rgba(170, 160, 144, ${alpha * 0.9})`);
    ctx.fillStyle = cGrad;
    ctx.strokeStyle = 'rgba(34, 30, 25, 0.28)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(-22, 6);
    ctx.bezierCurveTo(-24, -2, -16, -8, -9, -5);
    ctx.bezierCurveTo(-6, -14, 7, -14, 10, -5);
    ctx.bezierCurveTo(18, -8, 25, -1, 22, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  const c1x = ((t * 5.2) % (vw + 68)) - 34;
  const c2x = ((t * 3.1 + 135) % (vw + 68)) - 34;
  drawCloud(c1x, 22, 0.85, 0.9);
  drawCloud(c2x, 35, 0.64, 0.72);

  // Midground shaded rolling river water with horizontal shimmer bands
  const waterY = 104;
  const waterGrad = ctx.createLinearGradient(0, waterY - 4, 0, vh);
  waterGrad.addColorStop(0, '#5a544a');
  waterGrad.addColorStop(0.45, '#33302b');
  waterGrad.addColorStop(1, '#141311');
  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.moveTo(0, vh);
  for (let x = 0; x <= vw; x += 6) {
    const wy = waterY - 2 + Math.sin(x * 0.055 - t * 1.55) * 2.0;
    ctx.lineTo(x, wy);
  }
  ctx.lineTo(vw, vh);
  ctx.closePath();
  ctx.fill();

  // Steamboat wooden deck & curved hull with directional cinema lighting
  const bob = Math.sin(t * 2.0) * 1.5;
  ctx.save();
  ctx.translate(0, bob);

  const hullGrad = ctx.createLinearGradient(0, 105, 0, 127);
  hullGrad.addColorStop(0, '#3a352f');
  hullGrad.addColorStop(0.45, '#1e1c19');
  hullGrad.addColorStop(1, '#0e0d0c');
  ctx.fillStyle = hullGrad;
  ctx.beginPath();
  ctx.moveTo(14, 107);
  ctx.quadraticCurveTo(vw * 0.5, 114, vw - 14, 107);
  ctx.lineTo(vw - 22, 122);
  ctx.quadraticCurveTo(vw * 0.5, 128, 22, 122);
  ctx.closePath();
  ctx.fill();

  // Cast soft deck shadows beneath Captain Duck, Clanker, and Barrel
  ctx.fillStyle = 'rgba(10, 9, 8, 0.55)';
  ctx.beginPath();
  ctx.ellipse(76, 109, 18, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(132, 109.5, 12, 2.8, 0, 0, Math.PI * 2);
  ctx.ellipse(186, 110, 14, 3.1, 0, 0, Math.PI * 2);
  ctx.fill();

  // Thin ivory deck gunwale trim
  ctx.strokeStyle = '#efe9da';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(20, 111.5);
  ctx.quadraticCurveTo(vw * 0.5, 117.5, vw - 20, 111.5);
  ctx.stroke();

  // Rotating multi-spoke paddlewheel / helm with beveled rim shading
  const wheelX = 33;
  const wheelY = 93;
  const wheelR = 20;
  ctx.save();
  ctx.translate(wheelX, wheelY);
  ctx.rotate(t * 1.12);

  ctx.strokeStyle = '#191816';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(0, 0, wheelR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#ece6d8';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(0, 0, wheelR - 3.2, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    ctx.strokeStyle = '#1b1917';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * (wheelR + 4.5), Math.sin(a) * (wheelR + 4.5));
    ctx.stroke();
    ctx.fillStyle = '#25221e';
    ctx.beginPath();
    ctx.arc(Math.cos(a) * (wheelR + 4.5), Math.sin(a) * (wheelR + 4.5), 2.0, 0, Math.PI * 2);
    ctx.fill();
  }

  const hubGrad = ctx.createRadialGradient(-1, -1, 0.5, 0, 0, 4.6);
  hubGrad.addColorStop(0, '#fffdf5');
  hubGrad.addColorStop(1, '#bdb4a2');
  ctx.fillStyle = hubGrad;
  ctx.strokeStyle = '#191816';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- ROOM C105 CAPTAIN RUBBER DUCK (Multi-value Volumetric Shading) ---
  const duckX = 76;
  const duckY = 96 + Math.sin(t * 2.6) * 1.3;
  const duckTilt = Math.sin(t * 2.0) * 0.05;
  ctx.save();
  ctx.translate(duckX, duckY);
  ctx.rotate(duckTilt);

  const duckBodyGrad = ctx.createRadialGradient(-2, -4, 3, 2, 4, 21);
  duckBodyGrad.addColorStop(0, '#fffdf6');
  duckBodyGrad.addColorStop(0.58, '#eee6d4');
  duckBodyGrad.addColorStop(1, '#afa591');
  ctx.fillStyle = duckBodyGrad;
  ctx.strokeStyle = '#161513';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.bezierCurveTo(-18, -6, -8, -10, 4, -8);
  ctx.bezierCurveTo(16, -7, 19, 3, 14, 9);
  ctx.bezierCurveTo(6, 13, -10, 13, -16, 8);
  ctx.quadraticCurveTo(-22, 4, -18, -1);
  ctx.quadraticCurveTo(-15, 1, -16, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Shaded flapping wing
  const wingFlap = Math.sin(t * 2.9) * 0.15;
  ctx.save();
  ctx.translate(-3, 2);
  ctx.rotate(wingFlap);
  const wingGrad = ctx.createLinearGradient(-7, -5, 7, 5);
  wingGrad.addColorStop(0, '#f4eedf');
  wingGrad.addColorStop(1, '#b9af9c');
  ctx.fillStyle = wingGrad;
  ctx.beginPath();
  ctx.moveTo(-7, -2);
  ctx.bezierCurveTo(-3, -6, 6, -5, 8, 1);
  ctx.bezierCurveTo(4, 5, -5, 5, -7, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Volumetric shaded head
  const duckHeadGrad = ctx.createRadialGradient(3, -18, 2, 6, -15, 11.5);
  duckHeadGrad.addColorStop(0, '#fffdf6');
  duckHeadGrad.addColorStop(0.65, '#ede6d6');
  duckHeadGrad.addColorStop(1, '#b5ab97');
  ctx.fillStyle = duckHeadGrad;
  ctx.beginPath();
  ctx.arc(6, -15, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Whistling rounded bill
  const whistlePulse = 0.82 + Math.sin(t * 3.8) * 0.18;
  const billGrad = ctx.createLinearGradient(15, -17, 23, -11);
  billGrad.addColorStop(0, '#46413b');
  billGrad.addColorStop(1, '#191714');
  ctx.fillStyle = billGrad;
  ctx.beginPath();
  ctx.moveTo(15, -16.5);
  ctx.bezierCurveTo(23, -17.5, 25, -13.5, 21.5, -11.5);
  ctx.bezierCurveTo(18.5, -10, 15, -11.5, 14.2, -13.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f8f4e8';
  ctx.beginPath();
  ctx.ellipse(22.2, -14.2, 1.3 * whistlePulse, 1.5 * whistlePulse, 0, 0, Math.PI * 2);
  ctx.fill();

  // Classic 1928 ink-pie eye with crisp specular
  ctx.fillStyle = '#141312';
  ctx.beginPath();
  ctx.arc(9.5, -17.2, 3.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f8f4e8';
  ctx.beginPath();
  ctx.moveTo(9.5, -17.2);
  ctx.arc(9.5, -17.2, 3.4, -0.55, 0.22);
  ctx.closePath();
  ctx.fill();

  // Soft cheek dimple
  ctx.fillStyle = 'rgba(42, 36, 30, 0.2)';
  ctx.beginPath();
  ctx.ellipse(12.2, -12.6, 2.1, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tilted captain's cap with shaded crown & brass emblem
  ctx.save();
  ctx.translate(4.5, -24.5);
  ctx.rotate(-0.14);
  const capGrad = ctx.createLinearGradient(0, -6, 0, 2);
  capGrad.addColorStop(0, '#fffdf6');
  capGrad.addColorStop(1, '#cfc6b4');
  ctx.fillStyle = capGrad;
  ctx.strokeStyle = '#151412';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-9, 1);
  ctx.bezierCurveTo(-11, -6, 11, -7, 10, 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#161513';
  ctx.fillRect(-8.5, 0, 17.5, 3);
  ctx.beginPath();
  ctx.moveTo(5, 2.2);
  ctx.quadraticCurveTo(14, 1.2, 14.5, 4.2);
  ctx.quadraticCurveTo(9, 4.8, 3, 3.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(2.5, -2.5, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Floating whistled musical notes
  for (let n = 0; n < 2; n += 1) {
    const phase = (t * 0.45 + n * 0.5) % 1;
    const nx = 26 + phase * 22 + Math.sin(phase * Math.PI * 2) * 3;
    const ny = -16 - phase * 24;
    const alpha = Math.sin(phase * Math.PI) * 0.9;
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = '#181715';
    ctx.strokeStyle = '#181715';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(nx, ny, 2.3, 1.7, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(nx + 2, ny);
    ctx.lineTo(nx + 2, ny - 8);
    ctx.quadraticCurveTo(nx + 6.5, ny - 6.5, nx + 5.5, ny - 3.5);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // --- RIVETED TIN CLANKER (Cylindrical Metallic Specular Shading) ---
  const clankerX = 132;
  const clankerY = 90;
  const tossCycle = (t * 0.72) % 1;
  const armRaise = Math.sin(tossCycle * Math.PI * 2) * 0.42;

  ctx.save();
  ctx.translate(clankerX, clankerY);

  ctx.fillStyle = '#1a1917';
  ctx.beginPath();
  ctx.roundRect(-8, 13, 6.5, 5.5, 2.5);
  ctx.roundRect(2, 13, 6.5, 5.5, 2.5);
  ctx.fill();

  const tinTorsoGrad = ctx.createLinearGradient(-11, 0, 11, 0);
  tinTorsoGrad.addColorStop(0, '#1e1d1a');
  tinTorsoGrad.addColorStop(0.32, '#5a564e');
  tinTorsoGrad.addColorStop(0.62, '#2a2824');
  tinTorsoGrad.addColorStop(1, '#121110');
  ctx.fillStyle = tinTorsoGrad;
  ctx.strokeStyle = '#f2ece0';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.roundRect(-10.5, -5, 21, 19, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e8e1d2';
  [
    [-7.5, -2],
    [7.5, -2],
    [-7.5, 10.5],
    [7.5, 10.5],
  ].forEach(([rx, ry]) => {
    ctx.beginPath();
    ctx.arc(rx, ry, 1.05, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = '#efe9da';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 4.5, 3.6, 0, Math.PI * 2);
  ctx.stroke();

  const tinHeadGrad = ctx.createLinearGradient(-9, -15, 9, -15);
  tinHeadGrad.addColorStop(0, '#22201d');
  tinHeadGrad.addColorStop(0.35, '#59554d');
  tinHeadGrad.addColorStop(1, '#141311');
  ctx.fillStyle = tinHeadGrad;
  ctx.strokeStyle = '#f2ece0';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.roundRect(-8.5, -20.5, 17, 14, 5);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -20.5);
  ctx.lineTo(0, -26.5);
  ctx.stroke();
  ctx.fillStyle = '#fff9e6';
  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -28, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8f4e8';
  ctx.beginPath();
  ctx.arc(-3, -14.2, 2.3, 0, Math.PI * 2);
  ctx.arc(3.5, -14.2, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#161513';
  ctx.beginPath();
  ctx.arc(-2.4, -14.2, 1.1, 0, Math.PI * 2);
  ctx.arc(4.1, -14.2, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(9, -1);
  ctx.rotate(-0.45 + armRaise);
  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(7, -4, 11, -10);
  ctx.stroke();
  ctx.fillStyle = '#f2ece0';
  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(11.5, -10.5, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // --- THREE WINTER ACORNS IN PARABOLIC ARCS ---
  const startX = clankerX + 18;
  const startY = clankerY - 12;
  const barrelX = 186;
  const barrelTopY = 89;

  for (let i = 0; i < 3; i += 1) {
    const u = (t * 0.56 + i / 3) % 1;
    const ax = startX + (barrelX - startX) * u;
    const peak = 32 + i * 3;
    const ay = startY * (1 - u) + barrelTopY * u - 4 * peak * u * (1 - u);
    const spin = u * Math.PI * 2.4 + i;

    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(spin);
    ctx.fillStyle = '#24201b';
    ctx.strokeStyle = '#f8f4e8';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 1.2, 3.1, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#efe9da';
    ctx.strokeStyle = '#1a1816';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, -1.8, 3.6, 1.9, 0, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(0.8, -5.2);
    ctx.stroke();
    ctx.restore();
  }

  // --- COOPERED SLATTED OAK BARREL (Cylindrical Shading) ---
  ctx.save();
  ctx.translate(barrelX, 98);
  ctx.fillStyle = '#12110f';
  ctx.beginPath();
  ctx.ellipse(0, -10, 12.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  const barrelGrad = ctx.createLinearGradient(-14, 0, 14, 0);
  barrelGrad.addColorStop(0, '#1d1a16');
  barrelGrad.addColorStop(0.35, '#4b453d');
  barrelGrad.addColorStop(0.72, '#27231f');
  barrelGrad.addColorStop(1, '#12100e');
  ctx.fillStyle = barrelGrad;
  ctx.strokeStyle = '#141311';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-12.5, -10);
  ctx.quadraticCurveTo(-15.5, 2, -11.5, 13);
  ctx.quadraticCurveTo(0, 16, 11.5, 13);
  ctx.quadraticCurveTo(15.5, 2, 12.5, -10);
  ctx.quadraticCurveTo(0, -7, -12.5, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(242, 236, 224, 0.36)';
  ctx.lineWidth = 0.85;
  [-6, 0, 6].forEach((staveX) => {
    ctx.beginPath();
    ctx.moveTo(staveX, -8.5);
    ctx.quadraticCurveTo(staveX * 1.15, 2, staveX * 0.92, 13);
    ctx.stroke();
  });

  ctx.strokeStyle = '#ece6d8';
  ctx.lineWidth = 1.4;
  [-4, 6].forEach((hy) => {
    ctx.beginPath();
    ctx.moveTo(-13.4, hy);
    ctx.quadraticCurveTo(0, hy + 2.6, 13.4, hy);
    ctx.stroke();
  });
  ctx.restore();

  ctx.restore(); // end boat bob transform

  // Foreground deep ink waves with sunlit foam crests
  ctx.save();
  const fgWaveGrad = ctx.createLinearGradient(0, 114, 0, vh);
  fgWaveGrad.addColorStop(0, '#2a2723');
  fgWaveGrad.addColorStop(1, '#0e0d0c');
  ctx.fillStyle = fgWaveGrad;
  ctx.beginPath();
  ctx.moveTo(0, vh);
  for (let x = 0; x <= vw; x += 5) {
    const wy = 117 + Math.sin(x * 0.062 + t * 2.0) * 3.0;
    ctx.lineTo(x, wy);
  }
  ctx.lineTo(vw, vh);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(248, 243, 230, 0.62)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let x = 0; x <= vw; x += 5) {
    const wy = 117 + Math.sin(x * 0.062 + t * 2.0) * 3.0;
    if (x === 0) ctx.moveTo(x, wy);
    else ctx.lineTo(x, wy);
  }
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end scale
}

/**
 * CH 2 — Starlight Moon & Little Bat (1902 Hand-Tinted Méliès Nocturnal Cinema)
 */
function drawChannelStarlight(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.save();
  const sx = w / 220;
  const sy = h / 142;
  ctx.scale(sx, sy);

  const vw = 220;
  const vh = 142;

  // Multi-layered nocturnal Prussian-indigo cinema sky
  const bg = ctx.createRadialGradient(vw * 0.72, vh * 0.34, 6, vw * 0.55, vh * 0.45, vw * 0.88);
  bg.addColorStop(0, '#28365c');
  bg.addColorStop(0.42, '#141d36');
  bg.addColorStop(0.78, '#0b1020');
  bg.addColorStop(1, '#05070e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, vw, vh);

  // Faint diagonal silver-blue Milky Way nebula mist
  const nebula = ctx.createLinearGradient(0, vh, vw, 0);
  nebula.addColorStop(0, 'rgba(92, 124, 186, 0)');
  nebula.addColorStop(0.48, 'rgba(128, 158, 218, 0.11)');
  nebula.addColorStop(1, 'rgba(92, 124, 186, 0)');
  ctx.fillStyle = nebula;
  ctx.fillRect(0, 0, vw, vh);

  // Gently twinkling 4-point filigree stars (< 0.8 Hz)
  const stars = [
    [22, 20, 2.2, 0.3],
    [46, 36, 1.6, 1.4],
    [68, 17, 2.6, 2.2],
    [98, 28, 1.5, 0.8],
    [122, 16, 2.0, 2.9],
    [32, 64, 1.7, 1.9],
    [116, 56, 1.5, 0.4],
    [194, 24, 2.1, 1.1],
    [198, 76, 1.6, 2.6],
    [26, 98, 1.8, 0.6],
    [84, 92, 1.5, 2.0],
    [142, 108, 1.7, 1.5],
  ];

  stars.forEach(([stx, sty, sr, phase]) => {
    const twinkle = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(t * 1.35 + phase));
    ctx.save();
    ctx.translate(stx, sty);
    ctx.fillStyle = `rgba(248, 240, 216, ${twinkle * 0.92})`;
    ctx.beginPath();
    ctx.moveTo(0, -sr * 1.65);
    ctx.quadraticCurveTo(0.35, -0.35, sr * 1.65, 0);
    ctx.quadraticCurveTo(0.35, 0.35, 0, sr * 1.65);
    ctx.quadraticCurveTo(-0.35, 0.35, -sr * 1.65, 0);
    ctx.quadraticCurveTo(-0.35, -0.35, 0, -sr * 1.65);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Slow shooting star (< 0.25 Hz cycle)
  const meteorCycle = (t * 0.22) % 1;
  if (meteorCycle < 0.42) {
    const u = meteorCycle / 0.42;
    const mx = 18 + u * 116;
    const my = 16 + u * 34;
    const fade = Math.sin(u * Math.PI);
    const tail = ctx.createLinearGradient(mx, my, mx - 28, my - 8.5);
    tail.addColorStop(0, `rgba(255, 245, 214, ${0.88 * fade})`);
    tail.addColorStop(1, 'rgba(255, 245, 214, 0)');
    ctx.strokeStyle = tail;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(mx - 28, my - 8.5);
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 250, 232, ${fade})`;
    ctx.beginPath();
    ctx.arc(mx, my, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- FINELY SHADED 1902 ENGRAVED CRESCENT MOON ---
  const moonX = 160;
  const moonY = 50;
  const moonR = 26;

  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.4, moonX, moonY, moonR * 2.3);
  halo.addColorStop(0, 'rgba(248, 236, 202, 0.30)');
  halo.addColorStop(0.5, 'rgba(176, 196, 238, 0.11)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR * 2.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(moonX, moonY);
  const moonGrad = ctx.createRadialGradient(-8, -10, 4, 4, 4, moonR * 1.45);
  moonGrad.addColorStop(0, '#fffaf0');
  moonGrad.addColorStop(0.45, '#e8dbc0');
  moonGrad.addColorStop(0.82, '#b3a384');
  moonGrad.addColorStop(1, '#756851');

  ctx.beginPath();
  ctx.arc(0, 0, moonR, -Math.PI * 0.68, Math.PI * 0.78, false);
  ctx.quadraticCurveTo(6, 7, 5, -1);
  ctx.quadraticCurveTo(
    4,
    -14,
    Math.cos(-Math.PI * 0.68) * moonR,
    Math.sin(-Math.PI * 0.68) * moonR
  );
  ctx.closePath();
  ctx.fillStyle = moonGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Shaded 3D craters (dark inner crescent + lit opposite rim)
  [
    [13, -10, 4.2],
    [16, 4, 5.2],
    [9, 15, 3.6],
    [19, -2, 2.4],
  ].forEach(([cx, cy, cr]) => {
    ctx.fillStyle = 'rgba(72, 60, 42, 0.22)';
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 250, 235, 0.42)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(cx - 0.5, cy - 0.5, cr, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
  });

  // Fine copperplate hatching along shadowed rim
  ctx.strokeStyle = 'rgba(65, 56, 42, 0.22)';
  ctx.lineWidth = 0.7;
  for (let i = -20; i <= 20; i += 4) {
    ctx.beginPath();
    ctx.moveTo(15, i);
    ctx.lineTo(25, i + 2.5);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(72, 61, 45, 0.65)';
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(10.5, -5.5, 2.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();

  // Moonlit velvet cloud ridge with silver top rim-light
  const cloudBankGrad = ctx.createLinearGradient(0, 110, 0, vh);
  cloudBankGrad.addColorStop(0, '#1a233d');
  cloudBankGrad.addColorStop(0.5, '#0d1222');
  cloudBankGrad.addColorStop(1, '#06080f');
  ctx.fillStyle = cloudBankGrad;
  ctx.beginPath();
  ctx.moveTo(0, vh);
  ctx.lineTo(0, 124);
  ctx.bezierCurveTo(36, 114, 72, 128, 114, 118);
  ctx.bezierCurveTo(152, 110, 186, 126, vw, 116);
  ctx.lineTo(vw, vh);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(210, 224, 248, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 124);
  ctx.bezierCurveTo(36, 114, 72, 128, 114, 118);
  ctx.bezierCurveTo(152, 110, 186, 126, vw, 116);
  ctx.stroke();

  // --- ECHO THE LAB-COAT BAT WITH VOLUMETRIC AMBER LANTERN ---
  const glideU = (t * 0.14) % 1;
  const batX = -22 + glideU * (vw + 48);
  const batY = 66 + Math.sin(t * 1.45) * 9.5;
  const flap = Math.sin(t * 5.0);

  ctx.save();
  ctx.translate(batX, batY);
  ctx.rotate(Math.cos(t * 1.45) * 0.08);

  const lanternSwing = Math.sin(t * 2.2) * 2.2;
  const lx = 5 + lanternSwing;
  const ly = 19;

  // Wide volumetric amber lantern glow illuminating bat underside & wing membranes
  const glow = ctx.createRadialGradient(lx, ly, 1.5, lx, ly, 34);
  glow.addColorStop(0, 'rgba(255, 224, 132, 0.85)');
  glow.addColorStop(0.32, 'rgba(245, 168, 56, 0.34)');
  glow.addColorStop(0.68, 'rgba(218, 120, 32, 0.10)');
  glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lx, ly, 34, 0, Math.PI * 2);
  ctx.fill();

  // Brass lantern handle & casing
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(3, 7);
  ctx.quadraticCurveTo(4 + lanternSwing * 0.5, 11, lx, ly - 4.5);
  ctx.stroke();

  ctx.fillStyle = '#fff0b3';
  ctx.strokeStyle = '#c89b2c';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(lx - 3.2, ly - 4.2, 6.4, 7.6, 1.6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#3b2c15';
  ctx.fillRect(lx - 4, ly - 5, 8, 1.5);
  ctx.fillRect(lx - 3.8, ly + 3.1, 7.6, 1.4);

  // Scalloped bat wings with warm translucent lantern backlighting
  const wingTipY = -10 + flap * 9;
  const wingMidY = -4 + flap * 5;
  [-1, 1].forEach((side) => {
    const wingGrad = ctx.createLinearGradient(side * 4, 4, side * 22, wingTipY);
    wingGrad.addColorStop(0, '#463228'); // warm lantern bounce near torso
    wingGrad.addColorStop(0.55, '#1d2236');
    wingGrad.addColorStop(1, '#121524');
    ctx.fillStyle = wingGrad;
    ctx.strokeStyle = '#9aaad4';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(side * 4, -1);
    ctx.bezierCurveTo(side * 12, wingMidY - 5, side * 20, wingTipY, side * 24, wingTipY + 4);
    ctx.quadraticCurveTo(side * 18, wingTipY + 7, side * 14, 3 + flap * 2.5);
    ctx.quadraticCurveTo(side * 9, 1, side * 4, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Shaded body & crisp white lab-coat lapels
  ctx.fillStyle = '#1b2030';
  ctx.beginPath();
  ctx.ellipse(0, 2, 5.8, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();

  const coatGrad = ctx.createLinearGradient(0, 0, 0, 7);
  coatGrad.addColorStop(0, '#ffffff');
  coatGrad.addColorStop(1, '#f7e4bc'); // warm lantern bounce on lower lapel
  ctx.fillStyle = coatGrad;
  ctx.beginPath();
  ctx.moveTo(-4.4, 0.8);
  ctx.lineTo(-1.2, 6.8);
  ctx.lineTo(-5.2, 5.2);
  ctx.closePath();
  ctx.moveTo(4.4, 0.8);
  ctx.lineTo(1.2, 6.8);
  ctx.lineTo(5.2, 5.2);
  ctx.closePath();
  ctx.fill();

  // Head, pointed ears & lantern-lit eyes
  ctx.fillStyle = '#1d2233';
  ctx.beginPath();
  ctx.arc(0, -5.5, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-4.2, -8.5);
  ctx.lineTo(-5.8, -14.2);
  ctx.lineTo(-0.8, -10.2);
  ctx.closePath();
  ctx.moveTo(4.2, -8.5);
  ctx.lineTo(5.8, -14.2);
  ctx.lineTo(0.8, -10.2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(-1.8, -5.8, 1.15, 0, Math.PI * 2);
  ctx.arc(2.1, -5.8, 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

/**
 * CH 3 — Kintsugi 3-Engine Harmonic Scope (Phosphor-Persistence Broadcast Vectorscope)
 */
function drawChannelHarmonicScope(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  unlockedCount: number
) {
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.72);
  if (unlockedCount >= 3) {
    bg.addColorStop(0, '#241a0a');
    bg.addColorStop(0.58, '#100d09');
    bg.addColorStop(1, '#06070a');
  } else {
    bg.addColorStop(0, '#0f211c');
    bg.addColorStop(0.58, '#081213');
    bg.addColorStop(1, '#04070a');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;

  // Fine calibrated brass/emerald broadcast graticule grid
  ctx.strokeStyle =
    unlockedCount >= 3 ? 'rgba(218, 180, 62, 0.16)' : 'rgba(156, 210, 182, 0.14)';
  ctx.lineWidth = 0.65;

  for (let x = 24; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 8);
    ctx.lineTo(x, h - 8);
    ctx.stroke();
  }
  for (let y = 20; y < h; y += 20) {
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(w - 8, y);
    ctx.stroke();
  }

  // Vectorscope calibration circle & crosshair ticks
  ctx.strokeStyle =
    unlockedCount >= 3 ? 'rgba(243, 211, 120, 0.24)' : 'rgba(182, 224, 198, 0.22)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.min(w, h) * 0.36, 0, Math.PI * 2);
  ctx.moveTo(10, cy);
  ctx.lineTo(w - 10, cy);
  ctx.moveTo(cx, 10);
  ctx.lineTo(cx, h - 10);
  ctx.stroke();

  for (let i = -4; i <= 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 24, cy - 2.6);
    ctx.lineTo(cx + i * 24, cy + 2.6);
    ctx.moveTo(cx - 2.6, cy + i * 16);
    ctx.lineTo(cx + 2.6, cy + i * 16);
    ctx.stroke();
  }

  const drawLissajous = (
    fx: number,
    fy: number,
    rx: number,
    ry: number,
    phase: number,
    stroke: string,
    glow: string,
    lineW: number
  ) => {
    ctx.save();
    // Subtle phosphor persistence ghost trail
    for (let ghost = 2; ghost >= 0; ghost -= 1) {
      const pShift = phase - ghost * 0.12;
      ctx.beginPath();
      const steps = 220;
      for (let i = 0; i <= steps; i += 1) {
        const a = (i / steps) * Math.PI * 2;
        const x = cx + Math.sin(a * fx + pShift) * rx;
        const y = cy + Math.sin(a * fy + pShift * 0.65) * ry;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      if (ghost > 0) {
        ctx.strokeStyle = glow;
        ctx.globalAlpha = ghost === 2 ? 0.25 : 0.48;
        ctx.lineWidth = lineW + 1.8;
        ctx.stroke();
      } else {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = glow;
        ctx.lineWidth = lineW + 3.4;
        ctx.stroke();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineW;
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  const slowPhase = t * 0.72;
  const rxBase = w * 0.34;
  const ryBase = h * 0.31;

  if (unlockedCount <= 1) {
    drawLissajous(
      2,
      3,
      rxBase,
      ryBase,
      slowPhase,
      unlockedCount === 1 ? '#f4d37a' : '#8fdcc2',
      unlockedCount === 1 ? 'rgba(244, 211, 122, 0.24)' : 'rgba(116, 220, 186, 0.20)',
      1.75
    );
  } else if (unlockedCount === 2) {
    drawLissajous(
      2,
      3,
      rxBase * 1.03,
      ryBase * 1.04,
      slowPhase,
      '#f4727e',
      'rgba(244, 114, 126, 0.24)',
      1.65
    );
    drawLissajous(
      3,
      2,
      rxBase * 0.96,
      ryBase * 0.95,
      -slowPhase * 0.85 + 0.7,
      '#f5c451',
      'rgba(245, 196, 81, 0.26)',
      1.75
    );
  } else {
    drawLissajous(
      3,
      4,
      rxBase * 1.08,
      ryBase * 1.08,
      slowPhase * 0.9,
      'rgba(251, 191, 36, 0.8)',
      'rgba(245, 158, 11, 0.22)',
      1.45
    );
    drawLissajous(
      4,
      3,
      rxBase,
      ryBase,
      -slowPhase * 0.78 + 1.05,
      'rgba(254, 240, 178, 0.9)',
      'rgba(250, 204, 21, 0.24)',
      1.55
    );
    drawLissajous(
      2,
      3,
      rxBase * 0.86,
      ryBase * 0.86,
      slowPhase * 1.12 + 2.1,
      '#fff6d6',
      'rgba(253, 224, 71, 0.32)',
      1.85
    );

    const pulse = 0.88 + Math.sin(t * 2.0) * 0.12;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = 'rgba(255, 244, 196, 0.94)';
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5.4, 0);
    ctx.lineTo(0, 7);
    ctx.lineTo(-5.4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle =
    unlockedCount >= 3 ? 'rgba(254, 235, 168, 0.9)' : 'rgba(196, 232, 212, 0.82)';
  ctx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`ENGINES ${unlockedCount}/3`, 12, 16);
  ctx.textAlign = 'right';
  ctx.fillText(unlockedCount >= 3 ? 'CROWN RESONANCE' : 'HARMONIC LOCK', w - 12, 16);
}

/**
 * OFF State — Smooth horizontal phosphor beam collapse into a warm, static
 * brushed-brass Unbroken Press Kintsugi keystone emblem.
 */
function drawChannelOff(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  collapseProgress: number
) {
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, '#1a1714');
  bg.addColorStop(0.65, '#0e0d0c');
  bg.addColorStop(1, '#070606');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const emblemAlpha = Math.max(0, Math.min(1, (collapseProgress - 0.35) / 0.65));
  if (emblemAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = emblemAlpha;
    ctx.translate(w * 0.5, h * 0.5);

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.22)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.beginPath();
    ctx.arc(0, 0, 51, 0, Math.PI * 2);
    ctx.stroke();

    const brass = ctx.createLinearGradient(-24, -30, 26, 30);
    brass.addColorStop(0, '#e8cd82');
    brass.addColorStop(0.35, '#b88f38');
    brass.addColorStop(0.68, '#f1da9a');
    brass.addColorStop(1, '#846221');

    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.lineTo(22, -26);
    ctx.lineTo(15, 26);
    ctx.lineTo(-15, 26);
    ctx.closePath();
    ctx.fillStyle = 'rgba(30, 24, 16, 0.92)';
    ctx.fill();
    ctx.strokeStyle = brass;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-17.5, -21);
    ctx.lineTo(17.5, -21);
    ctx.lineTo(11.5, 21);
    ctx.lineTo(-11.5, 21);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(232, 205, 130, 0.36)';
    ctx.lineWidth = 0.85;
    ctx.stroke();

    ctx.strokeStyle = '#fae19c';
    ctx.lineWidth = 1.6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -24);
    ctx.lineTo(2.5, -8.5);
    ctx.lineTo(-5.5, 2.5);
    ctx.lineTo(3.5, 12);
    ctx.lineTo(-1.5, 24);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(250, 225, 156, 0.65)';
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(-5.5, 2.5);
    ctx.lineTo(-13, 6.2);
    ctx.moveTo(2.5, -8.5);
    ctx.lineTo(11.5, -12);
    ctx.stroke();

    ctx.fillStyle = 'rgba(226, 196, 122, 0.68)';
    ctx.font = '600 7px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('UNBROKEN PRESS', 0, 39);
    ctx.restore();
  }

  if (collapseProgress < 0.98) {
    const beamH = Math.max(1.2, (1 - collapseProgress) * h * 0.42);
    const beamW = Math.max(4, (1 - Math.max(0, (collapseProgress - 0.55) / 0.45)) * w);
    const beamAlpha = Math.max(0, 1 - collapseProgress * 1.05);

    ctx.save();
    ctx.fillStyle = `rgba(255, 248, 224, ${beamAlpha * 0.85})`;
    ctx.fillRect((w - beamW) * 0.5, (h - beamH) * 0.5, beamW, beamH);

    const dotAlpha = Math.sin(collapseProgress * Math.PI) * 0.9;
    const dot = ctx.createRadialGradient(w * 0.5, h * 0.5, 0.5, w * 0.5, h * 0.5, 18);
    dot.addColorStop(0, `rgba(255, 252, 240, ${dotAlpha})`);
    dot.addColorStop(1, 'rgba(255, 232, 175, 0)');
    ctx.fillStyle = dot;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Compute active upward V-HOLD SMPTE roll progress [0..1] (0 = inactive).
 * Triggers briefly (~1.2s) on channel switch AND automatically every ~18–24 seconds
 * for a slow, nostalgic ~2.4s upward roll (<0.6 Hz, WCAG 2.3.1 safe).
 */
function computeSmpteRollProgress(
  nowMs: number,
  tSec: number,
  switchRollStartMs: number | null,
  isStatic: boolean
): number {
  if (isStatic) return 0;

  // Priority 1: Brief ~1.2s upward roll immediately upon switching channels
  if (switchRollStartMs !== null) {
    const elapsed = nowMs - switchRollStartMs;
    if (elapsed >= 0 && elapsed < 1200) {
      return elapsed / 1200;
    }
  }

  // Priority 2: Periodic nostalgic V-HOLD drift every ~18–24s (alternating 19.5s / 22.5s cadence)
  const blockPeriod = 42.0;
  const modT = tSec % blockPeriod;
  // Roll A at 19.0s..21.4s (2.4s smooth upward transit)
  if (modT >= 19.0 && modT < 21.4) {
    return (modT - 19.0) / 2.4;
  }
  // Roll B at 39.6s..42.0s (2.4s smooth upward transit — 20.6s after Roll A, 21.4s before next)
  if (modT >= 39.6 && modT < 42.0) {
    return (modT - 39.6) / 2.4;
  }

  return 0;
}

export const SanctumCrtTv: React.FC<SanctumCrtTvProps> = ({
  calmLights,
  lang,
  unlockedCount,
  pausedLabel,
  onRotaryClick,
  onDuckSqueak,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [channel, setChannel] = useState<CrtChannel>('ch1');
  const [duckTipOpen, setDuckTipOpen] = useState(false);
  const [makerTipOpen, setMakerTipOpen] = useState(false);
  const [duckBounce, setDuckBounce] = useState(false);

  const offCollapseStartRef = useRef<number | null>(null);
  const channelSwitchRollStartRef = useRef<number | null>(null);
  const duckTimerRef = useRef<number | null>(null);

  const currentIndex = CHANNEL_ORDER.indexOf(channel);
  const nextChannel = CHANNEL_ORDER[(currentIndex + 1) % CHANNEL_ORDER.length];
  const meta = CHANNEL_META[channel];
  const nextMeta = CHANNEL_META[nextChannel];
  const copy = EASTER_COPY[lang];
  const channelTitle = lang === 'en' ? meta.enTitle : meta.esTitle;

  useEffect(() => {
    return () => {
      if (duckTimerRef.current !== null) {
        window.clearTimeout(duckTimerRef.current);
      }
    };
  }, []);

  const handleCycleChannel = () => {
    onRotaryClick?.();
    const now = performance.now();
    if (nextChannel === 'off') {
      offCollapseStartRef.current = now;
      channelSwitchRollStartRef.current = null;
    } else {
      offCollapseStartRef.current = null;
      // Trigger brief ~1.2s nostalgic upward SMPTE V-HOLD roll on channel change
      channelSwitchRollStartRef.current = now;
    }
    setChannel(nextChannel);
  };

  const handleDuckClick = () => {
    onDuckSqueak?.();
    setDuckTipOpen((prev) => !prev);
    setDuckBounce(true);
    window.setTimeout(() => setDuckBounce(false), 320);

    if (duckTimerRef.current !== null) {
      window.clearTimeout(duckTimerRef.current);
    }
    duckTimerRef.current = window.setTimeout(() => {
      setDuckTipOpen(false);
    }, 5200);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const backingW = Math.round(LOGICAL_W * dpr);
    const backingH = Math.round(LOGICAL_H * dpr);
    if (canvas.width !== backingW || canvas.height !== backingH) {
      canvas.width = backingW;
      canvas.height = backingH;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStaticMode = calmLights || prefersReduced;

    const renderFrame = (nowMs: number, tSec: number) => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

      const rollProgress =
        channel === 'off'
          ? 0
          : computeSmpteRollProgress(
              nowMs,
              tSec,
              channelSwitchRollStartRef.current,
              isStaticMode
            );

      // Gentle subtle upward V-HOLD picture slip during the SMPTE roll
      const pictureSlipY =
        rollProgress > 0 ? -Math.sin(rollProgress * Math.PI) * 14 : 0;

      ctx.save();
      if (pictureSlipY !== 0) {
        ctx.translate(0, pictureSlipY);
      }

      let bloomColor = 'rgba(212, 175, 55, 0.06)';
      let scanAlpha = 0.14;

      if (channel === 'ch1') {
        drawChannelSteamboat(ctx, LOGICAL_W, LOGICAL_H, tSec);
        bloomColor = 'rgba(245, 235, 210, 0.11)';
        scanAlpha = 0.14;
      } else if (channel === 'ch2') {
        drawChannelStarlight(ctx, LOGICAL_W, LOGICAL_H, tSec);
        bloomColor = 'rgba(176, 196, 240, 0.10)';
        scanAlpha = 0.14;
      } else if (channel === 'ch3') {
        drawChannelHarmonicScope(ctx, LOGICAL_W, LOGICAL_H, tSec, unlockedCount);
        bloomColor =
          unlockedCount >= 3
            ? 'rgba(245, 196, 81, 0.15)'
            : 'rgba(110, 231, 183, 0.10)';
        scanAlpha = 0.15;
      } else {
        const start = offCollapseStartRef.current;
        const progress =
          isStaticMode || start === null ? 1 : Math.min(1, (nowMs - start) / 380);
        drawChannelOff(ctx, LOGICAL_W, LOGICAL_H, progress);
        bloomColor = 'rgba(212, 175, 55, 0.06)';
        scanAlpha = 0.11;
      }
      ctx.restore();

      // Overlay smooth upward-rolling 75% SMPTE NTSC Color Bars when active
      if (rollProgress > 0) {
        drawUpwardSmpteVerticalRoll(ctx, LOGICAL_W, LOGICAL_H, rollProgress);
      }

      // Trinitron aperture-grille, scanlines, organic grain & curved glass finish
      drawTrinitronCrtFinish(
        ctx,
        LOGICAL_W,
        LOGICAL_H,
        bloomColor,
        tSec,
        isStaticMode,
        scanAlpha
      );

      ctx.restore();
    };

    if (isStaticMode) {
      renderFrame(performance.now(), 1.35);
      return;
    }

    let rafId = 0;
    const startMs = performance.now();
    let lastDrawMs = 0;

    const tick = (nowMs: number) => {
      // Smooth ~30fps studio monitor cadence (low CPU, non-strobing)
      if (nowMs - lastDrawMs >= 32) {
        lastDrawMs = nowMs;
        const tSec = (nowMs - startMs) / 1000;
        renderFrame(nowMs, tSec);

        if (
          channel === 'off' &&
          offCollapseStartRef.current !== null &&
          nowMs - offCollapseStartRef.current >= 420
        ) {
          return;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [calmLights, channel, unlockedCount]);

  return (
    <div className="relative w-full max-w-[274px] shrink-0 select-none">
      {/* Subtle Chrome Rabbit-Ear Antennas rising from top-left center bezel */}
      <svg
        width="56"
        height="16"
        viewBox="0 0 56 16"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-12 z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]"
      >
        <path
          d="M25 14L8 2.5M31 14L48 2.5"
          stroke="url(#crtRabbitChrome)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="7.5" cy="2.2" r="1.6" fill="#F3D479" stroke="#785212" strokeWidth="0.5" />
        <circle cx="48.5" cy="2.2" r="1.6" fill="#F3D479" stroke="#785212" strokeWidth="0.5" />
        <path
          d="M21.5 15.5C22.8 11.8 33.2 11.8 34.5 15.5Z"
          fill="#2B2118"
          stroke="#C89B3C"
          strokeWidth="0.8"
        />
        <defs>
          <linearGradient id="crtRabbitChrome" x1="8" y1="2" x2="48" y2="14" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E4E4E7" />
            <stop offset="0.5" stopColor="#9CA3AF" />
            <stop offset="1" stopColor="#F4F4F5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Micro Easter Egg #1: 14px Golden Kintsugi Rubber Duck perched on top-right bezel */}
      <button
        type="button"
        onClick={handleDuckClick}
        aria-label={copy.duckAria}
        aria-expanded={duckTipOpen}
        title={copy.duckQuip}
        className={`absolute -top-2.5 right-3 z-20 flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 cursor-pointer ${
          duckBounce ? '-translate-y-1 scale-110' : ''
        }`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
        >
          <path
            d="M3.2 10.6C2.6 9.3 3.4 8.2 4.6 8.3C5.3 8.4 5.8 7.8 5.9 6.8C6 5 7.4 3.6 9.3 3.6C11 3.6 12.2 4.8 12.2 6.3C12.2 6.6 12.1 6.8 12.1 7L14.1 7.4C14.5 7.5 14.5 8.1 14 8.3L12.1 8.8C12.4 9.9 12 11.4 10.8 12.3C9.6 13.1 6.7 13.3 4.8 12.4C3.8 11.9 3.4 11.2 3.2 10.6Z"
            fill="url(#kintsugiDuckGold)"
            stroke="#5c4110"
            strokeWidth="0.75"
          />
          <path
            d="M7.6 8.4L8.6 9.8L7.4 11.2L8.3 12.4"
            stroke="#fff7d6"
            strokeWidth="0.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="5.8" r="0.75" fill="#1c160b" />
          <defs>
            <linearGradient
              id="kintsugiDuckGold"
              x1="3"
              y1="3.5"
              x2="13.5"
              y2="13"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fde68a" />
              <stop offset="0.55" stopColor="#d4af37" />
              <stop offset="1" stopColor="#926a1c" />
            </linearGradient>
          </defs>
        </svg>
      </button>

      {/* Duck Bilingual Quip Tooltip */}
      {duckTipOpen && (
        <div
          role="status"
          className="absolute -top-14 right-0 z-30 w-[238px] rounded border border-amber-400/55 bg-[#12100d]/96 px-2.5 py-1.5 text-[10px] leading-snug text-amber-100 shadow-[0_10px_24px_rgba(0,0,0,0.82)]"
        >
          <span className="font-medium">{copy.duckQuip}</span>
        </div>
      )}

      {/* Art-Deco Walnut / Obsidian & Brushed Kintsugi-Brass Studio Monitor Cabinet */}
      <div className="relative rounded-xl border border-amber-500/45 bg-gradient-to-b from-[#2c221a] via-[#1c1612] to-[#120e0b] p-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(251,218,136,0.22)]">
        {/* Fine Kintsugi brass inner hairline trim */}
        <div className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-amber-300/15" />

        <div className="relative flex items-stretch gap-2">
          {/* Recessed Curved CRT Screen Well */}
          <div className="relative flex-1 overflow-hidden rounded-lg border-2 border-[#080706] bg-[#0a0a0c] shadow-[inset_0_0_16px_rgba(0,0,0,0.96),0_1px_0_rgba(217,175,78,0.22)]">
            <canvas
              ref={canvasRef}
              width={LOGICAL_W}
              height={LOGICAL_H}
              aria-label={copy.canvasAria(channelTitle)}
              className="block h-[122px] w-full"
            />
            {calmLights && channel !== 'off' && (
              <span className="pointer-events-none absolute bottom-1 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8px] font-medium tracking-wider text-amber-200/90 uppercase">
                {pausedLabel}
              </span>
            )}
          </div>

          {/* Right Bakelite & Brushed Brass Control Strip (VHF/UHF Dials + Speaker Slats) */}
          <div className="flex w-[44px] flex-col items-center justify-between rounded-md border border-amber-500/25 bg-gradient-to-b from-[#191512] to-[#100d0b] px-1 py-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
            {/* Clickable Brass Rotary VHF Channel Knob */}
            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={handleCycleChannel}
                aria-label={copy.knobAria(meta.code, nextMeta.code)}
                title={`${meta.code} · ${channelTitle}`}
                className="group relative flex h-7 w-7 items-center justify-center rounded-full border border-amber-300/75 bg-gradient-to-br from-[#f3d88e] via-[#b88d34] to-[#5e4414] shadow-[0_2px_5px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,248,220,0.65)] transition-transform active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 cursor-pointer"
              >
                <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border border-[#3c2a0d]/80 bg-gradient-to-b from-[#2b221a] to-[#14100d]">
                  <span
                    className={`block h-[14px] w-[2px] rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-transparent transition-transform duration-200 ${meta.rotateClass}`}
                  />
                </span>
              </button>
              <button
                type="button"
                onClick={handleCycleChannel}
                className="rounded border border-amber-400/35 bg-amber-500/10 px-1 py-[1px] font-mono text-[7.5px] font-bold tracking-wider text-amber-200 transition-colors hover:border-amber-300/70 hover:bg-amber-400/20 cursor-pointer"
              >
                {meta.code}
              </button>
            </div>

            {/* Secondary Fine-Tune UHF Detent Dial (cosmetic studio bezel hardware) */}
            <div
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-amber-400/45 bg-gradient-to-b from-[#2a2118] to-[#120e0b]"
              aria-hidden="true"
            >
              <span className="block h-[8px] w-[1.5px] rotate-45 rounded-full bg-amber-300/70" />
            </div>

            {/* Art-Deco Brushed Brass Speaker Louvers */}
            <div className="my-0.5 flex w-full flex-col gap-[2.5px] px-1" aria-hidden="true">
              <span className="block h-[1.5px] w-full rounded-full bg-black/80 shadow-[0_0.5px_0_rgba(217,175,78,0.22)]" />
              <span className="block h-[1.5px] w-full rounded-full bg-black/80 shadow-[0_0.5px_0_rgba(217,175,78,0.22)]" />
              <span className="block h-[1.5px] w-full rounded-full bg-black/80 shadow-[0_0.5px_0_rgba(217,175,78,0.22)]" />
              <span className="block h-[1.5px] w-full rounded-full bg-black/80 shadow-[0_0.5px_0_rgba(217,175,78,0.22)]" />
            </div>

            {/* Warm Filament Power Indicator */}
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                channel === 'off'
                  ? 'bg-zinc-700'
                  : calmLights
                    ? 'bg-amber-500/70'
                    : 'bg-amber-300 shadow-[0_0_6px_rgba(252,211,77,0.85)]'
              }`}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Micro Easter Egg #2: Realistic CRT TV Icon + Engraved Brass Maker's Tag stacked cleanly above channel title */}
        <div className="relative mt-2 flex flex-col gap-1 border-t border-amber-500/20 pt-1.5">
          <div className="flex items-center gap-1.5">
            <SanctumCrtTvIcon size={17} />
            <button
              type="button"
              onClick={() => setMakerTipOpen((prev) => !prev)}
              onMouseEnter={() => setMakerTipOpen(true)}
              onMouseLeave={() => setMakerTipOpen(false)}
              onFocus={() => setMakerTipOpen(true)}
              onBlur={() => setMakerTipOpen(false)}
              aria-label={copy.makerAria}
              className="inline-flex shrink-0 items-center rounded-sm border border-amber-400/35 bg-gradient-to-r from-[#2c2213] via-[#3d2f18] to-[#261d10] px-1.5 py-[1.5px] font-mono text-[7.5px] font-semibold tracking-[0.11em] text-amber-200/95 uppercase shadow-[inset_0_1px_0_rgba(255,235,175,0.2)] transition-colors hover:border-amber-300/65 hover:text-amber-100 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 cursor-pointer"
            >
              UNBROKEN TUBE · C105
            </button>
          </div>

          <span
            className="font-mono text-[9px] leading-snug text-zinc-300 break-words"
            title={channelTitle}
          >
            {channelTitle}
          </span>

          {/* Engraved Maker's Tag Bilingual Tooltip */}
          {makerTipOpen && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 bottom-10 z-30 w-[244px] rounded border border-amber-400/50 bg-[#110f0c]/96 px-2.5 py-1.5 text-[10px] leading-snug text-amber-100 shadow-[0_10px_24px_rgba(0,0,0,0.85)]"
            >
              {copy.makerQuip}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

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

const LOGICAL_W = 220;
const LOGICAL_H = 142;

/**
 * Draw shared curved-CRT glass overlay: ultra-fine scanlines, subtle phosphor bloom,
 * upper-left curved glass reflection, and soft cinema vignette.
 */
function drawCrtGlassFinish(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  bloomColor: string,
  scanlineAlpha = 0.16
) {
  // Subtle radial phosphor bloom from screen center
  const bloom = ctx.createRadialGradient(w * 0.5, h * 0.46, 8, w * 0.5, h * 0.5, w * 0.62);
  bloom.addColorStop(0, bloomColor);
  bloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, w, h);

  // Ultra-fine horizontal scanlines
  ctx.fillStyle = `rgba(0, 0, 0, ${scanlineAlpha})`;
  for (let y = 0; y < h; y += 2) {
    ctx.fillRect(0, y, w, 0.75);
  }

  // Curved glass specular crescent highlight (top-left)
  ctx.save();
  const glare = ctx.createLinearGradient(0, 0, w * 0.55, h * 0.52);
  glare.addColorStop(0, 'rgba(255, 250, 240, 0.13)');
  glare.addColorStop(0.35, 'rgba(255, 250, 240, 0.03)');
  glare.addColorStop(1, 'rgba(255, 250, 240, 0)');
  ctx.fillStyle = glare;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.68, 0);
  ctx.quadraticCurveTo(w * 0.28, h * 0.26, 0, h * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Soft cinema vignette
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.74);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.76, 'rgba(5, 6, 9, 0.26)');
  vig.addColorStop(1, 'rgba(2, 3, 5, 0.72)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

/**
 * CH 1 — 1928 Steamboat Rubber Duck & Acorn
 * Smooth filled Bezier silhouettes, ink-pie eyes, parallax clouds & waves, rotating
 * paddlewheel helm, cheerful Room C105 Rubber Duck whistling musical notes, and cute
 * riveted tin Clanker tossing three winter acorns along parabolic arcs into a wooden barrel.
 */
function drawChannelSteamboat(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Warm vintage silver-nitrate cream-to-slate sky backdrop
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#dad3c1');
  sky.addColorStop(0.62, '#ece6d8');
  sky.addColorStop(0.63, '#c8c1b0');
  sky.addColorStop(1, '#9f9888');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Parallax drifting vintage scalloped clouds (slow < 0.2 Hz)
  const drawCloud = (cx: number, cy: number, scale: number, alpha: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = `rgba(255, 252, 244, ${alpha})`;
    ctx.strokeStyle = 'rgba(30, 27, 23, 0.25)';
    ctx.lineWidth = 0.8;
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
  const c1x = ((t * 5.5) % (w + 68)) - 34;
  const c2x = ((t * 3.4 + 135) % (w + 68)) - 34;
  drawCloud(c1x, 22, 0.82, 0.85);
  drawCloud(c2x, 34, 0.62, 0.65);

  // Far horizon rolling water line
  const waterY = 104;
  ctx.save();
  ctx.fillStyle = '#3c3934';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 6) {
    const wy = waterY - 2 + Math.sin(x * 0.055 - t * 1.6) * 2.1;
    ctx.lineTo(x, wy);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Steamboat wooden deck & curved hull silhouette
  const bob = Math.sin(t * 2.1) * 1.6;
  ctx.save();
  ctx.translate(0, bob);

  // Deck planking & railing posts
  ctx.fillStyle = '#1b1a18';
  ctx.beginPath();
  ctx.moveTo(14, 107);
  ctx.quadraticCurveTo(w * 0.5, 114, w - 14, 107);
  ctx.lineTo(w - 22, 122);
  ctx.quadraticCurveTo(w * 0.5, 128, 22, 122);
  ctx.closePath();
  ctx.fill();

  // Thin ivory deck trim stripe
  ctx.strokeStyle = '#efe9da';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(20, 111.5);
  ctx.quadraticCurveTo(w * 0.5, 117.5, w - 20, 111.5);
  ctx.stroke();

  // Smoothly rotating multi-spoke paddlewheel / helm behind the duck
  const wheelX = 33;
  const wheelY = 93;
  const wheelR = 20;
  ctx.save();
  ctx.translate(wheelX, wheelY);
  ctx.rotate(t * 1.15);

  // Outer rim & inner hub
  ctx.strokeStyle = '#191816';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, wheelR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#ece6d8';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(0, 0, wheelR - 3.2, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    ctx.strokeStyle = '#191816';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * (wheelR + 4.5), Math.sin(a) * (wheelR + 4.5));
    ctx.stroke();

    // Paddle board / helm knob tip
    ctx.fillStyle = '#191816';
    ctx.beginPath();
    ctx.arc(Math.cos(a) * (wheelR + 4.5), Math.sin(a) * (wheelR + 4.5), 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#efe9da';
  ctx.strokeStyle = '#191816';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- ROOM C105 RUBBER DUCK WITH VINTAGE CAPTAIN'S CAP ---
  const duckX = 76;
  const duckY = 96 + Math.sin(t * 2.8) * 1.3;
  const duckTilt = Math.sin(t * 2.1) * 0.055;
  ctx.save();
  ctx.translate(duckX, duckY);
  ctx.rotate(duckTilt);

  // Plump rubber-hose duck body (filled Bezier)
  ctx.fillStyle = '#f8f4e8';
  ctx.strokeStyle = '#161513';
  ctx.lineWidth = 1.8;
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

  // Curved cheerful wing flap
  const wingFlap = Math.sin(t * 3.1) * 0.16;
  ctx.save();
  ctx.translate(-3, 2);
  ctx.rotate(wingFlap);
  ctx.fillStyle = '#e7e0cf';
  ctx.beginPath();
  ctx.moveTo(-7, -2);
  ctx.bezierCurveTo(-3, -6, 6, -5, 8, 1);
  ctx.bezierCurveTo(4, 5, -5, 5, -7, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Round rubber-hose head
  ctx.fillStyle = '#f8f4e8';
  ctx.beginPath();
  ctx.arc(6, -15, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Whistling rounded bill
  const whistlePulse = 0.8 + Math.sin(t * 4.2) * 0.2;
  ctx.fillStyle = '#24221f';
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

  // Classic 1928 ink-pie eye
  ctx.fillStyle = '#141312';
  ctx.beginPath();
  ctx.arc(9.5, -17.2, 3.3, 0, Math.PI * 2);
  ctx.fill();
  // Pie-cut wedge highlight
  ctx.fillStyle = '#f8f4e8';
  ctx.beginPath();
  ctx.moveTo(9.5, -17.2);
  ctx.arc(9.5, -17.2, 3.4, -0.55, 0.22);
  ctx.closePath();
  ctx.fill();

  // Rosy ink-dot cheek smile dimple
  ctx.fillStyle = 'rgba(30, 27, 23, 0.22)';
  ctx.beginPath();
  ctx.ellipse(12.2, -12.6, 2.1, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tilted vintage captain's cap
  ctx.save();
  ctx.translate(4.5, -24.5);
  ctx.rotate(-0.14);
  // Cap crown
  ctx.fillStyle = '#f8f4e8';
  ctx.strokeStyle = '#151412';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-9, 1);
  ctx.bezierCurveTo(-11, -6, 11, -7, 10, 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Dark cap band & visor
  ctx.fillStyle = '#161513';
  ctx.fillRect(-8.5, 0, 17.5, 3);
  ctx.beginPath();
  ctx.moveTo(5, 2.2);
  ctx.quadraticCurveTo(14, 1.2, 14.5, 4.2);
  ctx.quadraticCurveTo(9, 4.8, 3, 3.5);
  ctx.closePath();
  ctx.fill();
  // Tiny emblem dot on cap front
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(2.5, -2.5, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Floating whistled musical notes (2 staggered notes rising gracefully)
  for (let n = 0; n < 2; n += 1) {
    const phase = (t * 0.45 + n * 0.5) % 1;
    const nx = 26 + phase * 22 + Math.sin(phase * Math.PI * 2) * 3;
    const ny = -16 - phase * 24;
    const alpha = Math.sin(phase * Math.PI) * 0.92;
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

  // --- CUTE RIVETED TIN CLANKER SILHOUETTE TOSSING 3 WINTER ACORNS ---
  const clankerX = 132;
  const clankerY = 90;
  const tossCycle = (t * 0.72) % 1;
  const armRaise = Math.sin(tossCycle * Math.PI * 2) * 0.42;

  ctx.save();
  ctx.translate(clankerX, clankerY);

  // Little rounded tin boots
  ctx.fillStyle = '#1a1917';
  ctx.beginPath();
  ctx.roundRect(-8, 13, 6.5, 5.5, 2.5);
  ctx.roundRect(2, 13, 6.5, 5.5, 2.5);
  ctx.fill();

  // Boxy riveted torso
  ctx.fillStyle = '#22211e';
  ctx.strokeStyle = '#f2ece0';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(-10.5, -5, 21, 19, 4);
  ctx.fill();
  ctx.stroke();

  // Corner rivets + tiny chest dial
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

  // Rounded tin head + glowing peephole eyes + tiny antenna bulb
  ctx.fillStyle = '#1b1a18';
  ctx.strokeStyle = '#f2ece0';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(-8.5, -20.5, 17, 14, 5);
  ctx.fill();
  ctx.stroke();

  // Antenna stem & glowing bulb
  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -20.5);
  ctx.lineTo(0, -26.5);
  ctx.stroke();
  ctx.fillStyle = '#f8f4e8';
  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -28, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive pie-style peephole eyes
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

  // Articulated curved tin throwing arm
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
  // Cute pincer hand
  ctx.fillStyle = '#f2ece0';
  ctx.strokeStyle = '#1b1a18';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(11.5, -10.5, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // --- THREE WINTER ACORNS IN SMOOTH PARABOLIC ARCS INTO WOODEN BARREL ---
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
    // Plump acorn nut
    ctx.fillStyle = '#1e1c19';
    ctx.strokeStyle = '#f8f4e8';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(0, 1.2, 3.1, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Crosshatched cap & stem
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

  // --- COOPERED SLATTED WOODEN BARREL ---
  ctx.save();
  ctx.translate(barrelX, 98);
  // Barrel open rim
  ctx.fillStyle = '#141311';
  ctx.beginPath();
  ctx.ellipse(0, -10, 12.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Barrel curved wooden staves
  ctx.fillStyle = '#2d2a26';
  ctx.strokeStyle = '#141311';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-12.5, -10);
  ctx.quadraticCurveTo(-15.5, 2, -11.5, 13);
  ctx.quadraticCurveTo(0, 16, 11.5, 13);
  ctx.quadraticCurveTo(15.5, 2, 12.5, -10);
  ctx.quadraticCurveTo(0, -7, -12.5, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Vertical stave lines
  ctx.strokeStyle = 'rgba(242, 236, 224, 0.36)';
  ctx.lineWidth = 0.85;
  [-6, 0, 6].forEach((sx) => {
    ctx.beginPath();
    ctx.moveTo(sx, -8.5);
    ctx.quadraticCurveTo(sx * 1.15, 2, sx * 0.92, 13);
    ctx.stroke();
  });

  // Two iron hoops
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

  // Foreground rolling vintage ink waves with cream crests
  ctx.save();
  ctx.fillStyle = '#171614';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 5) {
    const wy = 117 + Math.sin(x * 0.062 + t * 2.1) * 3.1;
    ctx.lineTo(x, wy);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(246, 241, 228, 0.58)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 5) {
    const wy = 117 + Math.sin(x * 0.062 + t * 2.1) * 3.1;
    if (x === 0) ctx.moveTo(x, wy);
    else ctx.lineTo(x, wy);
  }
  ctx.stroke();
  ctx.restore();

  // Subtle slow silver-nitrate grain motes (deterministic drift, zero strobe)
  ctx.fillStyle = 'rgba(255, 250, 238, 0.14)';
  for (let g = 0; g < 9; g += 1) {
    const gx = ((g * 47 + t * 7) % w + w) % w;
    const gy = ((g * 31 + Math.sin(t * 0.6 + g) * 9) % h + h) % h;
    ctx.fillRect(gx, gy, 1.1, 1.1);
  }

  drawCrtGlassFinish(ctx, w, h, 'rgba(245, 235, 210, 0.10)', 0.14);
}

/**
 * CH 2 — Starlight Moon & Little Bat
 * Finely shaded 1902 silent-cinema engraved crescent moon among gently twinkling stars
 * and a slow shooting star (< 0.5 Hz), while Echo the Lab-Coat Bat / little Chop glides
 * smoothly across carrying a tiny warm glowing amber lantern.
 */
function drawChannelStarlight(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // Deep 1902 silent-cinema midnight sky
  const bg = ctx.createRadialGradient(w * 0.72, h * 0.34, 6, w * 0.55, h * 0.45, w * 0.85);
  bg.addColorStop(0, '#1e2742');
  bg.addColorStop(0.48, '#101526');
  bg.addColorStop(1, '#070911');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Gently twinkling 4-point filigree stars (< 0.9 Hz sinusoidal)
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

  stars.forEach(([sx, sy, sr, phase]) => {
    const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.45 + phase));
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = `rgba(244, 236, 212, ${twinkle * 0.9})`;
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

  // Slow, graceful shooting star (< 0.25 Hz cycle)
  const meteorCycle = (t * 0.22) % 1;
  if (meteorCycle < 0.42) {
    const u = meteorCycle / 0.42;
    const mx = 18 + u * 116;
    const my = 16 + u * 34;
    const fade = Math.sin(u * Math.PI);
    const tail = ctx.createLinearGradient(mx, my, mx - 28, my - 8.5);
    tail.addColorStop(0, `rgba(255, 245, 214, ${0.85 * fade})`);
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

  // Soft silver-gold lunar aura
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.45, moonX, moonY, moonR * 2.1);
  halo.addColorStop(0, 'rgba(244, 232, 198, 0.24)');
  halo.addColorStop(0.55, 'rgba(182, 198, 232, 0.08)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR * 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Crescent silhouette via clip-safe path
  ctx.save();
  ctx.translate(moonX, moonY);
  const moonGrad = ctx.createLinearGradient(-moonR, -moonR, moonR, moonR);
  moonGrad.addColorStop(0, '#fcf6e3');
  moonGrad.addColorStop(0.55, '#dfd2b2');
  moonGrad.addColorStop(1, '#9c8f73');

  ctx.beginPath();
  ctx.arc(0, 0, moonR, -Math.PI * 0.68, Math.PI * 0.78, false);
  ctx.quadraticCurveTo(6, 7, 5, -1);
  ctx.quadraticCurveTo(4, -14, Math.cos(-Math.PI * 0.68) * moonR, Math.sin(-Math.PI * 0.68) * moonR);
  ctx.closePath();
  ctx.fillStyle = moonGrad;
  ctx.fill();

  // Subtle engraved craters & 1902 silent-cinema gentle face profile detail
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(78, 66, 48, 0.34)';
  ctx.lineWidth = 0.85;
  [
    [13, -10, 4.2],
    [16, 4, 5.2],
    [9, 15, 3.6],
    [19, -2, 2.4],
  ].forEach(([cx, cy, cr]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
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

  // Soft sleeping moon eye on the inner brow curve
  ctx.strokeStyle = 'rgba(72, 61, 45, 0.65)';
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(10.5, -5.5, 2.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();

  // Distant moonlit velvet cloud bank along bottom horizon
  ctx.fillStyle = '#0c101d';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, 124);
  ctx.bezierCurveTo(36, 114, 72, 128, 114, 118);
  ctx.bezierCurveTo(152, 110, 186, 126, w, 116);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // --- ECHO THE LAB-COAT BAT / LITTLE CHOP CARRYING WARM GLOWING LANTERN ---
  const glideU = (t * 0.14) % 1;
  const batX = -22 + glideU * (w + 48);
  const batY = 66 + Math.sin(t * 1.45) * 9.5;
  const flap = Math.sin(t * 5.2); // ~0.83 Hz gentle wingbeat

  ctx.save();
  ctx.translate(batX, batY);
  ctx.rotate(Math.cos(t * 1.45) * 0.08);

  // Warm amber lantern hanging smoothly beneath little bat
  const lanternSwing = Math.sin(t * 2.2) * 2.2;
  const lx = 5 + lanternSwing;
  const ly = 19;

  // Lantern radial warm glow
  const glow = ctx.createRadialGradient(lx, ly, 1.5, lx, ly, 24);
  glow.addColorStop(0, 'rgba(255, 212, 108, 0.72)');
  glow.addColorStop(0.35, 'rgba(245, 165, 58, 0.28)');
  glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lx, ly, 24, 0, Math.PI * 2);
  ctx.fill();

  // Brass lantern handle wire
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(3, 7);
  ctx.quadraticCurveTo(4 + lanternSwing * 0.5, 11, lx, ly - 4.5);
  ctx.stroke();

  // Miniature brass & amber lantern casing
  ctx.fillStyle = '#ffe594';
  ctx.strokeStyle = '#c89b2c';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(lx - 3.2, ly - 4.2, 6.4, 7.6, 1.6);
  ctx.fill();
  ctx.stroke();
  // Lantern cap & base
  ctx.fillStyle = '#3b2c15';
  ctx.fillRect(lx - 4, ly - 5, 8, 1.5);
  ctx.fillRect(lx - 3.8, ly + 3.1, 7.6, 1.4);

  // Scalloped curved Bezier bat wings (left & right)
  const wingTipY = -10 + flap * 9;
  const wingMidY = -4 + flap * 5;
  ctx.fillStyle = '#181c2b';
  ctx.strokeStyle = '#8b9ac2';
  ctx.lineWidth = 0.9;

  // Left wing
  ctx.beginPath();
  ctx.moveTo(-4, -1);
  ctx.bezierCurveTo(-12, wingMidY - 5, -20, wingTipY, -24, wingTipY + 4);
  ctx.quadraticCurveTo(-18, wingTipY + 7, -14, 3 + flap * 2.5);
  ctx.quadraticCurveTo(-9, 1, -4, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right wing
  ctx.beginPath();
  ctx.moveTo(4, -1);
  ctx.bezierCurveTo(12, wingMidY - 5, 20, wingTipY, 24, wingTipY + 4);
  ctx.quadraticCurveTo(18, wingTipY + 7, 14, 3 + flap * 2.5);
  ctx.quadraticCurveTo(9, 1, 4, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute round bat body + miniature white lab-coat collar
  ctx.fillStyle = '#1b2030';
  ctx.beginPath();
  ctx.ellipse(0, 2, 5.8, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crisp little white lab-coat lapels (Echo the Lab-Coat Bat!)
  ctx.fillStyle = '#f4f1e6';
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

  // Round head + pointed ears
  ctx.fillStyle = '#1d2233';
  ctx.beginPath();
  ctx.arc(0, -5.5, 5.2, 0, Math.PI * 2);
  ctx.fill();
  // Pointed ears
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

  // Bright little curious eyes reflecting lantern glow
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(-1.8, -5.8, 1.15, 0, Math.PI * 2);
  ctx.arc(2.1, -5.8, 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  drawCrtGlassFinish(ctx, w, h, 'rgba(176, 196, 240, 0.09)', 0.14);
}

/**
 * CH 3 — Kintsugi 3-Engine Harmonic Scope
 * Sleek luxury oscilloscope with fine brass graticule drawing silky anti-aliased
 * Lissajous harmonic waves dynamically reflecting live Sanctum progress (unlockedCount: 0..3).
 */
function drawChannelHarmonicScope(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  unlockedCount: number
) {
  // Deep obsidian-emerald phosphor backing
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.72);
  if (unlockedCount >= 3) {
    bg.addColorStop(0, '#1f180b');
    bg.addColorStop(0.6, '#0f0d0a');
    bg.addColorStop(1, '#06070a');
  } else {
    bg.addColorStop(0, '#0e1b18');
    bg.addColorStop(0.6, '#091112');
    bg.addColorStop(1, '#05080b');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine brass-tinted oscilloscope graticule grid
  const cx = w * 0.5;
  const cy = h * 0.5;
  ctx.strokeStyle =
    unlockedCount >= 3 ? 'rgba(212, 175, 55, 0.15)' : 'rgba(166, 198, 172, 0.13)';
  ctx.lineWidth = 0.65;

  for (let x = 22; x < w; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 8);
    ctx.lineTo(x, h - 8);
    ctx.stroke();
  }
  for (let y = 18; y < h; y += 18) {
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(w - 8, y);
    ctx.stroke();
  }

  // Center crosshair axes with micro calibration ticks
  ctx.strokeStyle =
    unlockedCount >= 3 ? 'rgba(243, 211, 120, 0.28)' : 'rgba(196, 224, 200, 0.24)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(10, cy);
  ctx.lineTo(w - 10, cy);
  ctx.moveTo(cx, 10);
  ctx.lineTo(cx, h - 10);
  ctx.stroke();

  for (let i = -4; i <= 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 20, cy - 2.5);
    ctx.lineTo(cx + i * 20, cy + 2.5);
    ctx.moveTo(cx - 2.5, cy + i * 14);
    ctx.lineTo(cx + 2.5, cy + i * 14);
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
    ctx.beginPath();
    const steps = 220;
    for (let i = 0; i <= steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      const x = cx + Math.sin(a * fx + phase) * rx;
      const y = cy + Math.sin(a * fy + phase * 0.65) * ry;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = glow;
    ctx.lineWidth = lineW + 3.2;
    ctx.stroke();

    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineW;
    ctx.stroke();
    ctx.restore();
  };

  const slowPhase = t * 0.72;

  if (unlockedCount <= 1) {
    // 1 graceful harmonic wave (calm emerald-gold resonance)
    drawLissajous(
      2,
      3,
      74,
      44,
      slowPhase,
      unlockedCount === 1 ? '#f4d37a' : '#8fdcc2',
      unlockedCount === 1 ? 'rgba(244, 211, 122, 0.22)' : 'rgba(116, 220, 186, 0.18)',
      1.75
    );
  } else if (unlockedCount === 2) {
    // 2 braided harmonic waves (crimson Heart + burnished amber Hand)
    drawLissajous(
      2,
      3,
      76,
      46,
      slowPhase,
      '#f4727e',
      'rgba(244, 114, 126, 0.22)',
      1.65
    );
    drawLissajous(
      3,
      2,
      72,
      42,
      -slowPhase * 0.85 + 0.7,
      '#f5c451',
      'rgba(245, 196, 81, 0.24)',
      1.75
    );
  } else {
    // 3 radiant 24k-gold Kintsugi crown harmonic resonance (all 3 Engine Keys unlocked!)
    drawLissajous(
      3,
      4,
      80,
      48,
      slowPhase * 0.9,
      'rgba(251, 191, 36, 0.78)',
      'rgba(245, 158, 11, 0.20)',
      1.45
    );
    drawLissajous(
      4,
      3,
      74,
      44,
      -slowPhase * 0.78 + 1.05,
      'rgba(254, 240, 178, 0.88)',
      'rgba(250, 204, 21, 0.22)',
      1.55
    );
    drawLissajous(
      2,
      3,
      64,
      38,
      slowPhase * 1.12 + 2.1,
      '#fff6d6',
      'rgba(253, 224, 71, 0.30)',
      1.85
    );

    // Subtle central Kintsugi crown diamond resonance
    const pulse = 0.88 + Math.sin(t * 2.0) * 0.12;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = 'rgba(255, 244, 196, 0.92)';
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(5, 0);
    ctx.lineTo(0, 6.5);
    ctx.lineTo(-5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Crisp micro corner telemetry readout (engine lock ratio)
  ctx.fillStyle =
    unlockedCount >= 3 ? 'rgba(254, 235, 168, 0.88)' : 'rgba(196, 232, 212, 0.78)';
  ctx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`ENGINES ${unlockedCount}/3`, 11, 16);
  if (unlockedCount >= 3) {
    ctx.fillText('CROWN RESONANCE', w - 88, 16);
  } else {
    ctx.fillText('HARMONIC LOCK', w - 76, 16);
  }

  drawCrtGlassFinish(
    ctx,
    w,
    h,
    unlockedCount >= 3 ? 'rgba(245, 196, 81, 0.14)' : 'rgba(110, 231, 183, 0.09)',
    0.15
  );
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
  // Warm dark obsidian-bronze unlit CRT glass
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, '#1a1714');
  bg.addColorStop(0.65, '#0e0d0c');
  bg.addColorStop(1, '#070606');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Static brushed-brass Unbroken Press Kintsugi keystone emblem
  const emblemAlpha = Math.max(0, Math.min(1, (collapseProgress - 0.35) / 0.65));
  if (emblemAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = emblemAlpha;
    ctx.translate(w * 0.5, h * 0.5);

    // Subtle concentric brass filigree rings
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.22)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.stroke();

    // Brushed brass gradient for keystone
    const brass = ctx.createLinearGradient(-24, -30, 26, 30);
    brass.addColorStop(0, '#e8cd82');
    brass.addColorStop(0.35, '#b88f38');
    brass.addColorStop(0.68, '#f1da9a');
    brass.addColorStop(1, '#846221');

    // Architectural keystone trapezoid silhouette
    ctx.beginPath();
    ctx.moveTo(-21, -24);
    ctx.lineTo(21, -24);
    ctx.lineTo(14, 24);
    ctx.lineTo(-14, 24);
    ctx.closePath();
    ctx.fillStyle = 'rgba(30, 24, 16, 0.92)';
    ctx.fill();
    ctx.strokeStyle = brass;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    // Inner bevel frame
    ctx.beginPath();
    ctx.moveTo(-16.5, -19.5);
    ctx.lineTo(16.5, -19.5);
    ctx.lineTo(10.8, 19.5);
    ctx.lineTo(-10.8, 19.5);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(232, 205, 130, 0.36)';
    ctx.lineWidth = 0.85;
    ctx.stroke();

    // Luminous 24k Kintsugi golden seam mending the keystone
    ctx.strokeStyle = '#fae19c';
    ctx.lineWidth = 1.6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -22);
    ctx.lineTo(2.5, -8);
    ctx.lineTo(-5.5, 2.5);
    ctx.lineTo(3.5, 11);
    ctx.lineTo(-1.5, 22);
    ctx.stroke();

    // Subtle hairline branch seam
    ctx.strokeStyle = 'rgba(250, 225, 156, 0.65)';
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(-5.5, 2.5);
    ctx.lineTo(-12.5, 6);
    ctx.moveTo(2.5, -8);
    ctx.lineTo(11, -11.5);
    ctx.stroke();

    // Micro caption beneath keystone
    ctx.fillStyle = 'rgba(226, 196, 122, 0.65)';
    ctx.font = '600 6.8px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('UNBROKEN PRESS', 0, 35.5);
    ctx.restore();
  }

  // Smooth horizontal phosphor beam collapse transition (0 -> 1 over ~360ms)
  if (collapseProgress < 0.98) {
    const beamH = Math.max(1.2, (1 - collapseProgress) * h * 0.42);
    const beamW = Math.max(4, (1 - Math.max(0, (collapseProgress - 0.55) / 0.45)) * w);
    const beamAlpha = Math.max(0, 1 - collapseProgress * 1.05);

    ctx.save();
    ctx.fillStyle = `rgba(255, 248, 224, ${beamAlpha * 0.85})`;
    ctx.fillRect((w - beamW) * 0.5, (h - beamH) * 0.5, beamW, beamH);

    // Bright center phosphor dot at peak collapse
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

  drawCrtGlassFinish(ctx, w, h, 'rgba(212, 175, 55, 0.06)', 0.1);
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
    if (nextChannel === 'off') {
      offCollapseStartRef.current = performance.now();
    } else {
      offCollapseStartRef.current = null;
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

      if (channel === 'ch1') {
        drawChannelSteamboat(ctx, LOGICAL_W, LOGICAL_H, tSec);
      } else if (channel === 'ch2') {
        drawChannelStarlight(ctx, LOGICAL_W, LOGICAL_H, tSec);
      } else if (channel === 'ch3') {
        drawChannelHarmonicScope(ctx, LOGICAL_W, LOGICAL_H, tSec, unlockedCount);
      } else {
        const start = offCollapseStartRef.current;
        const progress =
          isStaticMode || start === null ? 1 : Math.min(1, (nowMs - start) / 380);
        drawChannelOff(ctx, LOGICAL_W, LOGICAL_H, progress);
      }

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
      // Smooth ~30fps studio monitor cadence (non-strobing, low CPU)
      if (nowMs - lastDrawMs >= 32) {
        lastDrawMs = nowMs;
        const tSec = (nowMs - startMs) / 1000;
        renderFrame(nowMs, tSec);

        // Once OFF collapse animation completes, halt loop to rest calmly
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
    <div className="relative w-full max-w-[264px] shrink-0 select-none">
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
          {/* Miniature golden rubber duck silhouette */}
          <path
            d="M3.2 10.6C2.6 9.3 3.4 8.2 4.6 8.3C5.3 8.4 5.8 7.8 5.9 6.8C6 5 7.4 3.6 9.3 3.6C11 3.6 12.2 4.8 12.2 6.3C12.2 6.6 12.1 6.8 12.1 7L14.1 7.4C14.5 7.5 14.5 8.1 14 8.3L12.1 8.8C12.4 9.9 12 11.4 10.8 12.3C9.6 13.1 6.7 13.3 4.8 12.4C3.8 11.9 3.4 11.2 3.2 10.6Z"
            fill="url(#kintsugiDuckGold)"
            stroke="#5c4110"
            strokeWidth="0.75"
          />
          {/* Subtle Kintsugi crack seam across duck flank */}
          <path
            d="M7.6 8.4L8.6 9.8L7.4 11.2L8.3 12.4"
            stroke="#fff7d6"
            strokeWidth="0.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tiny eye */}
          <circle cx="10.2" cy="5.8" r="0.75" fill="#1c160b" />
          <defs>
            <linearGradient id="kintsugiDuckGold" x1="3" y1="3.5" x2="13.5" y2="13" gradientUnits="userSpaceOnUse">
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
          <div className="relative flex-1 overflow-hidden rounded-lg border-2 border-[#080706] bg-[#0a0a0c] shadow-[inset_0_0_14px_rgba(0,0,0,0.95),0_1px_0_rgba(217,175,78,0.22)]">
            <canvas
              ref={canvasRef}
              width={LOGICAL_W}
              height={LOGICAL_H}
              aria-label={copy.canvasAria(channelTitle)}
              className="block h-[116px] w-full"
            />
            {calmLights && channel !== 'off' && (
              <span className="pointer-events-none absolute bottom-1 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8px] font-medium tracking-wider text-amber-200/90 uppercase">
                {pausedLabel}
              </span>
            )}
          </div>

          {/* Right Bakelite & Brushed Brass Control Strip */}
          <div className="flex w-[42px] flex-col items-center justify-between rounded-md border border-amber-500/25 bg-gradient-to-b from-[#191512] to-[#100d0b] px-1 py-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
            {/* Clickable Brass Rotary Channel Knob */}
            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={handleCycleChannel}
                aria-label={copy.knobAria(meta.code, nextMeta.code)}
                title={`${meta.code} · ${channelTitle}`}
                className="group relative flex h-7 w-7 items-center justify-center rounded-full border border-amber-300/75 bg-gradient-to-br from-[#f3d88e] via-[#b88d34] to-[#5e4414] shadow-[0_2px_5px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,248,220,0.65)] transition-transform active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 cursor-pointer"
              >
                {/* Knurled inner dial face */}
                <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border border-[#3c2a0d]/80 bg-gradient-to-b from-[#2b221a] to-[#14100d]">
                  {/* Rotating brass detent pointer */}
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

        {/* Micro Easter Egg #2: Engraved Brass Maker's Tag along bottom bezel */}
        <div className="relative mt-2 flex items-center justify-between gap-2 border-t border-amber-500/20 pt-1.5">
          <button
            type="button"
            onClick={() => setMakerTipOpen((prev) => !prev)}
            onMouseEnter={() => setMakerTipOpen(true)}
            onMouseLeave={() => setMakerTipOpen(false)}
            onFocus={() => setMakerTipOpen(true)}
            onBlur={() => setMakerTipOpen(false)}
            aria-label={copy.makerAria}
            className="inline-flex items-center rounded-sm border border-amber-400/35 bg-gradient-to-r from-[#2c2213] via-[#3d2f18] to-[#261d10] px-1.5 py-[1.5px] font-mono text-[7.5px] font-semibold tracking-[0.12em] text-amber-200/95 uppercase shadow-[inset_0_1px_0_rgba(255,235,175,0.2)] transition-colors hover:border-amber-300/65 hover:text-amber-100 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 cursor-pointer"
          >
            UNBROKEN TUBE CO. · CH. C105
          </button>

          <span className="truncate font-mono text-[8px] text-zinc-400" title={channelTitle}>
            {channelTitle}
          </span>

          {/* Engraved Maker's Tag Bilingual Tooltip */}
          {makerTipOpen && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 bottom-7 z-30 w-[244px] rounded border border-amber-400/50 bg-[#110f0c]/96 px-2.5 py-1.5 text-[10px] leading-snug text-amber-100 shadow-[0_10px_24px_rgba(0,0,0,0.85)]"
            >
              {copy.makerQuip}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

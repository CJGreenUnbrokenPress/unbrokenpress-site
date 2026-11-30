/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Award, Download, Microscope, ShieldCheck } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';
import {
  getCachedSanctumArtAssets,
  loadSanctumArtAssets,
  SanctumArtBundle,
} from '../utils/sanctumArtAssets';

interface VaultBreakerTrophyGeneratorProps {
  lang: SanctumLang;
  grandProof: string;
  canonName: string;
  onChangeCanonName: (name: string) => void;
}

const STEGO_SECRET_LINE =
  "ARCHITECT'S LEDGER SECRET: NO LIVING BEING IS RUBBLE — EMAIL PROOF + 'ACORN ENOUGH' FOR ARCHITECT HONOR ROLL";

const TROPHY_COPY = {
  en: {
    kicker: 'ALWAYS-INCLUDED PRESTIGE PACK · DUAL-LAYER STEGANOGRAPHIC QR CERTIFICATE',
    title: 'Vault Breaker Archival Record Certificate (1200×800 PNG)',
    subtitle:
      'Enter your Solver Handle or Canon Ledger Name (for inclusion as a background citizen, vessel, or ledger entry in a future Unbroken Mark or Gilded Ledger volume). Your certificate embeds a scannable proof QR code plus a hidden sub-surface pixel layer inside the dark obsidian border.',
    nameLabel: 'Solver Handle / Canon Ledger Name',
    namePlaceholder: 'e.g., Captain Mira Voss or your preferred handle…',
    defaultDisplayName: 'ANONYMOUS VAULT BREAKER',
    proofLabel: 'Composite Grand Vault Proof',
    lensToggleOn: 'Contrast Lens: Active',
    lensToggleOff: "Toggle Architect's Contrast Lens",
    lensSliderLabel: 'Forensic Gamma / Contrast Boost',
    lensHint:
      'Slide up on any Chromebook or phone to amplify dark border pixels (#0e121a vs #141a26) and uncover the hidden Architect Easter Egg. Your downloaded PNG keeps the true stealth layer intact.',
    downloadBtn: 'Download PNG Certificate',
    surfaceHeader: 'UNBROKEN PRESS LLC · THREE-ENGINE SANCTUM',
    surfaceBadge: 'OFFICIAL VAULT BREAKER TROPHY · ALL 3 ENGINES FORGED',
    surfaceCertifies: 'THIS ARCHIVAL RECORD CERTIFIES THAT',
    surfaceSubline: 'FORGED HEART, HAND & BRAIN SEALS ACROSS THE THREE REALMS',
    surfaceScanLabel: 'SCAN TO VERIFY PROOF',
    surfaceScanSub: 'UNBROKENPRESS.COM/#SANCTUM',
    surfaceFooterLeft: 'CANON LEDGER REGISTRY · PHOENIX, ARIZONA',
  },
  es: {
    kicker: 'PAQUETE DE PRESTIGIO SIEMPRE INCLUIDO · CERTIFICADO QR ESTEGANOGRÁFICO DOBLE',
    title: 'Certificado de Registro Rompebóvedas (PNG 1200×800)',
    subtitle:
      'Ingresa tu Alias o Nombre para el Libro Mayor del Canon (para aparecer como ciudadano, nave o asiento de archivo en un futuro volumen de La Marca Firme o The Gilded Ledger). Tu certificado integra un código QR verificable y una capa oculta de píxeles en el borde obsidiana.',
    nameLabel: 'Alias de Buscador / Nombre en el Libro Mayor del Canon',
    namePlaceholder: 'Ej.: Capitana Mira Voss o tu alias preferido…',
    defaultDisplayName: 'ROMPEBÓVEDAS ANÓNIMO',
    proofLabel: 'Prueba Compuesta de la Gran Bóveda',
    lensToggleOn: 'Lente de Contraste: Activa',
    lensToggleOff: 'Activar Lente de Contraste del Arquitecto',
    lensSliderLabel: 'Amplificación Forense de Contraste / Gamma',
    lensHint:
      'Desliza en cualquier Chromebook o móvil para amplificar los píxeles oscuros del borde (#0e121a vs #141a26) y revelar el mensaje oculto del Arquitecto. El PNG descargado conserva la capa sigilosa intacta.',
    downloadBtn: 'Descargar Certificado PNG',
    surfaceHeader: 'UNBROKEN PRESS LLC · SANTUARIO DE LOS TRES MOTORES',
    surfaceBadge: 'TROFEO OFICIAL ROMPEBÓVEDAS · 3 MOTORES FORJADOS',
    surfaceCertifies: 'ESTE REGISTRO DE ARCHIVO CERTIFICA QUE',
    surfaceSubline: 'FORJÓ LOS SELLOS DE CORAZÓN, MANO Y MENTE EN LOS TRES REINOS',
    surfaceScanLabel: 'ESCANEAR PRUEBA',
    surfaceScanSub: 'UNBROKENPRESS.COM/#SANCTUM',
    surfaceFooterLeft: 'REGISTRO DEL CANON · PHOENIX, ARIZONA',
  },
} as const;

/**
 * Measures text and shrinks font size cleanly so text never overspills its target width.
 */
function setFittedFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  weight: string,
  family: string,
  startPx: number,
  minPx: number
): number {
  let px = startPx;
  while (px > minPx) {
    ctx.font = `${weight} ${px}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) {
      return px;
    }
    px -= 0.5;
  }
  ctx.font = `${weight} ${minPx}px ${family}`;
  return minPx;
}

/**
 * Draws crisp shadowed text with grounded dark embossing depth and zero muddy halo.
 */
function drawShadowedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  fill: string | CanvasGradient,
  options?: {
    shadowBlur?: number;
    shadowOffsetY?: number;
    shadowAlpha?: number;
    maxWidth?: number;
  }
): void {
  const blur = options?.shadowBlur ?? 6;
  const offsetY = options?.shadowOffsetY ?? 2;
  const alpha = options?.shadowAlpha ?? 0.92;
  ctx.save();
  ctx.shadowColor = `rgba(0, 0, 0, ${alpha})`;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = offsetY;
  ctx.fillStyle = fill;
  if (options?.maxWidth) {
    ctx.fillText(text, x, y, options.maxWidth);
  } else {
    ctx.fillText(text, x, y);
  }
  ctx.restore();
}

/**
 * Draws a mathematically exact Art-Deco / illuminated bookbinder mitered corner ornament,
 * cleanly mirrored via (sx, sy) across all four corners.
 */
function drawArchivalCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sx: number,
  sy: number,
  goldStroke: CanvasGradient
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);

  // Outer mitered L-bracket
  ctx.strokeStyle = goldStroke;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'square';
  ctx.lineJoin = 'miter';
  ctx.beginPath();
  ctx.moveTo(0, 44);
  ctx.lineTo(0, 0);
  ctx.lineTo(44, 0);
  ctx.stroke();

  // Inner stepped double fillet
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(9, 32);
  ctx.lineTo(9, 9);
  ctx.lineTo(32, 9);
  ctx.stroke();

  // Recessed square key join
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.48)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(20, 20);
  ctx.lineTo(20, 0);
  ctx.stroke();

  // Finely inlaid corner diamond floret
  ctx.fillStyle = goldStroke;
  ctx.beginPath();
  ctx.moveTo(25, 19);
  ctx.lineTo(31, 25);
  ctx.lineTo(25, 31);
  ctx.lineTo(19, 25);
  ctx.closePath();
  ctx.fill();

  // Precision corner rivet
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.arc(9, 9, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a tapered golden horizontal rule with a centered diamond finial.
 */
function drawOrnamentalRule(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  halfSpan: number
): void {
  const leftGrad = ctx.createLinearGradient(cx - halfSpan, y, cx - 12, y);
  leftGrad.addColorStop(0, 'rgba(229, 184, 92, 0)');
  leftGrad.addColorStop(0.35, 'rgba(229, 184, 92, 0.65)');
  leftGrad.addColorStop(1, '#FDE68A');

  const rightGrad = ctx.createLinearGradient(cx + 12, y, cx + halfSpan, y);
  rightGrad.addColorStop(0, '#FDE68A');
  rightGrad.addColorStop(0.65, 'rgba(229, 184, 92, 0.65)');
  rightGrad.addColorStop(1, 'rgba(229, 184, 92, 0)');

  ctx.save();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = leftGrad;
  ctx.beginPath();
  ctx.moveTo(cx - halfSpan, y);
  ctx.lineTo(cx - 12, y);
  ctx.stroke();

  ctx.strokeStyle = rightGrad;
  ctx.beginPath();
  ctx.moveTo(cx + 12, y);
  ctx.lineTo(cx + halfSpan, y);
  ctx.stroke();

  // Center diamond finial
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.moveTo(cx, y - 5.5);
  ctx.lineTo(cx + 6.5, y);
  ctx.lineTo(cx, y + 5.5);
  ctx.lineTo(cx - 6.5, y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draws the true 1200x800 Dual-Layer Steganographic Archival Record Certificate:
 * - Outer 56px border: PURE #0e121a obsidian with true #141a26 steganographic Architect secret.
 * - Interior: Museum-grade archival parchment, symmetrical Art-Deco gold framing, properly shadowed
 *   auto-fitted typography, circular fine-art Heart/Hand/Brain medallions, and scannable proof QR.
 */
function renderTrueStegoCertificate(
  canvas: HTMLCanvasElement,
  displayName: string,
  grandProof: string,
  lang: SanctumLang,
  art: SanctumArtBundle
): void {
  const t = TROPHY_COPY[lang];
  const W = 1200;
  const H = 800;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Exact obsidian stego base (#0e121a) across the entire 1200x800 card
  ctx.fillStyle = '#0e121a';
  ctx.fillRect(0, 0, W, H);

  // 2. SUB-SURFACE HACKER LAYER (TRUE STEGANOGRAPHY: #141a26 on #0e121a outer 56px border)
  // Virtually invisible to the naked eye, crystal clear under contrast/gamma amplification!
  ctx.save();
  ctx.fillStyle = '#141a26';
  ctx.font = '700 13px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(STEGO_SECRET_LINE, W / 2, 28);
  ctx.fillText(STEGO_SECRET_LINE, W / 2, H - 28);

  ctx.font = '600 11px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.save();
  ctx.translate(28, H / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(`ROOM C105 · STEGO LAYER · PROOF UNBROKEN-3E-${grandProof}`, 0, 0);
  ctx.restore();

  ctx.save();
  ctx.translate(W - 28, H / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillText(`NO LIVING BEING IS RUBBLE · ACORN ENOUGH`, 0, 0);
  ctx.restore();
  ctx.restore();

  // 3. INTERIOR ARCHIVAL PARCHMENT BACKDROP (Strictly clipped inside x=60..W-60, y=60..H-60)
  const frameX = 60;
  const frameY = 60;
  const frameW = W - 120;
  const frameH = H - 120;

  ctx.save();
  ctx.beginPath();
  ctx.rect(frameX, frameY, frameW, frameH);
  ctx.clip();

  if (art.backdropImg) {
    ctx.drawImage(art.backdropImg, frameX, frameY, frameW, frameH);
    // Soft dark archival veil to ensure crisp contrast for gold & ivory ink
    const veilGrad = ctx.createRadialGradient(W / 2, 370, 80, W / 2, H / 2, 620);
    veilGrad.addColorStop(0, 'rgba(18, 22, 34, 0.42)');
    veilGrad.addColorStop(0.65, 'rgba(12, 15, 24, 0.70)');
    veilGrad.addColorStop(1, 'rgba(10, 13, 20, 0.90)');
    ctx.fillStyle = veilGrad;
    ctx.fillRect(frameX, frameY, frameW, frameH);
  } else {
    const innerGrad = ctx.createRadialGradient(W / 2, 380, 90, W / 2, H / 2, 580);
    innerGrad.addColorStop(0, '#1C2233');
    innerGrad.addColorStop(0.62, '#111622');
    innerGrad.addColorStop(1, '#0C1018');
    ctx.fillStyle = innerGrad;
    ctx.fillRect(frameX, frameY, frameW, frameH);
  }

  // Subtle architectural guilloche watermark rings behind the crests (very quiet, 4% opacity)
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.05)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(432, 466, 250, 0, Math.PI * 2);
  ctx.arc(432, 466, 214, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();

  // 4. PRECISION DOUBLE-RULED GOLD FRAME & SYMMETRICAL ART-DECO CORNERS
  const goldGrad = ctx.createLinearGradient(frameX, frameY, W - frameX, H - frameY);
  goldGrad.addColorStop(0, '#FEF3C7');
  goldGrad.addColorStop(0.32, '#E5B85C');
  goldGrad.addColorStop(0.66, '#B5832E');
  goldGrad.addColorStop(1, '#FEF3C7');

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 10;
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2.6;
  ctx.strokeRect(frameX, frameY, frameW, frameH);
  ctx.restore();

  ctx.strokeStyle = 'rgba(229, 184, 92, 0.48)';
  ctx.lineWidth = 1;
  ctx.strokeRect(frameX + 10, frameY + 10, frameW - 20, frameH - 20);

  ctx.strokeStyle = 'rgba(229, 184, 92, 0.22)';
  ctx.lineWidth = 0.75;
  ctx.strokeRect(frameX + 19, frameY + 19, frameW - 38, frameH - 38);

  // Perfectly symmetrical mitered corner brackets on all 4 corners
  drawArchivalCornerOrnament(ctx, frameX + 8, frameY + 8, 1, 1, goldGrad);
  drawArchivalCornerOrnament(ctx, W - frameX - 8, frameY + 8, -1, 1, goldGrad);
  drawArchivalCornerOrnament(ctx, frameX + 8, H - frameY - 8, 1, -1, goldGrad);
  drawArchivalCornerOrnament(ctx, W - frameX - 8, H - frameY - 8, -1, -1, goldGrad);

  // Subtle top & bottom center diamond clasps on the frame
  ctx.fillStyle = goldGrad;
  [frameY, H - frameY].forEach((edgeY) => {
    ctx.beginPath();
    ctx.moveTo(W / 2, edgeY - 6);
    ctx.lineTo(W / 2 + 9, edgeY);
    ctx.lineTo(W / 2, edgeY + 6);
    ctx.lineTo(W / 2 - 9, edgeY);
    ctx.closePath();
    ctx.fill();
  });

  // 5. ARCHIVAL HEADER & AUTO-FITTED TOP PLAQUE (ZERO OVERSPILL!)
  const dateStamp = new Date().toISOString().slice(0, 10);
  const rankTag = `VB-${grandProof.slice(0, 4)} · ${dateStamp}`;
  const plaqueText = `${t.surfaceBadge}  ·  ${rankTag}`;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  setFittedFont(
    ctx,
    t.surfaceHeader,
    880,
    '700',
    '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    13.5,
    11
  );
  drawShadowedText(ctx, t.surfaceHeader, W / 2, 110, '#E5B85C', {
    shadowBlur: 6,
    shadowOffsetY: 2,
  });

  // Measure plaque text first so the framed plaque box ALWAYS fits with crisp horizontal breathing room
  setFittedFont(
    ctx,
    plaqueText,
    860,
    '700',
    '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    12.5,
    10
  );
  const measuredPlaqueW = ctx.measureText(plaqueText).width;
  const plaqueW = Math.min(920, Math.ceil(measuredPlaqueW + 54));
  const plaqueH = 34;
  const plaqueX = Math.round(W / 2 - plaqueW / 2);
  const plaqueY = 132;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = 'rgba(13, 17, 27, 0.90)';
  ctx.fillRect(plaqueX, plaqueY, plaqueW, plaqueH);
  ctx.restore();

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 1.25;
  ctx.strokeRect(plaqueX, plaqueY, plaqueW, plaqueH);

  ctx.strokeStyle = 'rgba(253, 230, 138, 0.25)';
  ctx.lineWidth = 0.75;
  ctx.strokeRect(plaqueX + 3.5, plaqueY + 3.5, plaqueW - 7, plaqueH - 7);

  drawShadowedText(ctx, plaqueText, W / 2, plaqueY + plaqueH / 2 + 0.5, '#FEF3C7', {
    shadowBlur: 5,
    shadowOffsetY: 1.5,
    maxWidth: plaqueW - 28,
  });

  // 6. SOLVER CANON NAME BLOCK (FRAUNCES DISPLAY SERIF + METALLIC CHAMPAGNE GRADIENT + CRISP SHADOW)
  setFittedFont(
    ctx,
    t.surfaceCertifies,
    860,
    '600',
    '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    12.5,
    10.5
  );
  drawShadowedText(ctx, t.surfaceCertifies, W / 2, 202, '#CBD5E1', {
    shadowBlur: 5,
    shadowOffsetY: 1.5,
  });

  const safeName = (displayName.trim() || t.defaultDisplayName).slice(0, 40);
  setFittedFont(
    ctx,
    safeName,
    920,
    '700',
    '"Fraunces", Georgia, "Times New Roman", serif',
    52,
    28
  );
  const nameGrad = ctx.createLinearGradient(0, 224, 0, 278);
  nameGrad.addColorStop(0, '#FFFFFF');
  nameGrad.addColorStop(0.55, '#FEF9E7');
  nameGrad.addColorStop(1, '#F3D283');
  drawShadowedText(ctx, safeName, W / 2, 254, nameGrad, {
    shadowBlur: 10,
    shadowOffsetY: 3.5,
    shadowAlpha: 0.96,
    maxWidth: 920,
  });

  drawOrnamentalRule(ctx, W / 2, 294, 320);

  setFittedFont(
    ctx,
    t.surfaceSubline,
    920,
    '600',
    '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    13.5,
    10.5
  );
  drawShadowedText(ctx, t.surfaceSubline, W / 2, 322, '#FDE68A', {
    shadowBlur: 6,
    shadowOffsetY: 2,
  });

  // 7. THREE HIGH-FIDELITY ENGINE MEDALLIONS (LEFT/CENTER STAGE: x=220, 434, 648, y=456)
  const crestY = 454;
  const medallionR = 66;
  const crestPositions = [220, 434, 648];

  // Precision gold astrolabe axis bar connecting the three medallions
  ctx.save();
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.52)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(crestPositions[0] + medallionR + 10, crestY);
  ctx.lineTo(crestPositions[1] - medallionR - 10, crestY);
  ctx.moveTo(crestPositions[1] + medallionR + 10, crestY);
  ctx.lineTo(crestPositions[2] - medallionR - 10, crestY);
  ctx.stroke();

  // Small diamond nodes centered between medallions
  [327, 541].forEach((nx) => {
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.moveTo(nx, crestY - 4.5);
    ctx.lineTo(nx + 4.5, crestY);
    ctx.lineTo(nx, crestY + 4.5);
    ctx.lineTo(nx - 4.5, crestY);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();

  const drawFineArtMedallion = (
    cx: number,
    cy: number,
    img: HTMLImageElement | null,
    auraRgba: string,
    accentHex: string,
    roman: string,
    label: string,
    cropZoom: number,
    drawFallback: () => void
  ) => {
    ctx.save();

    // Soft ambient jewel halo behind medallion
    const aura = ctx.createRadialGradient(cx, cy, medallionR * 0.45, cx, cy, medallionR + 28);
    aura.addColorStop(0, auraRgba);
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, medallionR + 28, 0, Math.PI * 2);
    ctx.fill();

    // Outer engraved bezel ring with studio drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.88)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, medallionR + 9, 0, Math.PI * 2);
    ctx.fillStyle = '#090B11';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = goldGrad;
    ctx.stroke();
    ctx.restore();

    // 24 precision engraved radial ticks around the gold bezel track
    ctx.save();
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI * 2) / 24;
      const isCard = i % 6 === 0;
      const r1 = medallionR + (isCard ? 2 : 3);
      const r2 = medallionR + (isCard ? 8 : 7);
      ctx.strokeStyle = isCard ? 'rgba(254, 243, 199, 0.9)' : 'rgba(229, 184, 92, 0.42)';
      ctx.lineWidth = isCard ? 1.5 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.stroke();
    }
    ctx.restore();

    // Circular-clipped bespoke fine-art portrait
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, medallionR, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#07070A';
    ctx.fillRect(cx - medallionR, cy - medallionR, medallionR * 2, medallionR * 2);

    if (img) {
      const drawSize = medallionR * 2 * cropZoom;
      ctx.drawImage(img, cx - drawSize / 2, cy - drawSize / 2, drawSize, drawSize);
    } else {
      drawFallback();
    }

    // Subtle spherical inner edge shadow for recessed jewel depth
    const edgeShade = ctx.createRadialGradient(
      cx,
      cy,
      medallionR * 0.72,
      cx,
      cy,
      medallionR
    );
    edgeShade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edgeShade.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
    ctx.fillStyle = edgeShade;
    ctx.fillRect(cx - medallionR, cy - medallionR, medallionR * 2, medallionR * 2);
    ctx.restore();

    // Crisp inner accent + gold bevel rims
    ctx.beginPath();
    ctx.arc(cx, cy, medallionR, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = accentHex;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, medallionR - 2.5, 0, Math.PI * 2);
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = 'rgba(254, 243, 199, 0.45)';
    ctx.stroke();

    // Shadowed medallion captions positioned cleanly above the bottom proof plaque
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 11px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
    drawShadowedText(ctx, roman, cx, cy + medallionR + 24, '#FDE68A', {
      shadowBlur: 5,
      shadowOffsetY: 1.5,
    });

    ctx.font = '700 15px "Fraunces", Georgia, serif';
    drawShadowedText(ctx, label, cx, cy + medallionR + 44, '#F8FAFC', {
      shadowBlur: 6,
      shadowOffsetY: 2,
    });

    ctx.restore();
  };

  drawFineArtMedallion(
    crestPositions[0],
    crestY,
    art.heartImg,
    'rgba(225, 29, 72, 0.36)',
    '#FB7185',
    'ENGINE I',
    lang === 'en' ? 'THE HEART' : 'EL CORAZÓN',
    1.07,
    () => {
      ctx.beginPath();
      ctx.moveTo(crestPositions[0], crestY + 30);
      ctx.bezierCurveTo(
        crestPositions[0] - 38,
        crestY + 4,
        crestPositions[0] - 36,
        crestY - 28,
        crestPositions[0] - 14,
        crestY - 28
      );
      ctx.bezierCurveTo(
        crestPositions[0] - 5,
        crestY - 28,
        crestPositions[0] - 1,
        crestY - 20,
        crestPositions[0],
        crestY - 14
      );
      ctx.bezierCurveTo(
        crestPositions[0] + 1,
        crestY - 20,
        crestPositions[0] + 5,
        crestY - 28,
        crestPositions[0] + 14,
        crestY - 28
      );
      ctx.bezierCurveTo(
        crestPositions[0] + 36,
        crestY - 28,
        crestPositions[0] + 38,
        crestY + 4,
        crestPositions[0],
        crestY + 30
      );
      ctx.fillStyle = '#BE123C';
      ctx.fill();
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  );

  drawFineArtMedallion(
    crestPositions[1],
    crestY,
    art.handImg,
    'rgba(245, 158, 11, 0.34)',
    '#F59E0B',
    'ENGINE II',
    lang === 'en' ? 'THE HAND' : 'LA MANO',
    1.1,
    () => {
      ctx.beginPath();
      ctx.moveTo(crestPositions[1] - 34, crestY - 4);
      ctx.lineTo(crestPositions[1] + 34, crestY - 4);
      ctx.lineTo(crestPositions[1] + 20, crestY + 10);
      ctx.lineTo(crestPositions[1] + 26, crestY + 26);
      ctx.lineTo(crestPositions[1] - 26, crestY + 26);
      ctx.lineTo(crestPositions[1] - 20, crestY + 10);
      ctx.closePath();
      ctx.fillStyle = '#D97706';
      ctx.fill();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  );

  drawFineArtMedallion(
    crestPositions[2],
    crestY,
    art.brainImg,
    'rgba(56, 189, 248, 0.34)',
    '#60A5FA',
    'ENGINE III',
    lang === 'en' ? 'THE BRAIN' : 'LA MENTE',
    1.09,
    () => {
      ctx.fillStyle = '#2563EB';
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(crestPositions[2] - 12, crestY, 22, 0, Math.PI * 2);
      ctx.arc(crestPositions[2] + 12, crestY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  );

  // 8. SCANNABLE 2D VERIFICATION QR CARD (RIGHT SIDE: x=834, y=362)
  const verifyUrl = `https://unbrokenpress.com/#sanctum?verify=${grandProof}`;
  const qrBoxSize = 216;
  const qrX = 834;
  const qrY = 362;

  // Recessed dark card housing the QR frame + captions cleanly
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = 'rgba(10, 14, 24, 0.94)';
  ctx.fillRect(qrX - 16, qrY - 16, qrBoxSize + 32, qrBoxSize + 78);
  ctx.restore();

  ctx.strokeStyle = 'rgba(229, 184, 92, 0.58)';
  ctx.lineWidth = 1.25;
  ctx.strokeRect(qrX - 16, qrY - 16, qrBoxSize + 32, qrBoxSize + 78);

  // High-contrast archival ivory mat for instant phone scanning
  ctx.fillStyle = '#FAF8F2';
  ctx.fillRect(qrX, qrY, qrBoxSize, qrBoxSize);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(qrX - 3, qrY - 3, qrBoxSize + 6, qrBoxSize + 6);

  try {
    const qrData = QRCode.create(verifyUrl, { errorCorrectionLevel: 'M' });
    const count = qrData.modules.size;
    const quiet = 12;
    const cellSize = (qrBoxSize - quiet * 2) / count;
    ctx.fillStyle = '#0B0E14';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qrData.modules.get(r, c)) {
          ctx.fillRect(
            Math.floor(qrX + quiet + c * cellSize),
            Math.floor(qrY + quiet + r * cellSize),
            Math.ceil(cellSize),
            Math.ceil(cellSize)
          );
        }
      }
    }
  } catch {
    ctx.fillStyle = '#0B0E14';
    ctx.font = '700 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(grandProof, qrX + qrBoxSize / 2, qrY + qrBoxSize / 2);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 11.5px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  drawShadowedText(ctx, t.surfaceScanLabel, qrX + qrBoxSize / 2, qrY + qrBoxSize + 24, '#FDE68A', {
    shadowBlur: 4,
    shadowOffsetY: 1.5,
  });

  ctx.font = '600 9.5px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  drawShadowedText(ctx, t.surfaceScanSub, qrX + qrBoxSize / 2, qrY + qrBoxSize + 44, '#94A3B8', {
    shadowBlur: 4,
    shadowOffsetY: 1,
  });

  // 9. CRYPTOGRAPHIC PROOF PLAQUE & ARCHIVAL FOOTER
  const proofX = 114;
  const proofY = 594;
  const proofW = 668;
  const proofH = 66;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = 'rgba(10, 14, 24, 0.94)';
  ctx.fillRect(proofX, proofY, proofW, proofH);
  ctx.restore();

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(proofX, proofY, proofW, proofH);

  ctx.strokeStyle = 'rgba(229, 184, 92, 0.25)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(proofX + 4, proofY + 4, proofW - 8, proofH - 8);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '600 10.5px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  drawShadowedText(ctx, 'CRYPTOGRAPHIC GRAND VAULT PROOF', proofX + 22, proofY + 21, '#94A3B8', {
    shadowBlur: 4,
    shadowOffsetY: 1,
  });

  const proofCodeLine = `PROOF: UNBROKEN-3E-${grandProof}`;
  setFittedFont(
    ctx,
    proofCodeLine,
    proofW - 44,
    '700',
    '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    21,
    14
  );
  drawShadowedText(ctx, proofCodeLine, proofX + 22, proofY + 45, '#FEF08A', {
    shadowBlur: 7,
    shadowOffsetY: 2,
    maxWidth: proofW - 44,
  });

  // Cleanly positioned archival colophon well inside the bottom inner rule (y=720)
  ctx.font = '600 11px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textAlign = 'left';
  drawShadowedText(ctx, t.surfaceFooterLeft, 114, 696, '#94A3B8', {
    shadowBlur: 4,
    shadowOffsetY: 1.5,
  });

  ctx.textAlign = 'right';
  drawShadowedText(ctx, 'CJ & SANDRA GREEN · UNBROKENPRESS.COM', W - 114, 696, '#E5B85C', {
    shadowBlur: 5,
    shadowOffsetY: 1.5,
  });
}

export const VaultBreakerTrophyGenerator: React.FC<VaultBreakerTrophyGeneratorProps> = ({
  lang,
  grandProof,
  canonName,
  onChangeCanonName,
}) => {
  const t = TROPHY_COPY[lang];
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lensBoost, setLensBoost] = useState<number>(0);
  const [artAssets, setArtAssets] = useState<SanctumArtBundle>(() => getCachedSanctumArtAssets());
  const [fontsReady, setFontsReady] = useState<boolean>(false);

  // Hydrate high-res fine-art medallions & web fonts so canvas renders razor-sharp
  useEffect(() => {
    let active = true;
    loadSanctumArtAssets().then((bundle) => {
      if (active) setArtAssets(bundle);
    });
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    }
    return () => {
      active = false;
    };
  }, []);

  // Render true 1200x800 stego certificate on offscreen source canvas, then project onto preview canvas
  useEffect(() => {
    const src = sourceCanvasRef.current;
    const dst = previewCanvasRef.current;
    if (!src || !dst) return;

    renderTrueStegoCertificate(src, canonName, grandProof, lang, artAssets);

    dst.width = 1200;
    dst.height = 800;
    const dctx = dst.getContext('2d');
    const sctx = src.getContext('2d', { willReadFrequently: true });
    if (!dctx || !sctx) return;

    if (lensBoost <= 0) {
      dctx.drawImage(src, 0, 0);
      return;
    }

    // Architect's Forensic Contrast Lens: amplifies tiny #0e121a -> #141a26 deltas on the preview
    // canvas without altering the untouched true-stego source canvas used for PNG download!
    const imgData = sctx.getImageData(0, 0, 1200, 800);
    const data = imgData.data;
    const intensity = lensBoost / 100; // 0..1
    const gain = 1 + intensity * 26;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      // Target the obsidian dark range (#0e121a..#1a2232) so stego text pops cleanly on Chromebooks
      const isNearObsidian = r <= 34 && g <= 40 && b <= 52;
      if (isNearObsidian) {
        const dr = Math.max(0, r - 14);
        const dg = Math.max(0, g - 18);
        const db = Math.max(0, b - 26);
        const signal = dr + dg + db;
        if (signal > 1) {
          // Reveal hidden Architect glyphs in luminous spectral gold/cyan!
          data[i] = Math.min(255, Math.round(r + dr * gain * 1.15 + signal * 4.5 * intensity));
          data[i + 1] = Math.min(255, Math.round(g + dg * gain * 1.35 + signal * 6.5 * intensity));
          data[i + 2] = Math.min(255, Math.round(b + db * gain * 0.9 + signal * 3.2 * intensity));
        } else {
          // Deepen #0e121a obsidian noise floor slightly for maximum readability
          data[i] = Math.max(0, Math.round(r * (1 - intensity * 0.65)));
          data[i + 1] = Math.max(0, Math.round(g * (1 - intensity * 0.65)));
          data[i + 2] = Math.max(0, Math.round(b * (1 - intensity * 0.65)));
        }
      }
    }

    dctx.putImageData(imgData, 0, 0);
  }, [artAssets, canonName, fontsReady, grandProof, lang, lensBoost]);

  const handleDownloadPng = () => {
    const src = sourceCanvasRef.current;
    if (!src) return;
    const dataUrl = src.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `unbroken-press-vault-breaker-certificate-${grandProof}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleToggleLens = () => {
    setLensBoost((prev) => (prev > 0 ? 0 : 85));
  };

  return (
    <section
      aria-labelledby="sanctum-trophy-heading"
      className="mt-8 overflow-hidden rounded-lg border border-amber-400/65 bg-gradient-to-br from-[#191309]/96 via-[#10131D]/96 to-[#0A0C12]/96 p-5 shadow-[0_22px_54px_rgba(0,0,0,0.7),0_0_36px_rgba(229,184,92,0.16)] sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-amber-400/25 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-300 uppercase">
              {t.kicker}
            </p>
          </div>
          <h3
            id="sanctum-trophy-heading"
            className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl"
          >
            {t.title}
          </h3>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
            {t.subtitle}
          </p>
        </div>

        <div className="shrink-0 rounded border border-amber-400/45 bg-[#090C13] px-3.5 py-2 text-right">
          <p className="font-mono text-[9px] tracking-wider text-zinc-400 uppercase">
            {t.proofLabel}
          </p>
          <p className="mt-0.5 font-mono text-xs font-bold tracking-wider text-amber-300 tabular-nums">
            UNBROKEN-3E-{grandProof}
          </p>
        </div>
      </div>

      {/* Canon Ledger Name Input + Download CTA */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="sanctum-canon-name-input"
            className="block font-mono text-[11px] font-semibold text-amber-200"
          >
            {t.nameLabel}
          </label>
          <input
            id="sanctum-canon-name-input"
            type="text"
            maxLength={40}
            value={canonName}
            onChange={(e) => onChangeCanonName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="mt-1.5 w-full rounded border border-amber-400/35 bg-[#07090E] px-3.5 py-2.5 font-sans text-sm text-white placeholder:text-zinc-500 focus:border-amber-300 focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded border border-amber-200 bg-amber-400 px-5 py-2.5 text-xs font-bold text-zinc-950 shadow-[0_0_24px_rgba(245,184,65,0.28)] transition-colors hover:bg-amber-300 cursor-pointer whitespace-nowrap"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{t.downloadBtn}</span>
        </button>
      </div>

      {/* Hidden True-Stego 1200x800 Source Canvas (Always exported cleanly on Download) */}
      <canvas ref={sourceCanvasRef} width={1200} height={800} className="hidden" aria-hidden="true" />

      {/* Live Preview Canvas (1200x800 aspect ratio) */}
      <div className="mt-5 overflow-hidden rounded-lg border border-amber-400/40 bg-[#07090E] p-2 shadow-inner">
        <canvas
          ref={previewCanvasRef}
          width={1200}
          height={800}
          aria-label="Unbroken Press Vault Breaker Dual-Layer Steganographic QR Certificate"
          className="block h-auto w-full rounded"
        />
      </div>

      {/* Interactive Architect's Contrast Lens Controls */}
      <div className="mt-4 flex flex-col gap-3 rounded-md border border-sky-400/30 bg-[#080C15]/92 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={handleToggleLens}
            aria-pressed={lensBoost > 0}
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              lensBoost > 0
                ? 'border-sky-300 bg-sky-400/20 text-sky-200'
                : 'border-amber-400/40 bg-amber-500/10 text-amber-200 hover:border-sky-300 hover:text-sky-200'
            }`}
          >
            <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lensBoost > 0 ? t.lensToggleOn : t.lensToggleOff}</span>
          </button>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sanctum-contrast-lens-slider"
              className="whitespace-nowrap font-mono text-[11px] font-semibold text-zinc-300"
            >
              {t.lensSliderLabel}:
            </label>
            <input
              id="sanctum-contrast-lens-slider"
              type="range"
              min={0}
              max={100}
              step={5}
              value={lensBoost}
              onChange={(e) => setLensBoost(Number(e.target.value))}
              className="h-2 w-36 accent-amber-400 sm:w-44 cursor-pointer"
            />
            <span className="w-10 font-mono text-xs font-bold text-amber-300 tabular-nums">
              {lensBoost}%
            </span>
          </div>
        </div>

        <p className="max-w-md text-[11px] leading-relaxed text-zinc-400">
          <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          {t.lensHint}
        </p>
      </div>
    </section>
  );
};

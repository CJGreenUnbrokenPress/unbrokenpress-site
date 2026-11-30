/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Award, Download, Microscope, ShieldCheck } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';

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
    title: 'Vault Breaker Trophy Generator (1200×800 PNG)',
    subtitle:
      'Enter your Solver Handle or Canon Ledger Name (for inclusion as a background citizen, vessel, or ledger entry in a future Unbroken Mark or Gilded Ledger volume). Your certificate embeds a scannable proof QR code plus a hidden sub-surface pixel layer inside the dark obsidian border.',
    nameLabel: 'Solver Handle / Canon Ledger Name',
    namePlaceholder: 'e.g., Captain Mira Voss or your preferred handle…',
    defaultDisplayName: 'ANONYMOUS VAULT BREAKER',
    proofLabel: 'Composite Grand Vault Proof',
    lensToggleOn: '🔬 Contrast Lens: Active',
    lensToggleOff: "🔬 Toggle Architect's Contrast Lens",
    lensSliderLabel: 'Forensic Gamma / Contrast Boost',
    lensHint:
      'Slide up on any Chromebook or phone to amplify dark border pixels (#0e121a vs #141a26) and uncover the hidden Architect Easter Egg. Your downloaded PNG keeps the true stealth layer intact.',
    downloadBtn: '⬇️ Download PNG Trophy',
    surfaceHeader: 'UNBROKEN PRESS LLC · THREE-ENGINE SANCTUM',
    surfaceBadge: 'OFFICIAL VAULT BREAKER TROPHY · ALL 3 ENGINES FORGED',
    surfaceCertifies: 'THIS ARCHIVAL RECORD CERTIFIES THAT',
    surfaceSubline: 'FORGED HEART, HAND & BRAIN SEALS ACROSS THE THREE REALMS',
    surfaceScanLabel: 'SCAN TO VERIFY',
    surfaceFooterLeft: 'CANON LEDGER REGISTRY · PHOENIX, ARIZONA',
  },
  es: {
    kicker: 'PAQUETE DE PRESTIGIO SIEMPRE INCLUIDO · CERTIFICADO QR ESTEGANOGRÁFICO DOBLE',
    title: 'Generador de Trofeo Rompebóvedas (PNG 1200×800)',
    subtitle:
      'Ingresa tu Alias o Nombre para el Libro Mayor del Canon (para aparecer como ciudadano, nave o asiento de archivo en un futuro volumen de La Marca Firme o The Gilded Ledger). Tu certificado integra un código QR verificable y una capa oculta de píxeles en el borde obsidiana.',
    nameLabel: 'Alias de Buscador / Nombre en el Libro Mayor del Canon',
    namePlaceholder: 'Ej.: Capitana Mira Voss o tu alias preferido…',
    defaultDisplayName: 'ROMPEBÓVEDAS ANÓNIMO',
    proofLabel: 'Prueba Compuesta de la Gran Bóveda',
    lensToggleOn: '🔬 Lente de Contraste: Activa',
    lensToggleOff: '🔬 Activar Lente de Contraste del Arquitecto',
    lensSliderLabel: 'Amplificación Forense de Contraste / Gamma',
    lensHint:
      'Desliza en cualquier Chromebook o móvil para amplificar los píxeles oscuros del borde (#0e121a vs #141a26) y revelar el mensaje oculto del Arquitecto. El PNG descargado conserva la capa sigilosa intacta.',
    downloadBtn: '⬇️ Descargar Trofeo PNG',
    surfaceHeader: 'UNBROKEN PRESS LLC · SANTUARIO DE LOS TRES MOTORES',
    surfaceBadge: 'TROFEO OFICIAL ROMPEBÓVEDAS · 3 MOTORES FORJADOS',
    surfaceCertifies: 'ESTE REGISTRO DE ARCHIVO CERTIFICA QUE',
    surfaceSubline: 'FORJÓ LOS SELLOS DE CORAZÓN, MANO Y MENTE EN LOS TRES REINOS',
    surfaceScanLabel: 'ESCANEAR PRUEBA',
    surfaceFooterLeft: 'REGISTRO DEL CANON · PHOENIX, ARIZONA',
  },
} as const;

/**
 * Draws the true 1200x800 Dual-Layer Steganographic Trophy onto a Canvas:
 * - Surface layer: ornate Kintsugi gold frame, Canon Name, 3 Engine Crests, Grand Proof, scannable QR.
 * - Sub-surface hacker layer: #141a26 pixels on #0e121a dark obsidian border spelling out the Architect Easter Egg.
 */
function renderTrueStegoCertificate(
  canvas: HTMLCanvasElement,
  displayName: string,
  grandProof: string,
  lang: SanctumLang
): void {
  const t = TROPHY_COPY[lang];
  const W = 1200;
  const H = 800;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  // 1. Exact obsidian stego base (#0e121a) across the entire 1200x800 card
  ctx.fillStyle = '#0e121a';
  ctx.fillRect(0, 0, W, H);

  // Subtle interior parlor vignette strictly inside the gold frame (leaves outer 52px border pure #0e121a for stego!)
  const innerGrad = ctx.createRadialGradient(600, 390, 90, 600, 400, 560);
  innerGrad.addColorStop(0, '#181e2c');
  innerGrad.addColorStop(0.65, '#10141f');
  innerGrad.addColorStop(1, '#0e121a');
  ctx.fillStyle = innerGrad;
  ctx.fillRect(58, 58, W - 116, H - 116);

  // 2. SUB-SURFACE HACKER LAYER (TRUE STEGANOGRAPHY: #141a26 on #0e121a)
  // Virtually invisible to the naked eye, crystal clear under contrast/gamma amplification!
  ctx.save();
  ctx.fillStyle = '#141a26';
  ctx.font = '700 13px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Top obsidian border stego secret
  ctx.fillText(STEGO_SECRET_LINE, W / 2, 29);
  // Bottom obsidian border stego secret (mirrored backup band)
  ctx.fillText(STEGO_SECRET_LINE, W / 2, H - 29);

  // Subtle side-border forensic coordinates in #141a26
  ctx.font = '600 11px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
  ctx.save();
  ctx.translate(27, H / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(`ROOM C105 · STEGO LAYER · PROOF UNBROKEN-3E-${grandProof}`, 0, 0);
  ctx.restore();
  ctx.save();
  ctx.translate(W - 27, H / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillText(`NO LIVING BEING IS RUBBLE · ACORN ENOUGH`, 0, 0);
  ctx.restore();
  ctx.restore();

  // 3. SURFACE LAYER: Multi-rule Kintsugi Gold Borders & Corner Fractures
  const goldGrad = ctx.createLinearGradient(56, 56, W - 56, H - 56);
  goldGrad.addColorStop(0, '#FDE68A');
  goldGrad.addColorStop(0.35, '#E5B85C');
  goldGrad.addColorStop(0.7, '#C99E4C');
  goldGrad.addColorStop(1, '#FDE68A');

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 58, W - 116, H - 116);

  ctx.strokeStyle = 'rgba(229, 184, 92, 0.42)';
  ctx.lineWidth = 1;
  ctx.strokeRect(70, 70, W - 140, H - 140);

  // Kintsugi gold lacquer corner veins
  ctx.save();
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  const drawSeam = (pts: [number, number][]) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
  };
  drawSeam([
    [58, 134],
    [102, 118],
    [126, 94],
    [164, 58],
  ]);
  drawSeam([
    [W - 58, 134],
    [W - 104, 114],
    [W - 134, 88],
    [W - 170, 58],
  ]);
  drawSeam([
    [58, H - 142],
    [110, H - 118],
    [144, H - 84],
    [176, H - 58],
  ]);
  drawSeam([
    [W - 58, H - 142],
    [W - 108, H - 116],
    [W - 138, H - 86],
    [W - 174, H - 58],
  ]);
  ctx.restore();

  // 4. Archival Header & Sequential/Timestamped Vault Breaker Badge
  const dateStamp = new Date().toISOString().slice(0, 10);
  const rankTag = `VB-${grandProof.slice(0, 4)} · ${dateStamp}`;

  ctx.fillStyle = '#E5B85C';
  ctx.font = '700 14px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(t.surfaceHeader, W / 2, 116);

  // Top Pill-Free Architectural Plaque
  ctx.fillStyle = 'rgba(229, 184, 92, 0.14)';
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.fillRect(W / 2 - 270, 134, 540, 32);
  ctx.strokeRect(W / 2 - 270, 134, 540, 32);

  ctx.fillStyle = '#FEF3C7';
  ctx.font = '700 13px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText(`${t.surfaceBadge}  ·  ${rankTag}`, W / 2, 155);

  // 5. Solver Canon Name Block
  ctx.fillStyle = '#A1A1AA';
  ctx.font = '600 13px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText(t.surfaceCertifies, W / 2, 214);

  const safeName = (displayName.trim() || t.defaultDisplayName).slice(0, 40);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 50px Georgia, "Times New Roman", serif';
  ctx.fillText(safeName, W / 2, 274, 940);

  // Gold Underline
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 290, 298);
  ctx.lineTo(W / 2 + 290, 298);
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.font = '600 14px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText(t.surfaceSubline, W / 2, 330);

  // 6. Three Forged Engine Crests (Heart Crimson · Hand Amber · Brain Cobalt)
  const drawEngineMedallion = (
    cx: number,
    cy: number,
    ringColor: string,
    fillColor: string,
    roman: string,
    label: string,
    drawGlyph: () => void
  ) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ringColor;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.5)';
    ctx.stroke();

    drawGlyph();

    ctx.fillStyle = '#FDE68A';
    ctx.font = '700 11px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(roman, cx, cy + 76);
    ctx.fillStyle = '#E4E4E7';
    ctx.font = '600 13px Georgia, serif';
    ctx.fillText(label, cx, cy + 94);
    ctx.restore();
  };

  // Left-side composition (x = 180..720) leaves generous room on the right for the crisp QR code
  const crestY = 442;
  drawEngineMedallion(
    220,
    crestY,
    '#FB7185',
    '#2A0C15',
    'ENGINE I',
    lang === 'en' ? 'THE HEART' : 'EL CORAZÓN',
    () => {
      ctx.beginPath();
      ctx.moveTo(220, crestY + 22);
      ctx.bezierCurveTo(188, crestY + 2, 190, crestY - 22, 208, crestY - 22);
      ctx.bezierCurveTo(215, crestY - 22, 218, crestY - 17, 220, crestY - 12);
      ctx.bezierCurveTo(222, crestY - 17, 225, crestY - 22, 232, crestY - 22);
      ctx.bezierCurveTo(250, crestY - 22, 252, crestY + 2, 220, crestY + 22);
      ctx.fillStyle = '#E11D48';
      ctx.fill();
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  );

  drawEngineMedallion(
    420,
    crestY,
    '#F59E0B',
    '#291A09',
    'ENGINE II',
    lang === 'en' ? 'THE HAND' : 'LA MANO',
    () => {
      // Stylized Anvil Emblem
      ctx.beginPath();
      ctx.moveTo(392, crestY - 6);
      ctx.lineTo(448, crestY - 6);
      ctx.lineTo(436, crestY + 6);
      ctx.lineTo(442, crestY + 20);
      ctx.lineTo(398, crestY + 20);
      ctx.lineTo(404, crestY + 6);
      ctx.closePath();
      ctx.fillStyle = '#D97706';
      ctx.fill();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Strike glint above anvil
      ctx.beginPath();
      ctx.moveTo(420, crestY - 26);
      ctx.lineTo(420, crestY - 12);
      ctx.moveTo(408, crestY - 20);
      ctx.lineTo(414, crestY - 13);
      ctx.moveTo(432, crestY - 20);
      ctx.lineTo(426, crestY - 13);
      ctx.stroke();
    }
  );

  drawEngineMedallion(
    620,
    crestY,
    '#60A5FA',
    '#0E1C3D',
    'ENGINE III',
    lang === 'en' ? 'THE BRAIN' : 'LA MENTE',
    () => {
      // Synapse Hex Constellation
      ctx.beginPath();
      ctx.moveTo(620, crestY - 24);
      ctx.lineTo(642, crestY - 10);
      ctx.lineTo(638, crestY + 14);
      ctx.lineTo(620, crestY + 24);
      ctx.lineTo(602, crestY + 14);
      ctx.lineTo(598, crestY - 10);
      ctx.closePath();
      ctx.fillStyle = '#2563EB';
      ctx.fill();
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      [
        [620, crestY - 10],
        [609, crestY + 4],
        [631, crestY + 4],
        [620, crestY + 12],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  );

  // Connecting Kintsugi gold baseline between the three crests
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(276, crestY);
  ctx.lineTo(364, crestY);
  ctx.moveTo(476, crestY);
  ctx.lineTo(564, crestY);
  ctx.stroke();

  // 7. Scannable 2D Verification QR Code (Right side, encoding https://unbrokenpress.com/#sanctum?verify=${grandProof})
  const verifyUrl = `https://unbrokenpress.com/#sanctum?verify=${grandProof}`;
  const qrBoxSize = 216;
  const qrX = 836;
  const qrY = 360;

  // High-contrast ivory frame for instantaneous smartphone scanning
  ctx.fillStyle = '#FAF8F2';
  ctx.fillRect(qrX, qrY, qrBoxSize, qrBoxSize);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  ctx.strokeRect(qrX - 4, qrY - 4, qrBoxSize + 8, qrBoxSize + 8);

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
    // Fallback text if QR matrix generation fails unexpectedly
    ctx.fillStyle = '#0B0E14';
    ctx.font = '700 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(grandProof, qrX + qrBoxSize / 2, qrY + qrBoxSize / 2);
  }

  ctx.fillStyle = '#E5B85C';
  ctx.font = '700 11px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(t.surfaceScanLabel, qrX + qrBoxSize / 2, qrY + qrBoxSize + 24);

  // 8. Composite Proof Plaque & Footer
  ctx.fillStyle = 'rgba(11, 14, 22, 0.92)';
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.fillRect(114, 608, 668, 56);
  ctx.strokeRect(114, 608, 668, 56);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '600 11px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('CRYPTOGRAPHIC GRAND VAULT PROOF', 136, 628);

  ctx.fillStyle = '#FEF08A';
  ctx.font = '700 20px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillText(`PROOF: UNBROKEN-3E-${grandProof}`, 136, 652);

  // Footer signature line
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '600 11px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(t.surfaceFooterLeft, 114, 704);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#E5B85C';
  ctx.fillText('CJ & SANDRA GREEN · UNBROKENPRESS.COM', W - 114, 704);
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

  // Render true 1200x800 stego certificate on offscreen source canvas, then project onto preview canvas
  useEffect(() => {
    const src = sourceCanvasRef.current;
    const dst = previewCanvasRef.current;
    if (!src || !dst) return;

    renderTrueStegoCertificate(src, canonName, grandProof, lang);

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
  }, [canonName, grandProof, lang, lensBoost]);

  const handleDownloadPng = () => {
    const src = sourceCanvasRef.current;
    if (!src) return;
    const dataUrl = src.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `unbroken-press-vault-breaker-trophy-${grandProof}.png`;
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
      className="mt-8 overflow-hidden rounded-lg border border-amber-400/70 bg-gradient-to-br from-[#1B1408]/96 via-[#10131D]/96 to-[#0A0C12]/96 p-5 shadow-[0_22px_54px_rgba(0,0,0,0.7),0_0_36px_rgba(229,184,92,0.18)] sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-amber-400/25 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-300 uppercase">
              🏆 {t.kicker}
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
          <p className="mt-0.5 font-mono text-xs font-bold tracking-wider text-amber-300">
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
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded border border-amber-200 bg-amber-400 px-5 py-2.5 text-xs font-bold text-zinc-950 shadow-[0_0_24px_rgba(245,184,65,0.3)] transition-colors hover:bg-amber-300 cursor-pointer"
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
          aria-label="Unbroken Press Vault Breaker Dual-Layer Steganographic QR Trophy Certificate"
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
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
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

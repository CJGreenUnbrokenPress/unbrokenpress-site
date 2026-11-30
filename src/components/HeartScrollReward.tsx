/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useMemo, useRef, useState } from 'react';
import { Download, Image as ImageIcon, Printer, ScrollText } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';

interface HeartScrollRewardProps {
  lang: SanctumLang;
  masterHeartKey: string | null;
}

const SCROLL_COPY = {
  en: {
    kicker: 'SUB-VAULT I MILESTONE UNLOCKED · 1 OF 3 ENGINE SEALS',
    title: "The Ceiling-Holders' Heart Scroll",
    loreLead:
      '“An engine without a heart is just a millstone grinding bone into coin…”',
    loreBody1:
      'In the High Seam of The Unbroken Mark, miners learned before they learned to read that iron remembers the hand that tempers it—and stone remembers who stood beneath the roof when the timber cracked. Across the static of Hey Clanker, the chorus of bright machines asks a colder question: what remains human when every calculation can be outsourced?',
    loreBody2:
      'Beneath The Living Arch, the first World Engine answers both realms at once. You do not hold a ceiling because the contract pays well; you hold it because the person standing beside you is not rubble. Keep your Master Heart Key close—two engines still sleep in the dark.',
    loreSignature: '— Archival Fragment 01/03 · Unbroken Press Kintsugi Ledger',
    crestHeading: 'Keeper of the Heart Seal (1/3)',
    crestSub:
      'Client-rendered archival crest. Download as crisp vector SVG, high-resolution Canvas PNG, or print for your shelf.',
    downloadSvg: 'Download SVG Crest',
    downloadPng: 'Download PNG (Canvas)',
    printBtn: 'Print Crest',
    exportingPng: 'Rendering PNG…',
    svgTitleLine1: 'KEEPER OF THE HEART SEAL',
    svgTitleLine2: 'SEAL I OF III · ENGINE OF THE HEART',
    svgFooter: 'UNBROKEN PRESS · THREE-ENGINE SANCTUM',
  },
  es: {
    kicker: 'HITO DE SUB-BÓVEDA I DESBLOQUEADO · 1 DE 3 SELLOS DE MOTOR',
    title: 'El Pergamino del Corazón de los Sostenedores del Techo',
    loreLead:
      '«Un motor sin corazón no es más que una piedra de molino moliendo hueso para hacer moneda…»',
    loreBody1:
      'En la Veta Alta de La Marca Firme, los mineros aprendieron antes que a leer que el hierro recuerda la mano que lo templa, y la piedra recuerda quién permaneció bajo el techo cuando crujieron las vigas. Entre la estática de ¡Oye Clanker!, el coro de máquinas brillantes plantea una pregunta más fría: ¿qué sigue siendo humano cuando cada cálculo puede delegarse?',
    loreBody2:
      'Bajo El Arco Viviente, el primer Motor del Mundo responde a ambos reinos a la vez. No sostienes el techo porque el contrato pague bien; lo sostienes porque quien está a tu lado no es escombro. Guarda tu Llave Maestra del Corazón: dos motores aún duermen en la sombra.',
    loreSignature: '— Fragmento de Archivo 01/03 · Libro Mayor Kintsugi de Unbroken Press',
    crestHeading: 'Guardián del Sello del Corazón (1/3)',
    crestSub:
      'Escudo de archivo renderizado en tu navegador. Descárgalo en vector SVG, PNG de alta resolución o imprímelo.',
    downloadSvg: 'Descargar Escudo SVG',
    downloadPng: 'Descargar PNG (Lienzo)',
    printBtn: 'Imprimir Escudo',
    exportingPng: 'Generando PNG…',
    svgTitleLine1: 'GUARDIÁN DEL SELLO DEL CORAZÓN',
    svgTitleLine2: 'SELLO I DE III · MOTOR DEL CORAZÓN',
    svgFooter: 'UNBROKEN PRESS · SANTUARIO DE LOS TRES MOTORES',
  },
} as const;

function buildHeartCrestSvgMarkup(
  titleLine1: string,
  titleLine2: string,
  footerLine: string,
  stampKey: string
): string {
  const safeKey = stampKey.replace(/[<>&"']/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="${titleLine1}">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#3B0D18"/>
      <stop offset="52%" stop-color="#150B0F"/>
      <stop offset="100%" stop-color="#07070A"/>
    </radialGradient>
    <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="45%" stop-color="#E5B85C"/>
      <stop offset="100%" stop-color="#9A6B22"/>
    </linearGradient>
    <linearGradient id="crimsonCore" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="50%" stop-color="#BE123C"/>
      <stop offset="100%" stop-color="#6B0B24"/>
    </linearGradient>
  </defs>

  <rect width="420" height="420" rx="20" fill="url(#bgGlow)"/>
  <rect x="12" y="12" width="396" height="396" rx="14" fill="none" stroke="url(#goldLeaf)" stroke-width="1.5" stroke-opacity="0.7"/>
  <rect x="20" y="20" width="380" height="380" rx="10" fill="none" stroke="#E5B85C" stroke-width="0.6" stroke-opacity="0.35" stroke-dasharray="4 4"/>

  <!-- Outer Brass Compass Rings -->
  <circle cx="210" cy="186" r="118" fill="none" stroke="url(#goldLeaf)" stroke-width="2"/>
  <circle cx="210" cy="186" r="106" fill="none" stroke="#E5B85C" stroke-width="0.9" stroke-opacity="0.55"/>
  <circle cx="210" cy="186" r="88" fill="#0B080B" stroke="#E5B85C" stroke-width="1.1" stroke-opacity="0.5"/>

  <!-- Kintsugi Golden Fracture Seams Across the Stone Medallion -->
  <path d="M98 150 L142 164 L166 156 L195 178" fill="none" stroke="url(#goldLeaf)" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M322 214 L278 202 L254 218 L224 196" fill="none" stroke="url(#goldLeaf)" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M210 68 L210 98 M210 274 L210 304 M92 186 L122 186 M298 186 L328 186" stroke="url(#goldLeaf)" stroke-width="1.4" stroke-opacity="0.75"/>

  <!-- Forged Crimson & Gold Heart Emblem -->
  <path d="M210 242 C210 242 146 204 146 164 C146 141 164 126 184 126 C197 126 205 133 210 142 C215 133 223 126 236 126 C256 126 274 141 274 164 C274 204 210 242 210 242 Z"
        fill="url(#crimsonCore)" stroke="url(#goldLeaf)" stroke-width="3.2" stroke-linejoin="round"/>
  <!-- Kintsugi Gold Vein Repair Through the Heart -->
  <path d="M188 134 L203 166 L194 188 L214 214 L209 239" fill="none" stroke="#FDE68A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M203 166 L232 178 L250 168" fill="none" stroke="#FDE68A" stroke-width="1.6" stroke-linecap="round"/>

  <!-- Top Roman Seal Badge -->
  <rect x="166" y="42" width="88" height="22" rx="3" fill="#140D0B" stroke="url(#goldLeaf)" stroke-width="1.2"/>
  <text x="210" y="57" text-anchor="middle" fill="#FDE68A" font-family="ui-monospace, SFMono-Regular, monospace" font-size="11" font-weight="700" letter-spacing="2">1 / 3</text>

  <!-- Engraved Archival Typography -->
  <text x="210" y="330" text-anchor="middle" fill="#FEF3C7" font-family="Georgia, serif" font-size="15.5" font-weight="700" letter-spacing="1.4">${titleLine1}</text>
  <text x="210" y="350" text-anchor="middle" fill="#E5B85C" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" font-weight="600" letter-spacing="1.8">${titleLine2}</text>
  <line x1="76" y1="364" x2="344" y2="364" stroke="#E5B85C" stroke-opacity="0.35" stroke-width="1"/>
  <text x="210" y="381" text-anchor="middle" fill="#D4D4D8" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" letter-spacing="1.2">${safeKey}</text>
  <text x="210" y="397" text-anchor="middle" fill="#A1A1AA" font-family="ui-monospace, SFMono-Regular, monospace" font-size="8.2" letter-spacing="1.6">${footerLine}</text>
</svg>`;
}

export const HeartScrollReward: React.FC<HeartScrollRewardProps> = ({
  lang,
  masterHeartKey,
}) => {
  const t = SCROLL_COPY[lang];
  const [exportingPng, setExportingPng] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const stampText = masterHeartKey || 'SEAL-I-VERIFIED · KINTSUGI ARCHIVE';

  const svgMarkup = useMemo(
    () =>
      buildHeartCrestSvgMarkup(
        t.svgTitleLine1,
        t.svgTitleLine2,
        t.svgFooter,
        stampText
      ),
    [stampText, t.svgFooter, t.svgTitleLine1, t.svgTitleLine2]
  );

  const handleDownloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'unbroken-press-keeper-of-the-heart-seal-1-of-3.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadPng = () => {
    if (exportingPng) return;
    setExportingPng(true);
    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      try {
        const size = 840;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, size, size);
          const pngUrl = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = 'unbroken-press-keeper-of-the-heart-seal-1-of-3.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } finally {
        URL.revokeObjectURL(url);
        setExportingPng(false);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setExportingPng(false);
    };
    img.src = url;
  };

  const handlePrintCrest = () => {
    const el = sectionRef.current;
    if (el) {
      document
        .querySelectorAll('[data-print-active="true"]')
        .forEach((node) => node.removeAttribute('data-print-active'));
      el.setAttribute('data-print-active', 'true');
      const cleanup = () => {
        el.removeAttribute('data-print-active');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      window.print();
      window.setTimeout(cleanup, 1500);
    } else {
      window.print();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sanctum-heart-scroll-heading"
      className="sanctum-print-scope mt-8 overflow-hidden rounded-lg border border-amber-400/55 bg-gradient-to-br from-[#1D0D12]/95 via-[#120D10]/95 to-[#0D0E13]/95 p-5 shadow-[0_18px_46px_rgba(0,0,0,0.6),0_0_32px_rgba(229,184,92,0.12)] sm:p-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Exclusive Bilingual Micro-Lore Inscription */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-300 uppercase">
              {t.kicker}
            </p>
          </div>

          <h3
            id="sanctum-heart-scroll-heading"
            className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
          >
            {t.title}
          </h3>

          <blockquote className="mt-4 border-y border-amber-400/30 py-3.5 font-display text-lg italic leading-relaxed text-amber-200 sm:text-xl">
            {t.loreLead}
          </blockquote>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-200">
            <p>{t.loreBody1}</p>
            <p>{t.loreBody2}</p>
          </div>

          <p className="mt-4 font-mono text-[11px] tracking-wide text-amber-300/80">
            {t.loreSignature}
          </p>
        </div>

        {/* Right: Downloadable/Printable Client-Side SVG Keeper of the Heart Seal (1/3) Crest */}
        <div className="flex flex-col items-center rounded-md border border-amber-500/30 bg-[#08070B]/92 p-4 lg:col-span-5">
          <div className="sanctum-print-crest w-full max-w-[260px] overflow-hidden rounded-lg shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`}
              alt={t.crestHeading}
              className="block h-auto w-full"
            />
          </div>

          <h4 className="mt-3 text-center font-display text-base font-semibold text-amber-100">
            {t.crestHeading}
          </h4>
          <p className="mt-1 max-w-xs text-center text-xs text-zinc-400">{t.crestSub}</p>

          <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-1.5 rounded border border-amber-300/75 bg-amber-400 px-3 py-1.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadSvg}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exportingPng}
              className="inline-flex items-center gap-1.5 rounded border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/25 cursor-pointer disabled:opacity-50"
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{exportingPng ? t.exportingPng : t.downloadPng}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintCrest}
              className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.printBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

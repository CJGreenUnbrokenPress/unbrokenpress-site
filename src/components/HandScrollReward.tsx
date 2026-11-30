/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useMemo, useRef, useState } from 'react';
import { Download, Hammer, Image as ImageIcon, Printer } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';

interface HandScrollRewardProps {
  lang: SanctumLang;
  masterHandKey: string | null;
}

const SCROLL_COPY = {
  en: {
    kicker: 'SUB-VAULT II MILESTONE UNLOCKED · 2 OF 3 ENGINE SEALS',
    title: "The Thunder's Anvil & Gilded Ledger Scroll",
    loreLead:
      '“A hand that knows honest weight builds arches that outlive kings…”',
    loreBody1:
      'Along the Cold Iron Road, guildsmiths refuse to balance a beam by rumor—every rivet is struck against the Thunder’s Anvil until the iron rings true. In the counting houses of The Gilded Ledger, brokers trade paper shadows over velvet tables, yet the entire currency collapses the moment the builders stop laying honest mortar.',
    loreBody2:
      'By Hey Clanker Book 3, the lesson bridges stone and silicon alike: automation can copy a blueprint, but only a steady hand bearing real accountability keeps the bridge standing under load. Carry your Master Hand Key well—only the Brain Engine remains to open the Grand Candy Shop.',
    loreSignature: '— Archival Fragment 02/03 · Unbroken Press Kintsugi Ledger',
    crestHeading: 'Master of the Hand Seal (2/3)',
    crestSub:
      'Client-rendered forged-amber archival crest. Download as vector SVG, high-resolution Canvas PNG, or print for your shelf.',
    downloadSvg: 'Download SVG Crest',
    downloadPng: 'Download PNG (Canvas)',
    printBtn: 'Print Crest',
    exportingPng: 'Rendering PNG…',
    svgTitleLine1: 'MASTER OF THE HAND SEAL',
    svgTitleLine2: 'SEAL II OF III · ENGINE OF THE HAND',
    svgFooter: 'UNBROKEN PRESS · THREE-ENGINE SANCTUM',
  },
  es: {
    kicker: 'HITO DE SUB-BÓVEDA II DESBLOQUEADO · 2 DE 3 SELLOS DE MOTOR',
    title: 'El Pergamino del Yunque del Trueno y el Libro Dorado',
    loreLead:
      '«Una mano que conoce el peso honesto construye arcos que sobreviven a los reyes…»',
    loreBody1:
      'A lo largo del Camino de Hierro Frío, los herreros del gremio se niegan a equilibrar una viga por rumores: cada remache se golpea sobre el Yunque del Trueno hasta que el metal resuena limpio. En las casas de cambio de The Gilded Ledger, los corredores negocian sombras de papel sobre mesas de terciopelo, pero toda moneda se derrumba en cuanto los constructores dejan de tender mortero honesto.',
    loreBody2:
      'En ¡Oye Clanker! Libro 3, la lección une la piedra y el silicio por igual: la automatización puede copiar un plano, pero solo una mano firme y responsable sostiene el puente bajo carga. Guarda bien tu Llave Maestra de la Mano: solo queda el Motor del Cerebro para abrir la Gran Tienda de Tesoros.',
    loreSignature: '— Fragmento de Archivo 02/03 · Libro Mayor Kintsugi de Unbroken Press',
    crestHeading: 'Maestro del Sello de la Mano (2/3)',
    crestSub:
      'Escudo de archivo en ámbar forjado renderizado en tu navegador. Descárgalo en vector SVG, PNG de alta resolución o imprímelo.',
    downloadSvg: 'Descargar Escudo SVG',
    downloadPng: 'Descargar PNG (Lienzo)',
    printBtn: 'Imprimir Escudo',
    exportingPng: 'Generando PNG…',
    svgTitleLine1: 'MAESTRO DEL SELLO DE LA MANO',
    svgTitleLine2: 'SELLO II DE III · MOTOR DE LA MANO',
    svgFooter: 'UNBROKEN PRESS · SANTUARIO DE LOS TRES MOTORES',
  },
} as const;

function buildHandCrestSvgMarkup(
  titleLine1: string,
  titleLine2: string,
  footerLine: string,
  stampKey: string
): string {
  const safeKey = stampKey.replace(/[<>&"']/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="${titleLine1}">
  <defs>
    <radialGradient id="amberGlow" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#452708"/>
      <stop offset="52%" stop-color="#191108"/>
      <stop offset="100%" stop-color="#080706"/>
    </radialGradient>
    <linearGradient id="brassLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="45%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
    <linearGradient id="anvilSteel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="35%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#5C2D0C"/>
    </linearGradient>
  </defs>

  <rect width="420" height="420" rx="20" fill="url(#amberGlow)"/>
  <rect x="12" y="12" width="396" height="396" rx="14" fill="none" stroke="url(#brassLeaf)" stroke-width="1.6" stroke-opacity="0.78"/>
  <rect x="20" y="20" width="380" height="380" rx="10" fill="none" stroke="#F59E0B" stroke-width="0.65" stroke-opacity="0.38" stroke-dasharray="5 3"/>

  <!-- Outer Forged Brass Medallion Rings -->
  <circle cx="210" cy="186" r="118" fill="none" stroke="url(#brassLeaf)" stroke-width="2.1"/>
  <circle cx="210" cy="186" r="105" fill="none" stroke="#FBBF24" stroke-width="0.9" stroke-opacity="0.55"/>
  <circle cx="210" cy="186" r="88" fill="#0B0907" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.55"/>

  <!-- Kintsugi Molten Gold Seams -->
  <path d="M96 154 L138 168 L162 158 L190 176" fill="none" stroke="url(#brassLeaf)" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M324 214 L280 200 L256 216 L228 196" fill="none" stroke="url(#brassLeaf)" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M210 68 L210 98 M210 274 L210 304 M92 186 L122 186 M298 186 L328 186" stroke="url(#brassLeaf)" stroke-width="1.4" stroke-opacity="0.75"/>

  <!-- Forged Hammer Crossing Above Thunder's Anvil -->
  <g stroke="url(#brassLeaf)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <!-- Hammer Handle & Head -->
    <path d="M180 120 L238 176" stroke="#FDE68A" stroke-width="4.5"/>
    <rect x="164" y="108" width="36" height="17" rx="3" transform="rotate(-45 182 116)" fill="url(#anvilSteel)" stroke="#FEF08A" stroke-width="1.8"/>
    <!-- Forge Spark Rays -->
    <path d="M210 126 L210 112 M228 134 L238 124 M192 134 L182 124" stroke="#FEF08A" stroke-width="1.6"/>
    <!-- Heavy Thunder's Anvil Silhouette -->
    <path d="M142 178 L272 178 C272 192 254 198 242 200 L246 226 L262 238 L158 238 L174 226 L178 200 C162 198 148 190 142 178 Z"
          fill="url(#anvilSteel)" stroke="#FEF08A" stroke-width="2.4"/>
    <!-- Kintsugi Gold Vein Repair Across Anvil -->
    <path d="M196 178 L206 202 L198 218 L214 238" fill="none" stroke="#FEF9C3" stroke-width="2.2"/>
  </g>

  <!-- Top Roman Seal Badge -->
  <rect x="166" y="42" width="88" height="22" rx="3" fill="#140E07" stroke="url(#brassLeaf)" stroke-width="1.2"/>
  <text x="210" y="57" text-anchor="middle" fill="#FEF08A" font-family="ui-monospace, SFMono-Regular, monospace" font-size="11" font-weight="700" letter-spacing="2">2 / 3</text>

  <!-- Engraved Archival Typography -->
  <text x="210" y="330" text-anchor="middle" fill="#FEF3C7" font-family="Georgia, serif" font-size="15.5" font-weight="700" letter-spacing="1.4">${titleLine1}</text>
  <text x="210" y="350" text-anchor="middle" fill="#FBBF24" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" font-weight="600" letter-spacing="1.8">${titleLine2}</text>
  <line x1="76" y1="364" x2="344" y2="364" stroke="#F59E0B" stroke-opacity="0.38" stroke-width="1"/>
  <text x="210" y="381" text-anchor="middle" fill="#E4E4E7" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" letter-spacing="1.2">${safeKey}</text>
  <text x="210" y="397" text-anchor="middle" fill="#A1A1AA" font-family="ui-monospace, SFMono-Regular, monospace" font-size="8.2" letter-spacing="1.6">${footerLine}</text>
</svg>`;
}

export const HandScrollReward: React.FC<HandScrollRewardProps> = ({
  lang,
  masterHandKey,
}) => {
  const t = SCROLL_COPY[lang];
  const [exportingPng, setExportingPng] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const stampText = masterHandKey || 'SEAL-II-VERIFIED · THUNDER ANVIL ARCHIVE';

  const svgMarkup = useMemo(
    () =>
      buildHandCrestSvgMarkup(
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
    link.download = 'unbroken-press-master-of-the-hand-seal-2-of-3.svg';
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
          link.download = 'unbroken-press-master-of-the-hand-seal-2-of-3.png';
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
      aria-labelledby="sanctum-hand-scroll-heading"
      className="sanctum-print-scope mt-6 overflow-hidden rounded-lg border border-amber-400/60 bg-gradient-to-br from-[#1F1508]/95 via-[#140F09]/95 to-[#0D0C0B]/95 p-5 shadow-[0_18px_46px_rgba(0,0,0,0.6),0_0_32px_rgba(245,158,11,0.14)] sm:p-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Exclusive Bilingual Craft Inscription */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2">
            <Hammer className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-300 uppercase">
              {t.kicker}
            </p>
          </div>

          <h3
            id="sanctum-hand-scroll-heading"
            className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
          >
            {t.title}
          </h3>

          <blockquote className="mt-4 border-y border-amber-400/35 py-3.5 font-display text-lg italic leading-relaxed text-amber-200 sm:text-xl">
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

        {/* Right: Downloadable/Printable Client-Side SVG Master of the Hand Seal (2/3) Crest */}
        <div className="flex flex-col items-center rounded-md border border-amber-500/35 bg-[#090806]/92 p-4 lg:col-span-5">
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

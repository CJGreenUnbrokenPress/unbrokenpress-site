/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useMemo, useRef, useState } from 'react';
import { Brain, Download, Image as ImageIcon, Printer } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';

interface BrainScrollRewardProps {
  lang: SanctumLang;
  masterBrainKey: string | null;
}

const SCROLL_COPY = {
  en: {
    kicker: 'SUB-VAULT III MILESTONE UNLOCKED · 3 OF 3 ENGINE SEALS',
    title: "The Room C105 & Socratic Architect's Scroll",
    loreLead:
      '“Never accept an answer you cannot test with your own eyes, weigh with your own hands, and defend with an unbroken conscience…”',
    loreBody1:
      'On the dry-erase boards of Room C105, middle-school scientists learned the Five-Step CER creed long before they ever met an algorithm: Prompt, Claim, Evidence, Reasoning, and the Unanswered Question that keeps every true mind humble. Where others saw noise, the Socratic Architect saw a compass.',
    loreBody2:
      'When Heart, Hand, and Brain lock in unison across Unbroken Learning, Hey Clanker, and The Living Arch, the armored glass parts. Every treasure on the shelf—and your Dual-Layer Steganographic Vault Breaker Certificate below—now answers to your proof.',
    loreSignature: '— Archival Fragment 03/03 · Room C105 Socratic Architect Ledger',
    crestHeading: 'Architect of the Brain Seal (3/3)',
    crestSub:
      'Client-rendered cobalt-and-gold archival crest. Download as vector SVG, Canvas PNG, or print for your desk.',
    downloadSvg: 'Download SVG Crest',
    downloadPng: 'Download PNG (Canvas)',
    printBtn: 'Print Crest',
    exportingPng: 'Rendering PNG…',
    svgTitleLine1: 'ARCHITECT OF THE BRAIN SEAL',
    svgTitleLine2: 'SEAL III OF III · ENGINE OF THE BRAIN',
    svgFooter: 'UNBROKEN PRESS · ROOM C105 SANCTUM',
  },
  es: {
    kicker: 'HITO DE SUB-BÓVEDA III DESBLOQUEADO · 3 DE 3 SELLOS DE MOTOR',
    title: 'El Pergamino del Aula C105 y el Arquitecto Socrático',
    loreLead:
      '«Nunca aceptes una respuesta que no puedas comprobar con tus propios ojos, pesar con tus manos y defender con conciencia firme…»',
    loreBody1:
      'En las pizarras del Aula C105, jóvenes científicos aprendieron el credo de cinco pasos CER mucho antes de enfrentar a un algoritmo: Pregunta, Afirmación, Evidencia, Razonamiento y la Pregunta Sin Respuesta que mantiene humilde a toda mente despierta. Donde otros veían ruido, el Arquitecto Socrático vio una brújula.',
    loreBody2:
      'Cuando Corazón, Mano y Mente encajan al unísono entre Unbroken Learning, ¡Oye Clanker! y El Arco Viviente, el cristal blindado se abre. Cada tesoro del estante —y tu Certificado Rompebóvedas con QR Esteganográfico abajo— responde ahora a tu prueba.',
    loreSignature: '— Fragmento de Archivo 03/03 · Libro del Arquitecto Socrático · Aula C105',
    crestHeading: 'Arquitecto del Sello de la Mente (3/3)',
    crestSub:
      'Escudo de archivo en cobalto y oro renderizado en tu navegador. Descárgalo en vector SVG, PNG o imprímelo.',
    downloadSvg: 'Descargar Escudo SVG',
    downloadPng: 'Descargar PNG (Lienzo)',
    printBtn: 'Imprimir Escudo',
    exportingPng: 'Generando PNG…',
    svgTitleLine1: 'ARQUITECTO DEL SELLO DE LA MENTE',
    svgTitleLine2: 'SELLO III DE III · MOTOR DE LA MENTE',
    svgFooter: 'UNBROKEN PRESS · SANTUARIO AULA C105',
  },
} as const;

function buildBrainCrestSvgMarkup(
  titleLine1: string,
  titleLine2: string,
  footerLine: string,
  stampKey: string
): string {
  const safeKey = stampKey.replace(/[<>&"']/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="${titleLine1}">
  <defs>
    <radialGradient id="cobaltGlow" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#172B5E"/>
      <stop offset="52%" stop-color="#0C1429"/>
      <stop offset="100%" stop-color="#06080E"/>
    </radialGradient>
    <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="48%" stop-color="#E5B85C"/>
      <stop offset="100%" stop-color="#9A6B22"/>
    </linearGradient>
    <linearGradient id="synapseCore" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7DD3FC"/>
      <stop offset="50%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1E3A8A"/>
    </linearGradient>
  </defs>

  <rect width="420" height="420" rx="20" fill="url(#cobaltGlow)"/>
  <rect x="12" y="12" width="396" height="396" rx="14" fill="none" stroke="url(#goldArc)" stroke-width="1.6" stroke-opacity="0.78"/>
  <rect x="20" y="20" width="380" height="380" rx="10" fill="none" stroke="#60A5FA" stroke-width="0.65" stroke-opacity="0.4" stroke-dasharray="4 4"/>

  <!-- Outer Socratic Compass Rings -->
  <circle cx="210" cy="186" r="118" fill="none" stroke="url(#goldArc)" stroke-width="2.1"/>
  <circle cx="210" cy="186" r="105" fill="none" stroke="#60A5FA" stroke-width="0.95" stroke-opacity="0.55"/>
  <circle cx="210" cy="186" r="88" fill="#070B14" stroke="#E5B85C" stroke-width="1.1" stroke-opacity="0.55"/>

  <!-- Kintsugi Golden Fracture Seams -->
  <path d="M96 148 L140 162 L164 152 L192 174" fill="none" stroke="url(#goldArc)" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M324 218 L280 202 L256 216 L226 196" fill="none" stroke="url(#goldArc)" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M210 68 L210 98 M210 274 L210 304 M92 186 L122 186 M298 186 L328 186" stroke="url(#goldArc)" stroke-width="1.4" stroke-opacity="0.75"/>

  <!-- Socratic Synapse Crown & Geometric Mind Emblem -->
  <polygon points="210,118 264,154 252,226 210,248 168,226 156,154" fill="url(#synapseCore)" fill-opacity="0.45" stroke="url(#goldArc)" stroke-width="2.4" stroke-linejoin="round"/>
  <g stroke="#BAE6FD" stroke-width="1.8" stroke-linecap="round">
    <line x1="210" y1="136" x2="180" y2="168"/>
    <line x1="210" y1="136" x2="240" y2="168"/>
    <line x1="180" y1="168" x2="240" y2="168"/>
    <line x1="180" y1="168" x2="190" y2="214"/>
    <line x1="240" y1="168" x2="230" y2="214"/>
    <line x1="190" y1="214" x2="230" y2="214"/>
    <line x1="210" y1="136" x2="210" y2="226"/>
  </g>
  <g fill="#FEF08A" stroke="#1E3A8A" stroke-width="1.4">
    <circle cx="210" cy="136" r="5.5"/>
    <circle cx="180" cy="168" r="5"/>
    <circle cx="240" cy="168" r="5"/>
    <circle cx="210" cy="184" r="6.5"/>
    <circle cx="190" cy="214" r="5"/>
    <circle cx="230" cy="214" r="5"/>
    <circle cx="210" cy="226" r="4.5"/>
  </g>

  <!-- Top Roman Seal Badge -->
  <rect x="166" y="42" width="88" height="22" rx="3" fill="#091224" stroke="url(#goldArc)" stroke-width="1.2"/>
  <text x="210" y="57" text-anchor="middle" fill="#FEF08A" font-family="ui-monospace, SFMono-Regular, monospace" font-size="11" font-weight="700" letter-spacing="2">3 / 3</text>

  <!-- Engraved Archival Typography -->
  <text x="210" y="330" text-anchor="middle" fill="#FEF3C7" font-family="Georgia, serif" font-size="15.2" font-weight="700" letter-spacing="1.3">${titleLine1}</text>
  <text x="210" y="350" text-anchor="middle" fill="#7DD3FC" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" font-weight="600" letter-spacing="1.8">${titleLine2}</text>
  <line x1="76" y1="364" x2="344" y2="364" stroke="#60A5FA" stroke-opacity="0.4" stroke-width="1"/>
  <text x="210" y="381" text-anchor="middle" fill="#E4E4E7" font-family="ui-monospace, SFMono-Regular, monospace" font-size="9.5" letter-spacing="1.2">${safeKey}</text>
  <text x="210" y="397" text-anchor="middle" fill="#A1A1AA" font-family="ui-monospace, SFMono-Regular, monospace" font-size="8.2" letter-spacing="1.6">${footerLine}</text>
</svg>`;
}

export const BrainScrollReward: React.FC<BrainScrollRewardProps> = ({
  lang,
  masterBrainKey,
}) => {
  const t = SCROLL_COPY[lang];
  const [exportingPng, setExportingPng] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const stampText = masterBrainKey || 'SEAL-III-VERIFIED · ROOM C105 ARCHIVE';

  const svgMarkup = useMemo(
    () =>
      buildBrainCrestSvgMarkup(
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
    link.download = 'unbroken-press-architect-of-the-brain-seal-3-of-3.svg';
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
          link.download = 'unbroken-press-architect-of-the-brain-seal-3-of-3.png';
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
      aria-labelledby="sanctum-brain-scroll-heading"
      className="sanctum-print-scope mt-6 overflow-hidden rounded-lg border border-sky-400/60 bg-gradient-to-br from-[#0B1630]/95 via-[#0B1120]/95 to-[#0B0D14]/95 p-5 shadow-[0_18px_46px_rgba(0,0,0,0.6),0_0_32px_rgba(56,189,248,0.16)] sm:p-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Room C105 & Socratic Architect Inscription */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-300 uppercase">
              {t.kicker}
            </p>
          </div>

          <h3
            id="sanctum-brain-scroll-heading"
            className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
          >
            {t.title}
          </h3>

          <blockquote className="mt-4 border-y border-sky-400/35 py-3.5 font-display text-lg italic leading-relaxed text-amber-200 sm:text-xl">
            {t.loreLead}
          </blockquote>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-200">
            <p>{t.loreBody1}</p>
            <p>{t.loreBody2}</p>
          </div>

          <p className="mt-4 font-mono text-[11px] tracking-wide text-sky-300/85">
            {t.loreSignature}
          </p>
        </div>

        {/* Right: Downloadable/Printable Client-Side SVG Architect of the Brain Seal (3/3) Crest */}
        <div className="flex flex-col items-center rounded-md border border-sky-400/35 bg-[#060912]/92 p-4 lg:col-span-5">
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
              className="inline-flex items-center gap-1.5 rounded border border-sky-400/45 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-100 transition-colors hover:bg-sky-500/25 cursor-pointer disabled:opacity-50"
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

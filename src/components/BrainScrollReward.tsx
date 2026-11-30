/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Brain, Download, Image as ImageIcon, Printer } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';
import {
  buildArchivalSealCrestSvg,
  getCachedSanctumArtAssets,
  loadSanctumArtAssets,
} from '../utils/sanctumArtAssets';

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
      'Museum-grade cobalt-and-gold collector plate. Download as standalone SVG, high-resolution 1200×1440 PNG, or print for your desk.',
    downloadSvg: 'Download SVG Crest',
    downloadPng: 'Download HD PNG',
    printBtn: 'Print Crest',
    exportingPng: 'Rendering PNG…',
    svgSealNumber: 'SEAL III OF III',
    svgTitleLine1: 'ARCHITECT OF THE BRAIN SEAL',
    svgTitleLine2: 'ENGINE III · COBALT SYNAPSE & REASON',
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
      'Placa de colección en cobalto y oro en alta resolución. Descárgalo en vector SVG, PNG de 1200×1440 o imprímelo.',
    downloadSvg: 'Descargar Escudo SVG',
    downloadPng: 'Descargar PNG HD',
    printBtn: 'Imprimir Escudo',
    exportingPng: 'Generando PNG…',
    svgSealNumber: 'SELLO III DE III',
    svgTitleLine1: 'ARQUITECTO DEL SELLO DE LA MENTE',
    svgTitleLine2: 'MOTOR III · SINAPSIS COBALTO Y RAZÓN',
    svgFooter: 'UNBROKEN PRESS · SANTUARIO AULA C105',
  },
} as const;

export const BrainScrollReward: React.FC<BrainScrollRewardProps> = ({
  lang,
  masterBrainKey,
}) => {
  const t = SCROLL_COPY[lang];
  const [exportingPng, setExportingPng] = useState(false);
  const [brainDataUrl, setBrainDataUrl] = useState<string | null>(
    () => getCachedSanctumArtAssets().brainDataUrl
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    loadSanctumArtAssets().then((bundle) => {
      if (active && bundle.brainDataUrl) {
        setBrainDataUrl(bundle.brainDataUrl);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const stampText = masterBrainKey || 'SEAL-III-VERIFIED · ROOM C105 ARCHIVE';

  const svgMarkup = useMemo(
    () =>
      buildArchivalSealCrestSvg({
        theme: 'brain',
        sealNumberLabel: t.svgSealNumber,
        titleLine1: t.svgTitleLine1,
        titleLine2: t.svgTitleLine2,
        footerLine: t.svgFooter,
        stampKey: stampText,
        artworkDataUrl: brainDataUrl,
      }),
    [brainDataUrl, stampText, t.svgFooter, t.svgSealNumber, t.svgTitleLine1, t.svgTitleLine2]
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
        const w = 1200;
        const h = 1440;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, w, h);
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

        {/* Right: Museum-Grade Collector Plate — Architect of the Brain Seal (3/3) */}
        <div className="flex flex-col items-center rounded-md border border-sky-400/35 bg-[#060912]/92 p-4 lg:col-span-5">
          <div className="sanctum-print-crest w-full max-w-[290px] overflow-hidden rounded-lg shadow-[0_14px_34px_rgba(0,0,0,0.82)]">
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`}
              alt={t.crestHeading}
              className="block h-auto w-full"
            />
          </div>

          <h4 className="mt-3.5 text-center font-display text-base font-semibold text-amber-100">
            {t.crestHeading}
          </h4>
          <p className="mt-1 max-w-xs text-center text-xs text-zinc-400">{t.crestSub}</p>

          <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-1.5 rounded border border-amber-300/75 bg-amber-400 px-3 py-1.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300 cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadSvg}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exportingPng}
              className="inline-flex items-center gap-1.5 rounded border border-sky-400/45 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-100 transition-colors hover:bg-sky-500/25 cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{exportingPng ? t.exportingPng : t.downloadPng}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintCrest}
              className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer whitespace-nowrap"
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

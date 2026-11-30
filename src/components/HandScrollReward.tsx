/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Hammer, Image as ImageIcon, Printer } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';
import {
  buildArchivalSealCrestSvg,
  getCachedSanctumArtAssets,
  loadSanctumArtAssets,
} from '../utils/sanctumArtAssets';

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
      'Museum-grade forged-amber collector plate. Download as standalone SVG, high-resolution 1200×1440 PNG, or print for your shelf.',
    downloadSvg: 'Download SVG Crest',
    downloadPng: 'Download HD PNG',
    printBtn: 'Print Crest',
    exportingPng: 'Rendering PNG…',
    svgSealNumber: 'SEAL II OF III',
    svgTitleLine1: 'MASTER OF THE HAND SEAL',
    svgTitleLine2: "ENGINE II · THUNDER'S ANVIL & CRAFT",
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
      'Placa de colección en ámbar forjado en alta resolución. Descárgalo en vector SVG, PNG de 1200×1440 o imprímelo.',
    downloadSvg: 'Descargar Escudo SVG',
    downloadPng: 'Descargar PNG HD',
    printBtn: 'Imprimir Escudo',
    exportingPng: 'Generando PNG…',
    svgSealNumber: 'SELLO II DE III',
    svgTitleLine1: 'MAESTRO DEL SELLO DE LA MANO',
    svgTitleLine2: 'MOTOR II · YUNQUE DEL TRUENO Y OFICIO',
    svgFooter: 'UNBROKEN PRESS · SANTUARIO DE LOS TRES MOTORES',
  },
} as const;

export const HandScrollReward: React.FC<HandScrollRewardProps> = ({
  lang,
  masterHandKey,
}) => {
  const t = SCROLL_COPY[lang];
  const [exportingPng, setExportingPng] = useState(false);
  const [handDataUrl, setHandDataUrl] = useState<string | null>(
    () => getCachedSanctumArtAssets().handDataUrl
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    loadSanctumArtAssets().then((bundle) => {
      if (active && bundle.handDataUrl) {
        setHandDataUrl(bundle.handDataUrl);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const stampText = masterHandKey || 'SEAL-II-VERIFIED · THUNDER ANVIL ARCHIVE';

  const svgMarkup = useMemo(
    () =>
      buildArchivalSealCrestSvg({
        theme: 'hand',
        sealNumberLabel: t.svgSealNumber,
        titleLine1: t.svgTitleLine1,
        titleLine2: t.svgTitleLine2,
        footerLine: t.svgFooter,
        stampKey: stampText,
        artworkDataUrl: handDataUrl,
      }),
    [handDataUrl, stampText, t.svgFooter, t.svgSealNumber, t.svgTitleLine1, t.svgTitleLine2]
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

        {/* Right: Museum-Grade Collector Plate — Master of the Hand Seal (2/3) */}
        <div className="flex flex-col items-center rounded-md border border-amber-500/35 bg-[#090806]/92 p-4 lg:col-span-5">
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
              className="inline-flex items-center gap-1.5 rounded border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/25 cursor-pointer disabled:opacity-50 whitespace-nowrap"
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

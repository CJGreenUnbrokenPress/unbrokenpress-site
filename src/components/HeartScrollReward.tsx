/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Image as ImageIcon, Printer, ScrollText } from 'lucide-react';
import { SanctumLang } from '../data/sanctumData';
import {
  buildArchivalSealCrestSvg,
  getCachedSanctumArtAssets,
  loadSanctumArtAssets,
} from '../utils/sanctumArtAssets';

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
      'Museum-grade illuminated collector plate. Download as standalone SVG, high-resolution 1200×1440 PNG, or print for your shelf.',
    downloadSvg: 'Download SVG Crest',
    downloadPng: 'Download HD PNG',
    printBtn: 'Print Crest',
    exportingPng: 'Rendering PNG…',
    svgSealNumber: 'SEAL I OF III',
    svgTitleLine1: 'KEEPER OF THE HEART SEAL',
    svgTitleLine2: 'ENGINE I · CRIMSON HEARTH & KINTSUGI',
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
      'Placa de colección iluminada en alta resolución. Descárgalo en vector SVG, PNG de 1200×1440 o imprímelo.',
    downloadSvg: 'Descargar Escudo SVG',
    downloadPng: 'Descargar PNG HD',
    printBtn: 'Imprimir Escudo',
    exportingPng: 'Generando PNG…',
    svgSealNumber: 'SELLO I DE III',
    svgTitleLine1: 'GUARDIÁN DEL SELLO DEL CORAZÓN',
    svgTitleLine2: 'MOTOR I · HOGAR CARMESÍ Y KINTSUGI',
    svgFooter: 'UNBROKEN PRESS · SANTUARIO DE LOS TRES MOTORES',
  },
} as const;

export const HeartScrollReward: React.FC<HeartScrollRewardProps> = ({
  lang,
  masterHeartKey,
}) => {
  const t = SCROLL_COPY[lang];
  const [exportingPng, setExportingPng] = useState(false);
  const [heartDataUrl, setHeartDataUrl] = useState<string | null>(
    () => getCachedSanctumArtAssets().heartDataUrl
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    loadSanctumArtAssets().then((bundle) => {
      if (active && bundle.heartDataUrl) {
        setHeartDataUrl(bundle.heartDataUrl);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const stampText = masterHeartKey || 'SEAL-I-VERIFIED · KINTSUGI ARCHIVE';

  const svgMarkup = useMemo(
    () =>
      buildArchivalSealCrestSvg({
        theme: 'heart',
        sealNumberLabel: t.svgSealNumber,
        titleLine1: t.svgTitleLine1,
        titleLine2: t.svgTitleLine2,
        footerLine: t.svgFooter,
        stampKey: stampText,
        artworkDataUrl: heartDataUrl,
      }),
    [heartDataUrl, stampText, t.svgFooter, t.svgSealNumber, t.svgTitleLine1, t.svgTitleLine2]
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

        {/* Right: Museum-Grade Collector Plate — Keeper of the Heart Seal (1/3) */}
        <div className="flex flex-col items-center rounded-md border border-amber-500/30 bg-[#08070B]/92 p-4 lg:col-span-5">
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

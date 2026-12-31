import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ComicPagePlate, ComicTitle } from '../data/catalogData';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface SavedComicProgress {
  pages: Record<string, number>;
  zoomed?: boolean;
}

interface ComicReaderModalProps {
  comic: ComicTitle | null;
  onClose: () => void;
}

const IllustratedPlateSVG: React.FC<{
  plate: ComicPagePlate;
  totalPages: number;
  isCompanion: boolean;
}> = ({ plate, totalPages, isCompanion }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [plate.pageImageUrl]);

  if (plate.pageImageUrl && !imgFailed) {
    return (
      <div className="overflow-hidden rounded-md border border-white/15 bg-[#12151E] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0E1015] px-4 py-2.5 text-xs">
          <span className="font-mono font-semibold text-amber-300">
            {plate.sceneLabel}
          </span>
          <span className="font-mono tabular-nums text-zinc-400">
            PAGE {String(plate.pageNumber).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center justify-center bg-[#090B10] p-3 sm:p-5">
          <img
            src={resolveAssetUrl(plate.pageImageUrl)}
            alt={plate.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="max-h-[72vh] w-auto rounded-[2px] bg-white object-contain shadow-lg"
          />
        </div>

        <div className="border-t border-white/10 bg-[#0E1015] px-4 py-3 text-left">
          <p className="font-display text-sm font-semibold text-white">
            {plate.title}
          </p>
          {plate.caption && (
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
              {plate.caption}
            </p>
          )}
        </div>
      </div>
    );
  }

  const strokeInk = isCompanion ? '#0F172A' : '#F4F4F5';
  const accentColor =
    plate.artMotif === 'clanker-lab'
      ? '#0284C7'
      : plate.artMotif === 'grok-chop'
        ? '#EA580C'
        : '#D97706';

  return (
    <div
      className={`relative w-full overflow-hidden border-2 p-4 sm:p-6 ${
        isCompanion
          ? 'border-slate-900 bg-[#FAF9F5] text-slate-900 bg-halftone-ink'
          : 'border-zinc-700 bg-[#101217] text-zinc-100 bg-halftone-dark'
      }`}
    >
      {/* Top Plate Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2.5 text-xs font-mono ${
          isCompanion ? 'border-slate-900 text-slate-700' : 'border-zinc-700 text-amber-300'
        }`}
      >
        <span>{plate.sceneLabel}</span>
        <span className="tabular-nums">
          SAMPLE 0{plate.pageNumber} / 0{totalPages}
        </span>
      </div>

      {/* Scene Heading & Canon Chapter Anchor */}
      <div className="mt-4">
        <h3
          className={`font-display text-lg font-bold sm:text-xl ${
            isCompanion ? 'text-slate-950' : 'text-white'
          }`}
        >
          {plate.title}
        </h3>
        {plate.whereItHappens && (
          <p
            className={`mt-1 text-xs font-medium ${
              isCompanion ? 'text-amber-900' : 'text-amber-300'
            }`}
          >
            Where It Happens: {plate.whereItHappens}
          </p>
        )}
      </div>

      {/* Multi-Panel Sequential Grid */}
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-12">
        {/* Panel 1: Wide Establishing Scene */}
        <div
          className={`relative sm:col-span-12 border-2 p-4 ${
            isCompanion ? 'border-slate-900 bg-white' : 'border-zinc-600 bg-[#161922]'
          }`}
        >
          <svg
            viewBox="0 0 640 200"
            fill="none"
            className="w-full h-36 sm:h-44"
            aria-label={`Illustrated sequential panel for ${plate.title}`}
          >
            {plate.artMotif === 'clanker-lab' ? (
              <>
                <rect x="24" y="162" width="592" height="12" stroke={strokeInk} strokeWidth="2.5" />
                <rect x="70" y="128" width="44" height="34" stroke={strokeInk} strokeWidth="2.5" />
                <rect x="130" y="100" width="44" height="62" stroke={strokeInk} strokeWidth="2.5" />
                <rect x="190" y="64" width="44" height="98" stroke={strokeInk} strokeWidth="2.5" />
                <rect x="250" y="24" width="44" height="138" stroke={accentColor} strokeWidth="3" />
                <rect x="355" y="42" width="220" height="120" stroke={strokeInk} strokeWidth="2.5" />
                <path d="M355 92Q410 80 465 92T575 92" stroke={accentColor} strokeWidth="2.5" />
                <circle cx="465" cy="78" r="18" stroke={strokeInk} strokeWidth="2.5" />
                <path d="M482 74L498 70L486 84" stroke={accentColor} strokeWidth="2.5" />
                <path d="M465 138V104M459 112L465 104L471 112" stroke={accentColor} strokeWidth="2.2" />
                <path d="M465 40V58M459 50L465 58L471 50" stroke={strokeInk} strokeWidth="2.2" />
              </>
            ) : plate.artMotif === 'anvil-oath' ? (
              <>
                <path d="M90 156H550" stroke={strokeInk} strokeWidth="2.5" />
                <path d="M190 156L220 112H420L460 156H190Z" stroke={strokeInk} strokeWidth="3" />
                <path d="M150 86H470L515 102L450 112H200L150 86Z" stroke={strokeInk} strokeWidth="3" />
                <rect x="290" y="24" width="76" height="36" stroke={accentColor} strokeWidth="3" />
                <line x1="366" y1="42" x2="540" y2="28" stroke={strokeInk} strokeWidth="4" />
                <path d="M270 74L245 50M330 74V46M390 74L418 52" stroke={accentColor} strokeWidth="2.5" />
              </>
            ) : plate.artMotif === 'grok-chop' ? (
              <>
                <path d="M40 175V80C40 34 140 16 320 16C500 16 600 34 600 80V175" stroke={strokeInk} strokeWidth="2.5" />
                <polygon points="310,64 560,18 560,170 310,112" fill={accentColor} fillOpacity="0.14" />
                <circle cx="230" cy="68" r="22" stroke={strokeInk} strokeWidth="3" />
                <path d="M185 170L198 98H262L275 170" stroke={strokeInk} strokeWidth="3" />
                <rect x="292" y="76" width="26" height="34" stroke={accentColor} strokeWidth="2.8" />
                <path d="M350 170V128L382 114H432L448 134V170" stroke={strokeInk} strokeWidth="3" />
                <path d="M432 114L448 96L458 118" stroke={accentColor} strokeWidth="2.5" />
              </>
            ) : (
              <>
                <path d="M70 180V108C70 46 182 18 320 18C458 18 570 46 570 108V180" stroke={strokeInk} strokeWidth="3.2" />
                <path d="M124 180V114C124 68 212 46 320 46C428 46 516 68 516 114V180" stroke={strokeInk} strokeOpacity="0.55" strokeWidth="2" />
                <path d="M294 18L320 58L346 18H294Z" stroke={accentColor} strokeWidth="3" fill={accentColor} fillOpacity="0.22" />
                <path d="M320 58L308 88L332 108L318 144" stroke={accentColor} strokeWidth="2.8" />
                <path d="M248 156C248 142 262 134 282 134H302" stroke={accentColor} strokeWidth="3.2" />
                <path d="M392 156C392 142 378 134 358 134H338" stroke={accentColor} strokeWidth="3.2" />
              </>
            )}
          </svg>

          {!isCompanion && (
            <div className="mt-3 border border-amber-400/50 bg-amber-500/10 px-3.5 py-2 text-xs font-medium leading-relaxed text-amber-100">
              {plate.caption}
            </div>
          )}
        </div>

        {/* Lower Panels: Verbatim Story Guide or Dialogue Callouts */}
        {plate.dialogue.map((entry, idx) => (
          <div
            key={idx}
            className={`${
              plate.dialogue.length === 1 ? 'sm:col-span-12' : 'sm:col-span-6'
            } border-2 p-4 ${
              isCompanion ? 'border-slate-900 bg-white' : 'border-zinc-600 bg-[#14171F]'
            }`}
          >
            <p
              className={`font-mono text-[11px] font-bold tracking-wide ${
                isCompanion ? 'text-amber-800' : 'text-amber-400'
              }`}
            >
              {entry.speaker}
            </p>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                isCompanion ? 'text-slate-900' : 'text-zinc-100'
              }`}
            >
              {isCompanion ? entry.line : `"${entry.line}"`}
            </p>
          </div>
        ))}
      </div>

      {/* 16-Color Palette Needed for Coloring Companions */}
      {plate.paletteGuide && plate.paletteGuide.length > 0 && (
        <div
          className={`mt-4 border-t-2 pt-3.5 ${
            isCompanion ? 'border-slate-900' : 'border-zinc-700'
          }`}
        >
          <p className="font-mono text-[11px] font-bold">
            16-COLOR PALETTE NEEDED (CLASSIC CRAYON &amp; COLORED-PENCIL GUIDE)
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {plate.paletteGuide.map((hex, i) => (
              <div
                key={`${hex}-${i}`}
                className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[11px] font-semibold ${
                  isCompanion
                    ? 'border-slate-800 bg-white text-slate-900'
                    : 'border-white/15 bg-white/5 text-zinc-200'
                }`}
              >
                <span
                  className="inline-block h-3.5 w-3.5 border border-black/30"
                  style={{ backgroundColor: hex }}
                  aria-hidden="true"
                />
                <span>{plate.paletteColorNames?.[i] || hex}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const ComicReaderModal: React.FC<ComicReaderModalProps> = ({ comic, onClose }) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!comic) return;
    const saved = getJsonCookie<SavedComicProgress>(COOKIE_NAMES.comicProgress, {
      pages: {},
      zoomed: false,
    });
    const savedPage = saved.pages?.[comic.id];
    const safePage =
      typeof savedPage === 'number' &&
      savedPage >= 0 &&
      savedPage < comic.previewPages.length
        ? savedPage
        : 0;
    setPageIndex(safePage);
    setZoomed(Boolean(saved.zoomed));
  }, [comic]);

  const updatePage = (nextIdx: number) => {
    if (!comic) return;
    const clamped = Math.max(0, Math.min(comic.previewPages.length - 1, nextIdx));
    setPageIndex(clamped);
    const saved = getJsonCookie<SavedComicProgress>(COOKIE_NAMES.comicProgress, {
      pages: {},
      zoomed,
    });
    setJsonCookie(
      COOKIE_NAMES.comicProgress,
      {
        pages: { ...(saved.pages || {}), [comic.id]: clamped },
        zoomed,
      },
      90
    );
  };

  const toggleZoom = () => {
    setZoomed((prev) => {
      const nextZoom = !prev;
      const saved = getJsonCookie<SavedComicProgress>(COOKIE_NAMES.comicProgress, {
        pages: {},
      });
      setJsonCookie(
        COOKIE_NAMES.comicProgress,
        {
          pages: {
            ...(saved.pages || {}),
            ...(comic ? { [comic.id]: pageIndex } : {}),
          },
          zoomed: nextZoom,
        },
        90
      );
      return nextZoom;
    });
  };

  useEffect(() => {
    if (!comic) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [comic]);

  useEffect(() => {
    if (!comic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        updatePage(pageIndex + 1);
      }
      if (e.key === 'ArrowLeft') {
        updatePage(pageIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [comic, onClose, pageIndex, zoomed]);

  if (!comic) return null;

  const currentPlate = comic.previewPages[pageIndex] || comic.previewPages[0];
  const isCompanion = comic.category === 'companion';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/90 text-zinc-100 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Look Inside Preview Reader for ${comic.title}`}
    >
      {/* Top Reader Toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0E1015] px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400">
            <span>{comic.issueLabel}</span>
            {comic.isbn && (
              <>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="font-mono tabular-nums text-zinc-300">ISBN {comic.isbn}</span>
              </>
            )}
            {comic.price && (
              <>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="font-mono tabular-nums text-zinc-300">${comic.price.toFixed(2)} USD</span>
              </>
            )}
          </div>
          <h2 className="truncate font-display text-base font-semibold text-white sm:text-lg">
            {comic.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {comic.samplePdfUrl && (
            <a
              href={comic.samplePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-amber-500 px-3 text-xs font-bold text-zinc-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download PDF</span>
            </a>
          )}
          <button
            type="button"
            onClick={toggleZoom}
            aria-label={zoomed ? 'Fit page to screen' : 'Zoom in page'}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 px-3 text-xs font-medium text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            <span className="hidden sm:inline">{zoomed ? 'Fit' : 'Zoom'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview reader"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Plate Viewport */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className={`mx-auto space-y-5 transition-all duration-200 ${zoomed ? 'max-w-5xl' : 'max-w-3xl'}`}>
          {/* Verbatim Creeds Callout Card for Coloring & Story Companions (hidden when showing full-page image plates beyond page 1) */}
          {comic.creeds && comic.creeds.length > 0 && !currentPlate.pageImageUrl && (
            <div className="rounded-md border border-amber-400/35 bg-[#151822] p-5 text-center">
              <p className="font-mono text-xs font-bold tracking-wider text-amber-300">
                {comic.creedsTitle || 'OFFICIAL EDITION CREEDS'}
              </p>
              <ul className="mt-3 space-y-1.5 font-display text-sm font-semibold text-white sm:text-base">
                {comic.creeds.map((creed) => (
                  <li key={creed}>{creed}</li>
                ))}
              </ul>
            </div>
          )}

          <IllustratedPlateSVG
            plate={currentPlate}
            totalPages={comic.previewPages.length}
            isCompanion={isCompanion}
          />
        </div>
      </div>

      {/* Bottom Pagination & Thumbnail Controls */}
      <div className="border-t border-white/10 bg-[#0E1015] px-4 py-3.5 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => updatePage(pageIndex - 1)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-100 disabled:opacity-35 hover:bg-white/10 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {comic.previewPages.map((p, idx) => (
              <button
                key={p.pageNumber}
                type="button"
                onClick={() => updatePage(idx)}
                className={`h-8 min-w-[32px] rounded-md px-2 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                  idx === pageIndex
                    ? 'bg-amber-500 font-semibold text-zinc-950'
                    : 'border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {p.pageNumber}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={pageIndex === comic.previewPages.length - 1}
            onClick={() => updatePage(pageIndex + 1)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-100 disabled:opacity-35 hover:bg-white/10 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

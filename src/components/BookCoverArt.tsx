/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useState } from 'react';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

export type CoverVariant =
  | 'forge'
  | 'iron'
  | 'ember'
  | 'frost'
  | 'omnibus'
  | 'spanish'
  | 'hindi'
  | 'velvet'
  | 'maritime'
  | 'strain'
  | 'clanker-yellow'
  | 'clanker-cyan'
  | 'clanker-amber'
  | 'comic-ember'
  | 'comic-crimson'
  | 'companion-gold'
  | 'companion-cyan'
  | 'workbook-student'
  | 'workbook-teacher';

interface BookCoverArtProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  author?: string;
  imageUrl?: string;
  webpUrl?: string;
  altText?: string;
  isFinishedCover?: boolean;
  useCoverTopFit?: boolean;
  variant: CoverVariant;
  aspectClass?: string;
  compact?: boolean;
  priority?: boolean;
}

const VARIANT_STYLES: Record<
  CoverVariant,
  { bg: string; border: string; accent: string; text: string; muted: string; svgStroke: string }
> = {
  forge: {
    bg: 'from-[#1B1714] via-[#131418] to-[#0C0D10]',
    border: 'border-amber-500/25',
    accent: 'text-amber-400',
    text: 'text-zinc-50',
    muted: 'text-zinc-400',
    svgStroke: '#E5A13B',
  },
  iron: {
    bg: 'from-[#1A1D24] via-[#12141A] to-[#0B0C10]',
    border: 'border-zinc-500/30',
    accent: 'text-amber-300',
    text: 'text-zinc-50',
    muted: 'text-zinc-400',
    svgStroke: '#D4D4D8',
  },
  ember: {
    bg: 'from-[#221512] via-[#161214] to-[#0D0D10]',
    border: 'border-orange-500/30',
    accent: 'text-orange-400',
    text: 'text-zinc-50',
    muted: 'text-zinc-400',
    svgStroke: '#FB923C',
  },
  frost: {
    bg: 'from-[#121B26] via-[#10141C] to-[#0B0D12]',
    border: 'border-sky-400/25',
    accent: 'text-amber-400',
    text: 'text-zinc-50',
    muted: 'text-slate-300',
    svgStroke: '#38BDF8',
  },
  omnibus: {
    bg: 'from-[#241B10] via-[#171310] to-[#0B0B0D]',
    border: 'border-amber-400/40',
    accent: 'text-amber-300',
    text: 'text-amber-50',
    muted: 'text-amber-200/70',
    svgStroke: '#F59E0B',
  },
  spanish: {
    bg: 'from-[#261614] via-[#181214] to-[#0E0D10]',
    border: 'border-amber-500/30',
    accent: 'text-amber-400',
    text: 'text-zinc-50',
    muted: 'text-zinc-300',
    svgStroke: '#F59E0B',
  },
  hindi: {
    bg: 'from-[#231912] via-[#181316] to-[#0D0D10]',
    border: 'border-orange-400/30',
    accent: 'text-orange-300',
    text: 'text-zinc-50',
    muted: 'text-zinc-300',
    svgStroke: '#FDBA74',
  },
  velvet: {
    bg: 'from-[#221421] via-[#15121B] to-[#0C0C10]',
    border: 'border-amber-400/30',
    accent: 'text-amber-300',
    text: 'text-zinc-50',
    muted: 'text-zinc-400',
    svgStroke: '#EAB308',
  },
  maritime: {
    bg: 'from-[#0E1E2E] via-[#0A1522] to-[#071019]',
    border: 'border-[#2B435B]',
    accent: 'text-[#E59A38]',
    text: 'text-[#F1F6FA]',
    muted: 'text-[#9DB7CE]',
    svgStroke: '#7FB0D6',
  },
  strain: {
    bg: 'from-[#161B1F] via-[#121518] to-[#0B0D0F]',
    border: 'border-emerald-400/25',
    accent: 'text-emerald-400',
    text: 'text-zinc-50',
    muted: 'text-zinc-400',
    svgStroke: '#34D399',
  },
  'clanker-yellow': {
    bg: 'from-[#1D1E22] via-[#16171B] to-[#111215]',
    border: 'border-yellow-400/35',
    accent: 'text-yellow-300',
    text: 'text-white',
    muted: 'text-zinc-400',
    svgStroke: '#FACC15',
  },
  'clanker-cyan': {
    bg: 'from-[#132029] via-[#121820] to-[#0E1117]',
    border: 'border-sky-400/35',
    accent: 'text-sky-300',
    text: 'text-white',
    muted: 'text-slate-300',
    svgStroke: '#38BDF8',
  },
  'clanker-amber': {
    bg: 'from-[#211B13] via-[#171514] to-[#101012]',
    border: 'border-amber-400/35',
    accent: 'text-amber-300',
    text: 'text-white',
    muted: 'text-zinc-300',
    svgStroke: '#F59E0B',
  },
  'comic-ember': {
    bg: 'from-[#1F1512] via-[#131317] to-[#0B0B0E]',
    border: 'border-amber-400/40',
    accent: 'text-amber-400',
    text: 'text-white',
    muted: 'text-zinc-300',
    svgStroke: '#F59E0B',
  },
  'comic-crimson': {
    bg: 'from-[#261215] via-[#171114] to-[#0C0B0E]',
    border: 'border-rose-400/35',
    accent: 'text-rose-400',
    text: 'text-white',
    muted: 'text-zinc-300',
    svgStroke: '#FB7185',
  },
  'companion-gold': {
    bg: 'from-[#1E1A13] via-[#141417] to-[#0E0E11]',
    border: 'border-amber-300/35',
    accent: 'text-amber-300',
    text: 'text-zinc-50',
    muted: 'text-zinc-400',
    svgStroke: '#FCD34D',
  },
  'companion-cyan': {
    bg: 'from-[#121E24] via-[#12161C] to-[#0D1014]',
    border: 'border-cyan-400/35',
    accent: 'text-cyan-300',
    text: 'text-zinc-50',
    muted: 'text-slate-300',
    svgStroke: '#22D3EE',
  },
  'workbook-student': {
    bg: 'from-[#0F1E3A] via-[#15294D] to-[#0D1B33]',
    border: 'border-sky-300/30',
    accent: 'text-emerald-300',
    text: 'text-white',
    muted: 'text-slate-200',
    svgStroke: '#34D399',
  },
  'workbook-teacher': {
    bg: 'from-[#064E3B] via-[#065F46] to-[#04392B]',
    border: 'border-emerald-300/30',
    accent: 'text-amber-200',
    text: 'text-white',
    muted: 'text-emerald-100',
    svgStroke: '#FDE68A',
  },
};

export const BookCoverArt: React.FC<BookCoverArtProps> = ({
  title,
  subtitle,
  kicker,
  author = 'C.J. Green',
  imageUrl,
  webpUrl,
  altText,
  isFinishedCover,
  useCoverTopFit = false,
  variant,
  aspectClass = 'aspect-[3/4]',
  compact = false,
  priority = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const style = VARIANT_STYLES[variant];
  const resolvedImageUrl = resolveAssetUrl(imageUrl);
  const resolvedWebpUrl = resolveAssetUrl(webpUrl);
  const showImage = Boolean(resolvedImageUrl) && !imgFailed;
  const hideOverlayText =
    isFinishedCover ||
    (typeof resolvedImageUrl === 'string' && /^https?:\/\//i.test(resolvedImageUrl));

  React.useEffect(() => {
    setImgFailed(false);
  }, [resolvedImageUrl]);

  if (showImage) {
    const imgClassName = `relative z-10 h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
      useCoverTopFit
        ? 'object-cover object-top'
        : hideOverlayText
          ? 'object-contain'
          : 'object-cover'
    }`;
    const imgLoading = priority ? 'eager' : 'lazy';
    const imgDecoding = priority ? 'sync' : 'async';
    const imgFetchPriority = priority ? 'high' : 'auto';

    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border ${style.border} bg-gradient-to-br ${style.bg} select-none`}
      >
        {resolvedWebpUrl ? (
          <picture className="block h-full w-full">
            <source srcSet={resolvedWebpUrl} type="image/webp" />
            <img
              src={resolvedImageUrl}
              alt={altText || title}
              loading={imgLoading}
              decoding={imgDecoding}
              fetchPriority={imgFetchPriority}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={imgClassName}
            />
          </picture>
        ) : (
          <img
            src={resolvedImageUrl}
            alt={altText || title}
            loading={imgLoading}
            decoding={imgDecoding}
            fetchPriority={imgFetchPriority}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={imgClassName}
          />
        )}
        {/* Subtle book spine groove */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 via-white/10 to-transparent"
          aria-hidden="true"
        />
        {!hideOverlayText && (
          <>
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"
              aria-hidden="true"
            />
            <div className={`absolute inset-x-0 bottom-0 ${compact ? 'p-3' : 'p-4'} flex flex-col gap-1`}>
              {kicker && (
                <span className="text-[11px] font-medium tracking-wide text-amber-300">
                  {kicker}
                </span>
              )}
              <h4
                className={`font-display font-semibold leading-tight text-white ${
                  compact ? 'text-base' : 'text-lg'
                }`}
              >
                {title}
              </h4>
              {!compact && (
                <span className="text-xs text-zinc-300">{author}</span>
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  const isClanker = variant.startsWith('clanker');
  const isWorkbook = variant.startsWith('workbook');
  const isComic = variant.startsWith('comic') || variant.startsWith('companion');

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border ${style.border} bg-gradient-to-br ${style.bg} flex flex-col justify-between ${
        compact ? 'p-4' : 'p-5'
      } select-none`}
    >
      {/* Spine edge */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/45 via-white/10 to-transparent"
        aria-hidden="true"
      />

      {/* Bespoke geometric SVG artwork per imprint */}
      <svg
        viewBox="0 0 240 320"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        aria-hidden="true"
      >
        {isClanker ? (
          <>
            <path d="M24 60H216M24 120H216M24 180H216M24 240H216" stroke={style.svgStroke} strokeOpacity="0.2" strokeWidth="1" />
            <circle cx="176" cy="112" r="46" stroke={style.svgStroke} strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="176" cy="112" r="22" stroke={style.svgStroke} strokeWidth="1.5" />
            <path d="M40 220L96 150L148 184L204 92" stroke={style.svgStroke} strokeWidth="2" />
            <circle cx="96" cy="150" r="4" fill={style.svgStroke} />
            <circle cx="148" cy="184" r="4" fill={style.svgStroke} />
            <circle cx="204" cy="92" r="4" fill={style.svgStroke} />
          </>
        ) : isWorkbook ? (
          <>
            <rect x="18" y="18" width="204" height="284" stroke={style.svgStroke} strokeOpacity="0.28" strokeWidth="1.2" />
            <path d="M18 160H222" stroke={style.svgStroke} strokeWidth="1.2" strokeDasharray="6 4" />
            <path d="M180 70L202 108H158L180 70Z" stroke={style.svgStroke} strokeWidth="1.5" />
            <circle cx="64" cy="224" r="28" stroke={style.svgStroke} strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M48 224H80M64 208V240" stroke={style.svgStroke} strokeOpacity="0.45" strokeWidth="1.2" />
          </>
        ) : isComic ? (
          <>
            <rect x="16" y="18" width="98" height="118" stroke={style.svgStroke} strokeWidth="1.8" />
            <rect x="126" y="18" width="98" height="72" stroke={style.svgStroke} strokeWidth="1.8" />
            <rect x="126" y="102" width="98" height="96" stroke={style.svgStroke} strokeWidth="1.8" />
            <rect x="16" y="148" width="98" height="150" stroke={style.svgStroke} strokeWidth="1.8" />
            <path d="M16 136L114 18M126 198L224 102" stroke={style.svgStroke} strokeOpacity="0.25" strokeWidth="1" />
          </>
        ) : (
          <>
            {/* Architectural Living Arch & Load Lines */}
            <path
              d="M36 286V148C36 86 74 44 120 44C166 44 204 86 204 148V286"
              stroke={style.svgStroke}
              strokeWidth="2.2"
            />
            <path
              d="M64 286V152C64 106 89 72 120 72C151 72 176 106 176 152V286"
              stroke={style.svgStroke}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <path d="M108 44L120 74L132 44H108Z" fill={style.svgStroke} fillOpacity="0.55" />
            <line x1="24" y1="286" x2="216" y2="286" stroke={style.svgStroke} strokeOpacity="0.4" strokeWidth="1.2" />
          </>
        )}
      </svg>

      {/* Top kicker */}
      <div className="relative z-10 flex items-center justify-between gap-2 pl-2">
        <span className={`text-[11px] font-medium tracking-wide ${style.accent}`}>
          {kicker || 'Unbroken Press'}
        </span>
        <span className="font-mono text-[10px] text-white/45">UP</span>
      </div>

      {/* Center Editorial Typography */}
      <div className="relative z-10 my-auto pl-2">
        <h4
          className={`font-display font-semibold leading-[1.15] ${style.text} ${
            compact ? 'text-lg' : 'text-xl sm:text-2xl'
          }`}
        >
          {title}
        </h4>
        {subtitle && !compact && (
          <p className={`mt-2 line-clamp-3 text-xs leading-relaxed ${style.muted}`}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom Author & Imprint Rule */}
      <div className="relative z-10 border-t border-white/10 pt-2.5 pl-2 flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${style.text}`}>{author}</span>
        <span className={`text-[11px] ${style.muted}`}>Unbroken Press</span>
      </div>
    </div>
  );
};

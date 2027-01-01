/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useState } from 'react';
import { ArrowUpRight, Check, Cookie, Copy, Headphones } from 'lucide-react';
import { STUDIO_INFO, ViewId } from '../data/catalogData';
import { ColorMode } from '../utils/cookies';
import { BrandMark } from './BrandMark';
import { SanctumTripleKeyArchCrest } from './ForgeIcons';
import { useAudioPreview } from '../context/AudioPreviewContext';
import { useLanguageFilter } from '../context/LanguageFilterContext';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
  onOpenCookiePrefs?: () => void;
  onOpenSanctum?: () => void;
  isLightTheme: boolean;
  colorMode?: ColorMode;
}

interface ImprintBrick {
  id: string;
  view: ViewId;
  isSanctumModal?: boolean;
  href: string;
  label: string;
  spanClass: string;
  darkClasses: string;
  lightClasses: string;
  accentDot: string;
}

const IMPRINT_BRICKS: ImprintBrick[] = [
  {
    id: 'brick-fiction',
    view: 'fiction',
    href: '/fiction',
    label: 'Fiction & Worlds',
    spanClass: 'lg:col-span-4',
    darkClasses:
      'bg-gradient-to-br from-[#3D2512] via-[#2B1A0D] to-[#1D120A] border-amber-500/80 text-amber-100 hover:border-amber-300 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-amber-50 to-amber-100/90 border-amber-600/70 text-amber-950 hover:border-amber-700',
    accentDot: 'text-amber-400',
  },
  {
    id: 'brick-nonfiction',
    view: 'nonfiction',
    href: '/nonfiction',
    label: 'The Clanker Series',
    spanClass: 'lg:col-span-4',
    darkClasses:
      'bg-gradient-to-br from-[#353013] via-[#25220F] to-[#19170B] border-yellow-400/80 text-yellow-100 hover:border-yellow-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-yellow-50 to-yellow-100/90 border-yellow-600/70 text-yellow-950 hover:border-yellow-700',
    accentDot: 'text-yellow-300',
  },
  {
    id: 'brick-learning',
    view: 'learning',
    href: '/learning',
    label: 'Unbroken Learning',
    spanClass: 'lg:col-span-4',
    darkClasses:
      'bg-gradient-to-br from-[#142E4F] via-[#10223A] to-[#0B1728] border-sky-400/80 text-sky-100 hover:border-sky-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-sky-50 to-sky-100/90 border-sky-600/70 text-sky-950 hover:border-sky-700',
    accentDot: 'text-sky-400',
  },
  {
    id: 'brick-speaking',
    view: 'speaking',
    href: '/speaking',
    label: 'Speaking & Keynotes',
    spanClass: 'lg:col-span-4',
    darkClasses:
      'bg-gradient-to-br from-[#232D42] via-[#192336] to-[#0F172A] border-[#C99E4C]/85 text-amber-100 hover:border-[#E5C37C] hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-amber-50 to-slate-100 border-[#C99E4C] text-slate-900 hover:border-amber-700',
    accentDot: 'text-[#C99E4C]',
  },
  {
    id: 'brick-comics',
    view: 'comics',
    href: '/comics',
    label: 'Comics & Visuals',
    spanClass: 'lg:col-span-4',
    darkClasses:
      'bg-gradient-to-br from-[#431D20] via-[#2F1417] to-[#200E10] border-orange-400/80 text-orange-100 hover:border-orange-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-orange-50 to-orange-100/90 border-orange-600/70 text-orange-950 hover:border-orange-700',
    accentDot: 'text-orange-400',
  },
  {
    id: 'brick-games',
    view: 'games',
    href: '/games',
    label: 'Unbroken Interactive',
    spanClass: 'lg:col-span-4',
    darkClasses:
      'bg-gradient-to-br from-[#123A2E] via-[#0E2920] to-[#091C16] border-emerald-400/80 text-emerald-100 hover:border-emerald-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-emerald-50 to-emerald-100/90 border-emerald-600/70 text-emerald-950 hover:border-emerald-700',
    accentDot: 'text-emerald-400',
  },
  {
    id: 'brick-author-guidance',
    view: 'author-guidance',
    href: '/author-guidance',
    label: 'For Fellow Authors',
    spanClass: 'lg:col-span-6',
    darkClasses:
      'bg-gradient-to-br from-[#1B263B] via-[#151F31] to-[#0F172A] border-[#C99E4C]/70 text-amber-100 hover:border-[#E5C37C] hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-amber-50/90 to-slate-100 border-[#C99E4C] text-slate-900 hover:border-amber-700',
    accentDot: 'text-[#C99E4C]',
  },
  {
    id: 'brick-vault',
    view: 'vault',
    href: '/vault',
    label: 'Free Vault & Friends',
    spanClass: 'lg:col-span-6',
    darkClasses:
      'bg-gradient-to-br from-[#342312] via-[#24180D] to-[#171009] border-amber-400/80 text-amber-100 hover:border-amber-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-amber-50 to-orange-100/80 border-amber-500/75 text-amber-950 hover:border-amber-700',
    accentDot: 'text-amber-300',
  },
  {
    id: 'brick-about',
    view: 'about',
    href: '/about',
    label: 'About & Wholesale',
    spanClass: 'lg:col-span-6',
    darkClasses:
      'bg-gradient-to-br from-[#2C303A] via-[#1F222A] to-[#15171D] border-zinc-400/75 text-zinc-100 hover:border-zinc-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-slate-100 to-slate-200/90 border-slate-500/70 text-slate-900 hover:border-slate-700',
    accentDot: 'text-zinc-300',
  },
  {
    id: 'brick-sanctum',
    view: 'home',
    isSanctumModal: true,
    href: '#sanctum',
    label: 'The Three Engines Sanctum',
    spanClass: 'lg:col-span-6',
    darkClasses:
      'bg-gradient-to-br from-[#33230C] via-[#22180A] to-[#140F08] border-amber-400/85 text-amber-100 hover:border-amber-200 hover:text-white',
    lightClasses:
      'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-600/80 text-amber-950 hover:border-amber-800',
    accentDot: 'text-amber-300',
  },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCookiePrefs,
  onOpenSanctum,
  isLightTheme,
  colorMode = 'unbroken',
}) => {
  const { isMiniPlayerVisible } = useAudioPreview();
  const { uiCopy } = useLanguageFilter();
  const [copiedFooterEmail, setCopiedFooterEmail] = useState(false);

  const handleCopyFooterEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopiedFooterEmail(true);
      window.setTimeout(() => setCopiedFooterEmail(false), 2200);
    } catch {
      setCopiedFooterEmail(false);
    }
  };

  const linkClass = isLightTheme
    ? 'text-sm text-slate-600 hover:text-[#0F1E3A] transition-colors'
    : colorMode === 'christmas'
      ? 'text-sm text-emerald-100/80 hover:text-amber-300 transition-colors'
      : colorMode === 'unbroken'
        ? 'text-sm text-amber-100/75 hover:text-amber-300 transition-colors'
        : colorMode === 'silly'
          ? 'text-sm text-yellow-100/85 hover:text-yellow-300 transition-colors'
          : colorMode === 'dust'
            ? 'text-sm text-amber-200/80 hover:text-amber-300 transition-colors'
            : colorMode === 'synthwave'
              ? 'text-sm text-cyan-200/80 hover:text-cyan-300 transition-colors'
              : colorMode === 'psychedelic'
                ? 'text-sm text-fuchsia-200/85 hover:text-lime-300 transition-colors'
                : 'text-sm text-zinc-400 hover:text-amber-300 transition-colors';

  const footerSurfaceClass =
    colorMode === 'christmas'
      ? 'border-red-500/40 bg-[#06140E] text-amber-50/90'
      : colorMode === 'unbroken'
        ? 'border-amber-500/35 bg-[#08090B] text-amber-50/90'
        : colorMode === 'silly'
          ? 'border-yellow-300/70 bg-[#14203E] text-yellow-50'
          : colorMode === 'dust'
            ? 'border-amber-400/35 bg-[#190F09] text-amber-100'
            : colorMode === 'psychedelic'
              ? 'border-fuchsia-400/45 bg-[#120522] psychedelic-bar-glow text-fuchsia-50'
              : colorMode === 'synthwave'
                ? 'border-cyan-400/35 bg-[#07081B] text-cyan-100'
                : isLightTheme
                  ? 'border-slate-200 bg-slate-50 text-slate-800'
                  : 'border-white/10 bg-[#090A0D] text-zinc-300';

  const footerAccentColor =
    colorMode === 'christmas'
      ? '#F5C451'
      : colorMode === 'unbroken'
        ? '#F5B841'
        : colorMode === 'silly'
          ? '#FACC15'
          : colorMode === 'dust'
            ? '#E8A855'
            : colorMode === 'psychedelic'
              ? '#F472B6'
              : colorMode === 'synthwave'
                ? '#22D3EE'
                : isLightTheme
                  ? '#047857'
                  : '#E5A13B';

  return (
    <footer
      className={`border-t transition-colors ${footerSurfaceClass} ${
        isMiniPlayerVisible ? 'pb-20' : ''
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <BrandMark
                className="h-7 w-7 shrink-0"
                accentColor={footerAccentColor}
                isLightTheme={isLightTheme}
              />
              <span
                className={`font-display text-lg font-semibold ${
                  isLightTheme ? 'text-[#0F1E3A]' : 'text-white'
                }`}
              >
                {STUDIO_INFO.companyName}
              </span>
            </div>
            <p
              className={`mt-3 max-w-md text-sm leading-relaxed ${
                isLightTheme ? 'text-slate-700' : 'text-zinc-300'
              }`}
            >
              {uiCopy.footer.creed}
            </p>
            <p
              className={`mt-2 max-w-md text-xs leading-relaxed ${
                isLightTheme ? 'text-slate-600' : 'text-zinc-400'
              }`}
            >
              {STUDIO_INFO.kintsugiPhilosophy}
            </p>
            <p
              className={`mt-3 text-xs ${
                isLightTheme ? 'text-slate-500' : 'text-zinc-500'
              }`}
            >
              Official Bowker ISBNs ({STUDIO_INFO.bowkerPrefix} prefix) · Global bookstore and library ordering via Ingram Content Group / IngramSpark, Amazon, Audible, and Bookshop.org.
            </p>
            <div
              className={`mt-4 inline-flex items-center gap-3 rounded-md border p-2.5 ${
                isLightTheme
                  ? 'border-slate-200 bg-white'
                  : 'border-white/12 bg-white/95'
              }`}
            >
              <img
                src="/images/ibpa-proud-member.jpg"
                alt="Proud Member — Independent Book Publishers Association (IBPA)"
                loading="lazy"
                decoding="async"
                className="h-9 w-auto rounded-[2px] object-contain"
              />
              <span className="max-w-[140px] text-[10px] font-semibold leading-tight text-slate-700">
                Proud Member · Independent Book Publishers Association (IBPA)
              </span>
            </div>
          </div>

          {/* Imprints Masonry Brick Wall Column */}
          <div className="lg:col-span-6">
            <h3
              className={`text-xs font-semibold tracking-wide ${
                isLightTheme ? 'text-[#0F1E3A]' : 'text-zinc-200'
              }`}
            >
              {uiCopy.footer.houseOfImprints}
            </h3>
            <div
              className={`mt-3.5 rounded-md border p-2.5 ${
                isLightTheme
                  ? 'border-slate-300 bg-slate-200/80 shadow-inner'
                  : 'border-white/10 bg-[#040507] shadow-inner'
              }`}
            >
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {IMPRINT_BRICKS.map((brick) => (
                  <li key={brick.id}>
                    <a
                      href={brick.href}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        if (brick.isSanctumModal && onOpenSanctum) {
                          onOpenSanctum();
                        } else {
                          onNavigate(brick.view);
                        }
                      }}
                      className={`group flex w-full items-center justify-between gap-2 rounded-[3px] border-2 px-3 py-2.5 text-left text-xs font-semibold leading-snug tracking-tight transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 ${
                        isLightTheme
                          ? `${brick.lightClasses} shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_0_rgba(15,23,42,0.12),0_2px_4px_rgba(15,23,42,0.08)]`
                          : `${brick.darkClasses} shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_0_rgba(0,0,0,0.5),0_3px_8px_rgba(0,0,0,0.45)]`
                      }`}
                    >
                      <span className="inline-flex min-w-0 items-center gap-2">
                        {brick.isSanctumModal && (
                          <SanctumTripleKeyArchCrest className="h-4 w-4 shrink-0" />
                        )}
                        <span>{uiCopy.footer.bricks[brick.id] || brick.label}</span>
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isLightTheme ? 'opacity-70 group-hover:opacity-100' : brick.accentDot
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Featured Narrator Editorial Spotlight Card */}
            <a
              href="/narrator/ec-hart"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('narrator-ec-hart');
              }}
              className={`group mt-3 flex flex-col justify-between gap-3 rounded-md border px-4 py-3 transition-all duration-150 sm:flex-row sm:items-center ${
                isLightTheme
                  ? 'border-amber-600/60 bg-gradient-to-r from-amber-50 via-white to-amber-50/70 text-slate-900 hover:border-amber-700'
                  : 'border-[#C99E4C]/55 bg-gradient-to-r from-[#1A150E] via-[#12151C] to-[#17120C] text-[#FAF6EE] hover:border-[#F5C451]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    isLightTheme
                      ? 'border-amber-600/40 bg-amber-100 text-amber-800'
                      : 'border-[#F5C451]/45 bg-[#F5C451]/15 text-[#F5C451]'
                  }`}
                >
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${
                      isLightTheme ? 'text-amber-800' : 'text-[#F5C451]'
                    }`}
                  >
                    {uiCopy.footer.featuredNarrator}
                  </p>
                  <p
                    className={`text-xs ${
                      isLightTheme ? 'text-slate-600' : 'text-zinc-300'
                    }`}
                  >
                    Voice of <em>The Unbroken Mark</em> · Audio Spotlight &amp; Booking
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold whitespace-nowrap ${
                  isLightTheme
                    ? 'text-amber-900 group-hover:text-amber-700'
                    : 'text-[#F5C451] group-hover:text-[#FAD67A]'
                }`}
              >
                <span>Read the Editorial Profile →</span>
              </span>
            </a>
          </div>

          {/* Direct Contact & Social */}
          <div className="lg:col-span-3">
            <h3
              className={`text-xs font-semibold tracking-wide ${
                isLightTheme ? 'text-[#0F1E3A]' : 'text-zinc-200'
              }`}
            >
              {uiCopy.footer.directDesk}
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              <li>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_INFO.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                    title="Compose email in Gmail"
                  >
                    {STUDIO_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyFooterEmail}
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                      isLightTheme
                        ? 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-800'
                        : 'border-white/15 bg-white/5 text-zinc-300 hover:border-amber-400/50 hover:text-amber-200'
                    }`}
                  >
                    {copiedFooterEmail ? (
                      <>
                        <Check className="h-2.5 w-2.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </li>
              <li>
                <a
                  href="/narrator/ec-hart"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('narrator-ec-hart');
                  }}
                  className={`${linkClass} inline-block text-left cursor-pointer`}
                >
                  {uiCopy.footer.featuredNarrator}
                </a>
              </li>
              <li>
                <a
                  href="/speaking"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('speaking');
                  }}
                  className={`${linkClass} inline-block text-left cursor-pointer`}
                >
                  {uiCopy.footer.speakingKeynotes}
                </a>
              </li>
              <li>
                <a
                  href="/author-guidance"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('author-guidance');
                  }}
                  className={`${linkClass} inline-block text-left cursor-pointer`}
                >
                  {uiCopy.footer.friendlyHandAuthors}
                </a>
              </li>
              <li>
                <a
                  href="/wiki"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('wiki');
                  }}
                  className={`${linkClass} inline-block text-left cursor-pointer`}
                >
                  {uiCopy.footer.universeWiki}
                </a>
              </li>
              <li className="pt-2">
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isLightTheme ? 'text-slate-500' : 'text-zinc-500'
                  }`}
                >
                  {uiCopy.footer.officialSocialChannels}
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  <li>
                    <a
                      href={STUDIO_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Facebook · {STUDIO_INFO.facebookHandle}
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Instagram · {STUDIO_INFO.instagramHandle}
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_INFO.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      YouTube · {STUDIO_INFO.youtubeHandle}
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_INFO.pinterestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Pinterest · {STUDIO_INFO.pinterestHandle}
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_INFO.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      TikTok · {STUDIO_INFO.tiktokHandle}
                    </a>
                  </li>
                </ul>
              </li>
              <li className="pt-2">
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isLightTheme ? 'text-slate-500' : 'text-zinc-500'
                  }`}
                >
                  {uiCopy.footer.zeroAdGames}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                  <a
                    href="https://evocrush.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    EvoCrush
                  </a>
                  <a
                    href="https://living-arch.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Living Arch
                  </a>
                  <a
                    href="https://brainsblaster.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    BrainsBlaster
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`mt-10 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isLightTheme
              ? 'border-slate-200 text-slate-500'
              : 'border-white/10 text-zinc-500'
          }`}
        >
          <p>{uiCopy.footer.allRightsReserved}</p>
          <div className="flex flex-wrap items-center gap-3">
            <span>Founded by CJ GREEN &amp; Sandra Green · unbrokenpress.com</span>
            {onOpenCookiePrefs && (
              <>
                <span aria-hidden="true" className="opacity-40">·</span>
                <button
                  type="button"
                  onClick={onOpenCookiePrefs}
                  className={`inline-flex items-center gap-1 font-medium underline-offset-2 hover:underline cursor-pointer ${
                    isLightTheme
                      ? 'text-slate-600 hover:text-[#0F1E3A]'
                      : 'text-zinc-400 hover:text-amber-300'
                  }`}
                >
                  <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uiCopy.footer.cookiePreferences}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

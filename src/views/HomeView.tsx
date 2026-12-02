/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, ExternalLink, Mail } from 'lucide-react';
import {
  FEATURED_SPOTLIGHTS,
  IMPRINT_GATEWAYS,
  STUDIO_INFO,
  ViewId,
} from '../data/catalogData';
import {
  formatVaultCloseDate,
  getActiveBookVaults,
} from '../data/freeBookVaults';
import { KintsugiBanner } from '../components/KintsugiBanner';
import { ForgeEmberField } from '../components/ForgeEmberField';
import {
  ForgedSparkIcon,
  ForgeStoneSigil,
  KintsugiDiamondIcon,
  KintsugiStoneSeamOverlay,
  SanctumTripleKeyArchCrest,
} from '../components/ForgeIcons';

interface HomeViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onOpenSanctum?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenSanctum }) => {
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<'both' | 'fiction' | 'educator'>('both');
  const [catalogLang, setCatalogLang] = useState<'all' | 'en' | 'es'>('all');
  const [formError, setFormError] = useState('');
  const [errorShakeKey, setErrorShakeKey] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const activeBookVaults = useMemo(() => getActiveBookVaults(), []);
  const featuredHomeVaults = useMemo(() => {
    const fantasy = activeBookVaults.filter((v) => v.category === 'fantasy');
    const nonfiction = activeBookVaults.filter((v) => v.category === 'nonfiction');
    return [...fantasy.slice(0, 2), ...nonfiction.slice(0, 1)].slice(0, 3);
  }, [activeBookVaults]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setFormError('Please enter a valid email address.');
      setErrorShakeKey((k) => k + 1);
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0C0D10] text-zinc-100 overflow-x-clip">
      {/* 1. Full-Width Kintsugi Graphic-Novel Hero Loop Banner (Very Top Above Title) */}
      <KintsugiBanner />

      {/* 2. Streamlined Studio Hub Hero */}
      <section className="relative overflow-hidden bg-forge-hero-atmosphere">
        {/* Ambient 24k Gold Ember & Kintsugi Dust Particle Field */}
        <ForgeEmberField variant="forge" density={34} />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
          <div className="text-center">
            <h1 className="w-full text-center font-display text-[clamp(2.35rem,6.3vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              <span className="block">Stories That Hold the Ceiling.</span>{' '}
              <span className="block text-gold-foil">Tools That Sharpen the Mind.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-center text-base italic leading-relaxed text-zinc-200 sm:text-lg">
              Unbroken Press LLC builds thermodynamics-driven epic fantasy, razor-sharp pop-science non-fiction, sequential art, instant browser games, and AzSCI-ready K–12 study systems—founded by educators and builders.
            </p>

            {/* Studio Creed — Embossed Kintsugi Architectural Plaque */}
            <blockquote className="relative mx-auto mt-7 max-w-2xl overflow-hidden rounded-md border border-amber-400/35 bg-gradient-to-b from-[#171921] via-[#12141B] to-[#0E1016] px-7 py-5 text-center font-display text-base italic leading-relaxed text-amber-100 shadow-[inset_0_1px_0_rgba(253,230,138,0.18),0_16px_38px_-14px_rgba(0,0,0,0.75)] sm:text-lg">
              {/* Art-Deco SVG Corner Filigree Brackets */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-2 top-2 h-4 w-4 text-amber-400/60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M2 16V2h14" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute right-2 top-2 h-4 w-4 text-amber-400/60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M22 16V2H8" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 text-amber-400/60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M2 8v14h14" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 text-amber-400/60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M22 8v14H8" />
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px overflow-hidden bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
              >
                <span className="forge-creed-shimmer block h-full w-1/2 bg-gradient-to-r from-transparent via-yellow-100 to-transparent" />
              </div>
              <p>“Lords build thrones. We hold the ceiling.</p>{' '}
              <p className="mt-1">No living being is rubble for another.”</p>
            </blockquote>
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 3. Ten Interactive Imprint Gateway Stones (Masonry Brick Wall) */}
      <section className="py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-amber-400">House of Imprints</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Choose Your Wing of Unbroken Press
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Ten forged stones in one wall—click any wing to enter directly.
            </p>
          </div>

          {/* Recessed Dark Mortar Frame with Distinct Colored Masonry Stone Blocks */}
          <div className="mt-8 rounded-lg border border-white/10 bg-[#060709] p-3 sm:p-4 shadow-inner">
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-6">
              {IMPRINT_GATEWAYS.map((gw, index) => {
                // Balanced 10-stone masonry bond (3+3, 2+2+2, 2+2+2, 3+3) placing Stone 10
                // right next to About & Wholesale (09) and directly beneath Free Vault & Friends (08).
                const spanClass =
                  index >= 2 && index <= 7 ? 'md:col-span-2' : 'md:col-span-3';
                const stoneThemes: Record<
                  string,
                  {
                    surface: string;
                    border: string;
                    indexColor: string;
                    ctaBg: string;
                    ctaText: string;
                    divider: string;
                  }
                > = {
                  'gw-fiction': {
                    surface: 'bg-gradient-to-br from-[#332011] via-[#24170E] to-[#18100B]',
                    border: 'border-amber-500/45 hover:border-amber-400',
                    indexColor: 'text-amber-300',
                    ctaBg: 'bg-amber-500 group-hover:bg-amber-400 text-zinc-950',
                    ctaText: 'Enter Fiction & Worlds',
                    divider: 'border-amber-400/20',
                  },
                  'gw-nonfiction': {
                    surface: 'bg-gradient-to-br from-[#2B2814] via-[#1F1E12] to-[#15150E]',
                    border: 'border-yellow-400/45 hover:border-yellow-300',
                    indexColor: 'text-yellow-300',
                    ctaBg: 'bg-yellow-300 group-hover:bg-yellow-200 text-zinc-950',
                    ctaText: 'Open Clanker Non-Fiction',
                    divider: 'border-yellow-300/20',
                  },
                  'gw-learning': {
                    surface: 'bg-gradient-to-br from-[#122742] via-[#0F1E34] to-[#0B1626]',
                    border: 'border-sky-400/45 hover:border-sky-300',
                    indexColor: 'text-sky-300',
                    ctaBg: 'bg-sky-400 group-hover:bg-sky-300 text-slate-950',
                    ctaText: 'Open K–12 Learning & POs',
                    divider: 'border-sky-400/20',
                  },
                  'gw-comics': {
                    surface: 'bg-gradient-to-br from-[#38191B] via-[#271215] to-[#1A0D10]',
                    border: 'border-orange-400/45 hover:border-orange-300',
                    indexColor: 'text-orange-300',
                    ctaBg: 'bg-orange-400 group-hover:bg-orange-300 text-zinc-950',
                    ctaText: 'Explore Comics & Visuals',
                    divider: 'border-orange-400/20',
                  },
                  'gw-games': {
                    surface: 'bg-gradient-to-br from-[#103026] via-[#0D231C] to-[#0A1814]',
                    border: 'border-emerald-400/45 hover:border-emerald-300',
                    indexColor: 'text-emerald-300',
                    ctaBg: 'bg-emerald-400 group-hover:bg-emerald-300 text-zinc-950',
                    ctaText: 'Play Browser Games',
                    divider: 'border-emerald-400/20',
                  },
                  'gw-speaking': {
                    surface: 'bg-gradient-to-br from-[#232D42] via-[#192336] to-[#0F172A]',
                    border: 'border-[#C99E4C]/60 hover:border-[#E5C37C]',
                    indexColor: 'text-[#E5C37C]',
                    ctaBg: 'bg-[#C99E4C] group-hover:bg-[#D8B268] text-[#0F172A]',
                    ctaText: 'Explore Keynotes & Speaking',
                    divider: 'border-[#C99E4C]/25',
                  },
                  'gw-author-guidance': {
                    surface: 'bg-gradient-to-br from-[#1B263B] via-[#141E30] to-[#0F172A]',
                    border: 'border-[#C99E4C]/55 hover:border-[#E5C37C]',
                    indexColor: 'text-[#E5C37C]',
                    ctaBg: 'bg-[#C99E4C] group-hover:bg-[#D8B268] text-[#0F172A]',
                    ctaText: 'Visit For Fellow Authors',
                    divider: 'border-[#C99E4C]/25',
                  },
                  'gw-vault': {
                    surface: 'bg-gradient-to-br from-[#342312] via-[#24180D] to-[#171009]',
                    border: 'border-amber-400/45 hover:border-amber-300',
                    indexColor: 'text-amber-200',
                    ctaBg: 'bg-amber-400 group-hover:bg-amber-300 text-zinc-950',
                    ctaText: 'Open Free Vault & Friends',
                    divider: 'border-amber-300/20',
                  },
                  'gw-about': {
                    surface: 'bg-gradient-to-br from-[#272B35] via-[#1C1F27] to-[#14161C]',
                    border: 'border-zinc-400/45 hover:border-zinc-300',
                    indexColor: 'text-zinc-300',
                    ctaBg: 'bg-zinc-200 group-hover:bg-white text-zinc-950',
                    ctaText: 'Meet Founders & Wholesale',
                    divider: 'border-zinc-400/20',
                  },
                  'gw-sanctum': {
                    surface: 'bg-gradient-to-br from-[#2E200B] via-[#1E160B] to-[#110D08]',
                    border: 'border-amber-400/60 hover:border-amber-300',
                    indexColor: 'text-amber-300',
                    ctaBg: 'bg-amber-400 group-hover:bg-amber-300 text-zinc-950',
                    ctaText: 'Enter Three Engines Sanctum',
                    divider: 'border-amber-400/25',
                  },
                };

                const theme = stoneThemes[gw.id] || stoneThemes['gw-fiction'];

                return (
                  <button
                    key={gw.id}
                    type="button"
                    onClick={() => {
                      if (gw.isSanctumModal && onOpenSanctum) {
                        onOpenSanctum();
                      } else {
                        onNavigate(gw.view);
                      }
                    }}
                    style={{ animationDelay: `${index * 45}ms` }}
                    className={`forge-stone forge-stone-enter group relative flex flex-col justify-between rounded-[4px] border-2 p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-2px_0_rgba(0,0,0,0.45),0_8px_20px_rgba(0,0,0,0.45)] ${theme.surface} ${theme.border} ${spanClass}`}
                  >
                    {/* Subtle gold-lacquer Kintsugi seam revealed on stone hover */}
                    <KintsugiStoneSeamOverlay variant={index} />

                    {/* Multi-layered carved architectural wing sigil watermark */}
                    <div className={theme.indexColor}>
                      <ForgeStoneSigil stoneId={gw.id} />
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className={`font-semibold tracking-wide ${theme.indexColor}`}>
                          {gw.index}. {gw.imprintName}
                        </span>
                        <span className="font-mono text-[11px] text-white/45">
                          STONE {gw.index}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                        {gw.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-200/90">
                        {gw.description}
                      </p>
                    </div>

                    <div className={`relative z-10 mt-6 border-t pt-4 ${theme.divider}`}>
                      <p className="text-xs text-zinc-300/85">{gw.metaLine}</p>
                      <div className="mt-4">
                        <span
                          className={`forge-cta inline-flex min-h-[40px] items-center gap-2 rounded-[4px] px-4 py-2 text-xs font-bold tracking-tight whitespace-nowrap ${theme.ctaBg}`}
                        >
                          {gw.isSanctumModal && (
                            <SanctumTripleKeyArchCrest className="h-4 w-4" />
                          )}
                          <span>{theme.ctaText}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 3. Featured Launch Spotlight — Marquee Newest Release Ad */}
      <section className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-yellow-300">
                <KintsugiDiamondIcon className="h-3.5 w-3.5 text-yellow-300" />
                <span>Newest Release · Featured Launch Promo</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Current Launch Spotlight
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center rounded-md border border-amber-400/35 bg-[#0F1117] p-1 text-xs font-semibold"
                role="group"
                aria-label="Catalog Language Highlight"
              >
                {(
                  [
                    { id: 'all', label: 'English | Español' },
                    { id: 'en', label: 'English' },
                    { id: 'es', label: 'Español' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCatalogLang(tab.id)}
                    aria-pressed={catalogLang === tab.id}
                    className={`rounded px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                      catalogLang === tab.id
                        ? 'bg-amber-400 text-zinc-950 font-bold'
                        : 'text-zinc-300 hover:text-amber-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bilingual Edición en Español Highlight Bar — La Marca Firme */}
          {catalogLang !== 'en' && (
            <div className="mt-6 rounded-lg border border-amber-400/40 bg-gradient-to-r from-[#1A120A] via-[#131218] to-[#0E1118] p-4 shadow-[inset_0_1px_0_rgba(253,230,138,0.16)] sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
                    <span>English | Español · Bilingual Catalog Spotlight</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="text-emerald-300">La Marca Firme</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                    Read the official Spanish editions{' '}
                    <strong className="font-semibold text-amber-200">
                      Inquebrantable, Sin Corona
                    </strong>{' '}
                    (Libro 1 · Live in Kindle, Paperback &amp; Hardcover) and{' '}
                    <strong className="font-semibold text-amber-200">Rompocadenas</strong> (Libro 2)
                    alongside our flagship English titles <em>Unbroken, Uncrowned</em>,{' '}
                    <em>The Living Arch</em>, and <em>Hey Clanker?</em>.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction', 'trans-es-1')}
                    className="forge-cta inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-300 cursor-pointer"
                  >
                    <span>Explore Inquebrantable, Sin Corona</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href="https://www.amazon.com/dp/B0HKHH7FRB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/20"
                  >
                    <span>Amazon ES</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Prominent Full-Width Newest Release Promo Ad: Clanker Book 3 */}
          {catalogLang !== 'es' && (
          <article className="mt-8 overflow-hidden rounded-lg border-2 border-yellow-300/45 bg-gradient-to-br from-[#1D1B13] via-[#15161C] to-[#101218] shadow-[0_16px_44px_rgba(0,0,0,0.55)]">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              {/* Large Uncropped Official Book Cover on Lit 3D Pedestal */}
              <div className="relative flex justify-center lg:col-span-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -m-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.18),transparent_66%)]"
                />
                <a
                  href="https://www.amazon.com/dp/B0HSKKKY4R"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="forge-cover-pedestal group relative block w-full max-w-[300px] overflow-hidden rounded-sm border border-yellow-300/45 bg-[#0C0D11] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.72)]"
                  aria-label="Order Hey Clanker, How Many Acorns Does One Squirrel Need? on Amazon"
                >
                  <img
                    src="/src/assets/images/cover_clanker_acorns_official.jpg"
                    alt="Hey Clanker, How Many Acorns Does One Squirrel Need? by CJ Green & Gemini — Official Book Cover"
                    referrerPolicy="no-referrer"
                    className="h-auto w-full rounded-[2px] object-contain"
                  />
                </a>
              </div>

              {/* Marquee Editorial Ad Copy & Direct Conversion Actions */}
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-yellow-300">
                    <span>NEW RELEASE — NOV 2026</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="text-amber-200">The Clanker Series · Book 3</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="font-mono text-zinc-400">PB ISBN 979-8-953160-44-5 · ASIN B0HSKKKY4R</span>
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                    Hey Clanker, How Many Acorns Does One Squirrel Need?
                  </h3>

                  <p className="mt-2 text-sm font-medium leading-relaxed text-yellow-200/90 sm:text-base">
                    Pharaohs, Billionaire Bunkers, Restaurant Kitchens, and What an AI Reveals About Greed, Fear, and Enough
                  </p>

                  <p className="mt-2 text-xs text-zinc-400">
                    By <strong className="font-semibold text-zinc-200">CJ Green &amp; Gemini</strong> · Following the Sociology &amp; Education Amazon Bestseller <em>Hey Clanker?</em>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
                    A squirrel buries enough acorns for winter and stops. Humans build stone pyramids, island doomsday bunkers, and quarterly charts demanding infinite growth on a finite planet. <strong className="font-semibold text-white">This is our newest release—and the #1 book to read right now.</strong> Putting 25 years of chaotic restaurant kitchens, middle-school science, evolutionary biology, and an unfiltered AI dialogue on one whiteboard, Book 3 exposes why hoarding is really fear in a luxury suit—and shows what &ldquo;enough&rdquo; actually looks like.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-yellow-300/15 pt-5 sm:grid-cols-3">
                    <div className="text-xs leading-relaxed text-zinc-300">
                      <span className="block font-mono font-semibold text-yellow-300">
                        01. FRESH OFF THE PRESS
                      </span>
                      <span className="mt-1 block">
                        Our latest, sharpest release—reads completely standalone or as Book 3 of The Clanker Series.
                      </span>
                    </div>
                    <div className="text-xs leading-relaxed text-zinc-300">
                      <span className="block font-mono font-semibold text-yellow-300">
                        02. KITCHEN-LINE CLARITY
                      </span>
                      <span className="mt-1 block">
                        Exponential math, biology, and human greed unpacked in plain English with zero academic snobbery.
                      </span>
                    </div>
                    <div className="text-xs leading-relaxed text-zinc-300">
                      <span className="block font-mono font-semibold text-yellow-300">
                        03. READ ANY FORMAT TODAY
                      </span>
                      <span className="mt-1 block">
                        Live right now in Kindle eBook, Paperback, and Hardcover with companion YouTube whiteboard videos.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-yellow-300/15 pt-6">
                  <a
                    href="https://www.amazon.com/dp/B0HSKKKY4R"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="forge-cta inline-flex min-h-[44px] items-center gap-2 rounded-md bg-yellow-300 px-6 py-3 text-sm font-bold text-zinc-950 whitespace-nowrap hover:bg-yellow-200"
                  >
                    <span>Order the Newest Release on Amazon</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('nonfiction', 'clanker-3')}
                    className="forge-cta-ghost inline-flex min-h-[44px] items-center gap-2 rounded-md border border-yellow-300/40 bg-yellow-300/10 px-5 py-3 text-sm font-semibold text-yellow-100 whitespace-nowrap hover:bg-yellow-300/20 cursor-pointer"
                  >
                    <span>Read Opening Excerpt</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* Supporting Current Launches */}
          {catalogLang !== 'es' && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {FEATURED_SPOTLIGHTS.filter((item) => item.id !== 'spot-acorns').map((item) => (
              <article
                key={item.id}
                className="forge-card group grid grid-cols-1 overflow-hidden rounded-md border border-white/10 bg-[#14161B] hover:border-amber-400/35 sm:grid-cols-12"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0E1016] p-3 sm:col-span-5 sm:aspect-auto">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full max-h-[220px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <p className="text-xs text-amber-400">{item.label}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">{item.imprint}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.targetView, item.targetItemId)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 cursor-pointer whitespace-nowrap"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white whitespace-nowrap"
                    >
                      <span>Amazon</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 4. VIP Reader Circle / Newsletter Lead-Magnet Bar */}
      <section className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-md border border-amber-500/30 bg-gradient-to-b from-[#161820] to-[#12141A] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_-14px_rgba(0,0,0,0.65)] sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium text-amber-400">
                  VIP Reader Circle &amp; Educator Dispatch
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Claim the Free Prequel Novella &amp; Classroom CER Sample Pack
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Join direct dispatches from CJ Green and Sandra Green to receive the standalone prequel chronicles (<strong className="font-semibold text-white">The Spill at the High Seam</strong> and five more Founding Crew origins) plus our ready-to-print <strong className="font-semibold text-white">AzSCI Classroom CER Lab Sample Pack</strong>.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="https://dl.bookfunnel.com/5aynh3jste"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="forge-cta inline-flex min-h-[44px] items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-400"
                  >
                    <span>Download Free Prequel (BookFunnel)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('vault')}
                    className="forge-cta-ghost inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/20 hover:text-white cursor-pointer"
                  >
                    <span>
                      {activeBookVaults.length > 0
                        ? `Explore All ${activeBookVaults.length} Live Free Book Bundles →`
                        : 'Explore All Live Free Book Bundles →'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                {submitted ? (
                  <div className="forge-success-pop forge-celebration-ring rounded-md border border-emerald-500/35 bg-emerald-500/10 p-6">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Welcome to the Unbroken Circle</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                      We recorded <span className="font-mono text-white">{email}</span> for your{' '}
                      {track === 'fiction'
                        ? 'Fiction Prequel Novella (The Spill at the High Seam)'
                        : track === 'educator'
                          ? 'Classroom CER Sample Pack'
                          : 'Prequel Novella + Classroom CER Sample Pack'}
                      . Need bulk review copies right away? Reach us directly at{' '}
                      <a
                        href={`mailto:${STUDIO_INFO.email}?subject=VIP%20Reader%20Circle%20%26%20Sample%20Pack`}
                        className="underline text-amber-300"
                      >
                        {STUDIO_INFO.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmail('');
                      }}
                      className="mt-4 text-xs font-medium text-zinc-400 underline hover:text-white cursor-pointer"
                    >
                      Register another email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'both', label: 'Both Free Packs' },
                          { id: 'fiction', label: 'Prequel Novella Only' },
                          { id: 'educator', label: 'CER Educator Pack Only' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTrack(opt.id)}
                          className={`forge-cta-ghost min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer ${
                            track === opt.id
                              ? 'bg-amber-500 font-semibold text-zinc-950 shadow-sm'
                              : 'border border-white/10 bg-[#0E1015] text-zinc-300 hover:border-amber-400/40 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <label htmlFor="vip-email" className="sr-only">
                        Email address
                      </label>
                      <div className="relative flex-1">
                        <Mail
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                          aria-hidden="true"
                        />
                        <input
                          id="vip-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="you@domain.com"
                          className={`min-h-[44px] w-full rounded-md border bg-[#0C0D10] py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none ${
                            formError ? 'border-rose-400/70' : 'border-white/15'
                          }`}
                        />
                      </div>
                      <button
                        type="submit"
                        className="forge-cta inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 cursor-pointer"
                      >
                        <span>Send Free Pack</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    {formError && (
                      <p
                        key={errorShakeKey}
                        className="forge-error-shake text-xs font-medium text-rose-400"
                        role="alert"
                      >
                        {formError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Auto-Date-Gated Live BookFunnel Free Book Bundles Preview Strip */}
            {featuredHomeVaults.length > 0 && (
              <div className="mt-8 border-t border-white/10 pt-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase text-emerald-400">
                      <ForgedSparkIcon className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Live Now · {activeBookVaults.length} Verified $0.00 BookFunnel Vaults</span>
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                      Always-Current Free Fantasy &amp; Non-Fiction Book Bundles
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('vault')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200 whitespace-nowrap cursor-pointer"
                  >
                    <span>View All {activeBookVaults.length} Live Vaults in Stone 08</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {featuredHomeVaults.map((vault) => {
                    const isNonFiction = vault.category === 'nonfiction';
                    return (
                      <article
                        key={vault.id}
                        className="forge-card flex flex-col justify-between rounded-md border border-white/10 bg-[#0E1015] p-4 hover:border-amber-400/45"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span
                              className={`font-semibold ${
                                isNonFiction ? 'text-yellow-300' : 'text-emerald-300'
                              }`}
                            >
                              {vault.badge}
                            </span>
                            <span className="font-mono text-zinc-500">
                              Ends {formatVaultCloseDate(vault.expiresAt)}
                            </span>
                          </div>
                          <h4 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                            {vault.title}
                          </h4>
                          <p className="mt-1 text-xs font-medium text-amber-200/90">
                            {vault.featuredUnbrokenTitle}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                            {vault.description}
                          </p>
                        </div>

                        <div className="mt-4 border-t border-white/8 pt-3">
                          <a
                            href={vault.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                              isNonFiction
                                ? 'text-yellow-300 hover:text-yellow-200'
                                : 'text-emerald-400 hover:text-emerald-300'
                            }`}
                          >
                            <span>Open Free Vault ($0.00)</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Below-the-Fold Obsidian & Kintsugi-Gold Cross-Realm World Bridge */}
      <section className="border-t border-amber-400/20 bg-gradient-to-b from-[#0A0B10] via-[#100E0C] to-[#08090C] py-10">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 rounded-lg border border-amber-400/35 bg-[#0D0E14]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(253,230,138,0.16)] lg:flex-row lg:items-center lg:justify-between sm:p-6">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-amber-300 uppercase">
                Unbroken Press 4-Site Network · Books, Classroom Tools &amp; Interactive Realms
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                Carry Your Sanctum Shards Across All Three Companion Worlds
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                Forged in Room C105 by <strong className="text-zinc-200">C.J. Green &amp; Sandra Green</strong> — explore our English &amp; Español books (<em>Unbroken, Uncrowned</em>, <em>Inquebrantable, Sin Corona</em>, <em>Rompocadenas</em>, <em>Hey Clanker?</em>, and Arizona Science Flip-Books) or jump straight into the live browser games.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href="https://brainsblaster.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/40 bg-sky-500/10 px-3.5 py-2 text-xs font-bold text-sky-200 transition-colors hover:border-sky-300 hover:bg-sky-500/20"
              >
                <span>BrainsBlaster.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://evocrush.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20"
              >
                <span>EvoCrush.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://living-arch.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/25"
              >
                <span>Living-Arch.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

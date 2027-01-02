/* Copyright (c) 2027 Unbroken Press LLC. All Rights Reserved. */
import React, { useState } from 'react';
import {
  Anchor,
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Globe,
  Sparkles,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';

interface SpotlightCalebWachterViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const LOCAL_COVER_URL = '/images/spotlight/no-middle-ground.jpg';
const FALLBACK_COVER_URL = 'https://calebwachter.com/covers/no-middle-ground.jpg';
const AUTHOR_WEBSITE_URL = 'https://calebwachter.com';

const ADVENTURE_PILLS = [
  'Child of the 80s',
  'Family Lumber Business',
  'Nursing Career',
  'Solo Pacific Sailor',
  'Writing from the Philippines',
] as const;

export const SpotlightCalebWachterView: React.FC<SpotlightCalebWachterViewProps> = ({
  onNavigate,
}) => {
  const [coverSrc, setCoverSrc] = useState<string>(LOCAL_COVER_URL);

  const handleCoverError = () => {
    if (coverSrc !== FALLBACK_COVER_URL) {
      setCoverSrc(FALLBACK_COVER_URL);
    }
  };

  return (
    <div className="bg-[#0B0C0F] text-[#EFE9DC] overflow-x-clip">
      {/* Magazine Running Issue Bar */}
      <div className="border-b border-amber-400/15 bg-[#090A0D]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('vault')}
            className="inline-flex items-center gap-1.5 font-medium text-zinc-400 transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Free Vault &amp; Friends of the Forge</span>
          </button>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300/90">
            Unbroken Press Editorial &middot; Indie Author Spotlight
          </p>
        </div>
      </div>

      {/* 1. PRESTIGE MAGAZINE MASTHEAD & BOOK COVER SHOWCASE */}
      <section className="relative overflow-hidden border-b border-amber-400/20 bg-gradient-to-b from-[#11131A] via-[#0C0E13] to-[#0B0C0F] py-14 sm:py-20">
        {/* Subtle studio radial amber wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-amber-500/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#C99E4C]/6 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Masthead Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C99E4C]/45 bg-[#C99E4C]/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Indie Author Spotlight &bull; Friends of the Forge</span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.9rem,6.5vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.03em] text-[#FAF6EE]">
                Caleb Wachter
              </h1>

              <p className="mt-3 font-display text-xl italic text-[#E5C274] sm:text-2xl">
                Lumberman, nurse, solo Pacific sailor, and indie author writing from the Philippines.
              </p>

              <div
                className="mt-6 h-px w-24 bg-gradient-to-r from-[#F5C451] via-[#C99E4C]/60 to-transparent"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-2xl text-base leading-[1.82] text-[#DDD5C7] sm:text-lg">
                Author of{' '}
                <strong className="font-semibold text-white">
                  <em>No Middle Ground</em>
                </strong>
                , <strong className="font-semibold text-white">Caleb Wachter</strong> brings a
                lifetime of bold, real-world adventure&mdash;from rural America&rsquo;s lumber
                yards and a career in nursing to nonstop solo-sailing the Pacific Ocean&mdash;into
                the stories he writes today from his home in the Philippines.
              </p>

              {/* Crisp Gold / Slate CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={AUTHOR_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Explore <em>No Middle Ground</em>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={AUTHOR_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  <span>Visit calebwachter.com</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Featured Book
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    <em>No Middle Ground</em>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Home Base
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    The Philippines
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Official Site
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                    calebwachter.com
                  </dd>
                </div>
              </dl>
            </div>

            {/* Framed Featured Book Cover Showcase */}
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[360px] lg:ml-auto">
                <div className="relative overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-gradient-to-br from-[#191B23] via-[#101218] to-[#08090C] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                  <div className="relative overflow-hidden rounded-lg border border-[#C99E4C]/30 bg-[#0B0D12]">
                    <img
                      src={coverSrc}
                      onError={handleCoverError}
                      alt="No Middle Ground by Caleb Wachter — Official Book Cover"
                      loading="eager"
                      decoding="async"
                      className="w-full object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Featured Book &middot; No Middle Ground by Caleb Wachter
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL PULL-QUOTE BAND */}
      <section className="border-b border-white/10 bg-[#0F1117] py-10 sm:py-12">
        <div className="mx-auto max-w-[920px] px-4 text-center sm:px-6 lg:px-8">
          <div
            className="mx-auto mb-5 h-px w-16 bg-[#C99E4C]/70"
            aria-hidden="true"
          />
          <blockquote className="font-display text-2xl italic leading-[1.4] text-[#FAF6EE] sm:text-3xl">
            &ldquo;My life has been full of adventures great and small, real and imagined.&rdquo;
          </blockquote>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99E4C]">
            Caleb Wachter &middot; Author of No Middle Ground
          </p>
        </div>
      </section>

      {/* 3. CHAPTER I: IN HIS OWN WORDS + SOLO PACIFIC SAIL CALLOUT */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main Editorial Feature Column — Exact Author Bio */}
            <article className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter I &middot; In His Own Words
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                From Rural America &amp; the Open Pacific to the Philippines
              </h2>

              <div className="mt-6 rounded-xl border border-[#C99E4C]/30 border-l-2 border-l-[#F5C451] bg-[#12151D] p-6 sm:p-7">
                <p className="text-[16px] leading-[1.9] text-[#EAE2D3]">
                  A child of the 80s and a devoted attendant of Saturday-morning cartoons, my life
                  has been full of adventures great and small, real and imagined. Born in rural
                  America, I grew up in the family lumber business, transitioned to a career in
                  nursing, nonstop solo-sailed the Pacific Ocean (without learning how to tie a
                  knot), and ultimately landed in the Philippines, where I write books and live
                  with my wife and five wonderful children.
                </p>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
                  &mdash; Caleb Wachter
                </p>
              </div>

              {/* Adventure DNA Pill Strip */}
              <div className="mt-7 flex flex-wrap gap-2">
                {ADVENTURE_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#C99E4C]/35 bg-[#151821] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5E6C4]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </article>

            {/* Magazine Inset Callout: Real-Life Grit & Adventure */}
            <aside className="lg:col-span-5 lg:pt-10">
              <div className="rounded-xl border border-[#C99E4C]/45 bg-gradient-to-br from-[#191610] via-[#13161E] to-[#0E1016] p-6 sm:p-7 shadow-[0_18px_48px_-24px_rgba(0,0,0,0.9)]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  <Anchor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Behind the Author &middot; Uncharted Grit</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE]">
                  Nonstop Across the Pacific&mdash;Without Learning How to Tie a Knot
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-[#DDD5C7]">
                  Few independent authors can claim a resume spanning rural lumber mills, hospital
                  nursing shifts, and a nonstop solo crossing of the Pacific Ocean.
                </p>
                <p className="mt-3 text-sm leading-[1.8] text-[#DDD5C7]">
                  Now writing from the Philippines alongside his wife and five children, Caleb
                  brings that same fearless, lived-in momentum straight to the page in{' '}
                  <strong className="font-semibold text-[#F5C451]">
                    <em>No Middle Ground</em>
                  </strong>
                  .
                </p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href={AUTHOR_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Visit calebwachter.com</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER II: FEATURED BOOK — NO MIDDLE GROUND */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C99E4C]/40 bg-gradient-to-b from-[#151821] via-[#11141B] to-[#0D0F15] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Full Uncropped Book Cover */}
              <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
                <div className="overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-[#090A0D] p-2 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.9)]">
                  <img
                    src={coverSrc}
                    onError={handleCoverError}
                    alt="No Middle Ground by Caleb Wachter — Official Book Cover"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-lg object-contain"
                  />
                </div>
              </div>

              {/* Book Details & Direct Author Links */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                    Featured Book
                  </span>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                    Friends of the Forge Selection
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  <em>No Middle Ground</em>
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#C99E4C]">
                  By Caleb Wachter
                </p>

                <div className="mt-6 rounded-xl border border-[#C99E4C]/30 border-l-2 border-l-[#F5C451] bg-[#0B0D12]/90 p-5 sm:p-6">
                  <p className="font-display text-lg font-semibold italic text-[#FAF6EE] sm:text-xl">
                    Real-world grit meets unforgettable independent storytelling.
                  </p>
                  <p className="mt-3 text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                    Discover <em className="text-white">No Middle Ground</em> and explore more
                    from Caleb Wachter directly on his official author site. Every link on this
                    spotlight sends readers straight to Caleb&rsquo;s own home on the web.
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={AUTHOR_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Discover No Middle Ground</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={AUTHOR_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                  >
                    <Compass className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                    <span>Visit calebwachter.com</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BAR — CONNECT WITH CALEB WACHTER */}
      <section className="bg-gradient-to-b from-[#0E1016] to-[#08090C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#C99E4C]/55 bg-gradient-to-br from-[#1C1710] via-[#13151D] to-[#0D0F14] p-7 sm:p-10 shadow-[0_24px_64px_-24px_rgba(245,196,81,0.22)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Follow the Adventure &middot; Official Author Links
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Connect with Caleb Wachter Today
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  Head to <strong className="text-white">calebwachter.com</strong> to explore{' '}
                  <em>No Middle Ground</em>, follow Caleb&rsquo;s latest releases from the
                  Philippines, and support an independent author directly.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={AUTHOR_WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#F5C451] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_12px_30px_-8px_rgba(245,196,81,0.6)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Visit calebwachter.com</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Secondary Quick-Links Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/15 bg-[#0A0C10]/85 p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C99E4C]">
                    Direct Reader Links
                  </p>
                  <ul className="mt-3 space-y-3 text-sm">
                    <li>
                      <a
                        href={AUTHOR_WEBSITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5C451] underline decoration-[#F5C451]/40 underline-offset-4 hover:text-[#FAD67A]"
                      >
                        <span>calebwachter.com</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Official author website &amp; featured book <em>No Middle Ground</em>
                      </p>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onNavigate('spotlight-scott-ellis')}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5E6C4] underline decoration-[#C99E4C]/40 underline-offset-4 hover:text-[#F5C451] cursor-pointer"
                      >
                        <span>Also Featured: Scott Ellis &mdash; Shadows Over Earth</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onNavigate('vault')}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5E6C4] underline decoration-[#C99E4C]/40 underline-offset-4 hover:text-[#F5C451] cursor-pointer"
                      >
                        <span>Browse All Friends of the Forge Spotlights</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  </ul>
                  <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-zinc-400">
                    Featured as part of Unbroken Press&rsquo;s free{' '}
                    <strong className="text-zinc-200">Friends of the Forge</strong> Indie Author
                    Spotlight series&mdash;celebrating fellow independent storytellers with 100%
                    author ownership and zero fees.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

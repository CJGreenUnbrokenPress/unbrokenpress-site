/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Globe,
  Headphones,
  Sparkles,
  Star,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface SpotlightScottEllisViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const SCOTT_PORTRAIT_URL = '/src/assets/images/spotlight_scott_ellis_photo.jpg';
const SHADOWS_COVER_URL =
  '/src/assets/images/spotlight_scott_ellis_shadows_over_earth.jpg';

const ENTER_UNIVERSE_URL = 'https://www.shadowsoverearth.com/enter';
const GET_NOVEL_URL = 'https://buy.bookfunnel.com/6jmi395j7t';
const AUTHOR_WEBSITE_URL = 'https://shadowsoverearth.com';

const SCI_FI_INFLUENCES = [
  'Star Wars',
  'Transformers',
  'G.I. Joe',
  'Timothy Zahn’s Thrawn Trilogy',
  'Clean Space Opera',
] as const;

export const SpotlightScottEllisView: React.FC<SpotlightScottEllisViewProps> = ({
  onNavigate,
}) => {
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

      {/* 1. PRESTIGE MAGAZINE MASTHEAD & AUTHOR PORTRAIT */}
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
                Scott Ellis
              </h1>

              <p className="mt-3 font-display text-xl italic text-[#E5C274] sm:text-2xl">
                Family physician by day, Christian space opera author by night.
              </p>

              <div
                className="mt-6 h-px w-24 bg-gradient-to-r from-[#F5C451] via-[#C99E4C]/60 to-transparent"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-2xl text-base leading-[1.82] text-[#DDD5C7] sm:text-lg">
                Launching a planned nine-book space opera saga with{' '}
                <strong className="font-semibold text-white">
                  <em>Shadows Over Earth</em>
                </strong>
                , <strong className="font-semibold text-white">Scott Ellis</strong> blends
                1980s-inspired galactic adventure, high-stakes mystery, heartfelt romance, and
                unapologetic faith into a clean sci-fi universe built to be shared across
                generations.
              </p>

              {/* 3 Crisp Gold / Slate CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={ENTER_UNIVERSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enter the Universe (10 Free Prequels + Audio)</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={GET_NOVEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  <span>
                    Get <em>Shadows Over Earth</em>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={AUTHOR_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-zinc-200 transition-colors hover:border-[#C99E4C]/60 hover:text-[#F5C451]"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                  <span>Official Website</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Genre &amp; Tone
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Clean Christian Space Opera
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Flagship Saga
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Shadows Over Earth (9 Books)
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Free Reader Vault
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                    10 Prequels &middot; 5 Cinematic Audio
                  </dd>
                </div>
              </dl>
            </div>

            {/* Framed Author Portrait + Cover Showcase */}
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[400px] lg:ml-auto">
                <div className="relative overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-gradient-to-br from-[#191B23] via-[#101218] to-[#08090C] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                  {/* Inner editorial hairline frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#C99E4C]/30 bg-[#0B0D12]">
                    <img
                      src={resolveAssetUrl(SCOTT_PORTRAIT_URL)}
                      alt="Scott Ellis — Author of Shadows Over Earth studio portrait"
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/35 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                          Scott Ellis
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-200">
                          Author of <em>Shadows Over Earth</em>
                        </p>
                      </div>
                      <div className="w-12 shrink-0 overflow-hidden rounded border border-[#F5C451]/60 bg-[#090A0D] shadow-lg">
                        <img
                          src={resolveAssetUrl(SHADOWS_COVER_URL)}
                          alt="Shadows Over Earth book cover thumbnail"
                          loading="eager"
                          decoding="async"
                          className="aspect-[5/8] w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Indie Author Spotlight &middot; Friends of the Forge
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
            &ldquo;What if God gave you people to protect&mdash;and no power to save them?&rdquo;
          </blockquote>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99E4C]">
            Shadows Over Earth &middot; Book One of a Planned Nine-Book Saga
          </p>
        </div>
      </section>

      {/* 3. CHAPTER I: THE STORY BEHIND THE SAGA + 130+ EASTER EGGS CALLOUT */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main Editorial Feature Column */}
            <article className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter I &middot; The Story Behind the Saga
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                Built on 1980s Sci-Fi Wonder, Written to Share with His Daughters
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#DDD5C7]">
                <p>
                  Scott Ellis grew up in the 1980s on{' '}
                  <em className="text-[#F5E6C4]">Star Wars</em>,{' '}
                  <em className="text-[#F5E6C4]">Transformers</em>, and{' '}
                  <em className="text-[#F5E6C4]">G.I. Joe</em>, and it was{' '}
                  <strong className="font-semibold text-white">
                    Timothy Zahn&rsquo;s original <em>Thrawn</em> trilogy
                  </strong>{' '}
                  that ignited his lifelong love for reading science fiction.
                </p>
                <p>
                  Years later, balancing life as a family physician and father, Scott wanted to
                  create the kind of clean, epic space adventure he could share with his
                  daughters&mdash;a sweeping galaxy filled with action, mystery, romance, and
                  adventure, with God actively involved in the story.
                </p>
                <p>
                  When he couldn&rsquo;t find quite what he was looking for on the shelves, he
                  decided to write it himself&mdash;laying the foundation for a nine-book saga
                  beginning with <em className="text-[#F5E6C4]">Shadows Over Earth</em>.
                </p>
              </div>

              {/* Sci-Fi DNA Pill Strip */}
              <div className="mt-7 flex flex-wrap gap-2">
                {SCI_FI_INFLUENCES.map((influence) => (
                  <span
                    key={influence}
                    className="rounded-full border border-[#C99E4C]/35 bg-[#151821] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5E6C4]"
                  >
                    {influence}
                  </span>
                ))}
              </div>
            </article>

            {/* Magazine Inset Callout: 130+ Easter Egg Hunt */}
            <aside className="lg:col-span-5 lg:pt-10">
              <div className="rounded-xl border border-[#C99E4C]/45 bg-gradient-to-br from-[#191610] via-[#13161E] to-[#0E1016] p-6 sm:p-7 shadow-[0_18px_48px_-24px_rgba(0,0,0,0.9)]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  <Star className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Behind the Scenes &middot; The Easter Egg Hunt</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE]">
                  Over 130 Hidden Easter Eggs Inside <em>Shadows Over Earth</em>
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-[#DDD5C7]">
                  There are more than{' '}
                  <strong className="font-semibold text-white">130 Easter eggs</strong> hidden
                  throughout <em>Shadows Over Earth</em>, many of them a love letter to the
                  classic franchises Scott grew up enjoying.
                </p>
                <p className="mt-3 text-sm leading-[1.8] text-[#DDD5C7]">
                  He had so much fun incorporating them that he created a{' '}
                  <strong className="font-semibold text-[#F5C451]">
                    free companion ebook revealing them all
                  </strong>{' '}
                  for readers who love discovering every hidden connection.
                </p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href={ENTER_UNIVERSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Unlock the Free Companion Guide</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER II: FEATURED NOVEL — SHADOWS OVER EARTH & 10 FREE PREQUELS */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C99E4C]/40 bg-gradient-to-b from-[#151821] via-[#11141B] to-[#0D0F15] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Full Uncropped Book Cover */}
              <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
                <div className="overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-[#090A0D] p-2 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.9)]">
                  <img
                    src={resolveAssetUrl(SHADOWS_COVER_URL)}
                    alt="Shadows Over Earth by Scott Ellis — Official Book Cover"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-lg object-contain"
                  />
                </div>
              </div>

              {/* Novel Details, Exact Blurb & 10 Free Prequels */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                    Featured Novel &middot; Book 1 of a 9-Book Saga
                  </span>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                    Clean Christian Space Opera
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  <em>Shadows Over Earth</em>
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#C99E4C]">
                  By Scott Ellis
                </p>

                {/* Official Blurb Box */}
                <div className="mt-6 rounded-xl border border-[#C99E4C]/30 border-l-2 border-l-[#F5C451] bg-[#0B0D12]/90 p-5 sm:p-6">
                  <p className="font-display text-lg font-semibold italic text-[#FAF6EE] sm:text-xl">
                    What if God gave you people to protect&mdash;and no power to save them?
                  </p>
                  <p className="mt-3 text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                    When a galactic empire invades Earth, Jake Maddox finds himself powerless to
                    protect the people he loves. In his darkest moment, he challenges God, and
                    the answer comes in the form of extraordinary power and a choice that could
                    change the fate of the galaxy.
                  </p>
                </div>

                {/* 10 Free Prequel Short Stories + 5 Cinematic Audio Presentations */}
                <div className="mt-6 rounded-xl border border-white/10 bg-[#141720] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                    <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Where to Start &middot; 10 Free Prequel Short Stories</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.78] text-[#DDD5C7]">
                    Alongside Book One, Scott has written{' '}
                    <strong className="font-semibold text-white">
                      ten free prequel short stories
                    </strong>{' '}
                    exploring the backstories of key characters and events leading up to{' '}
                    <em>Shadows Over Earth</em>&mdash;including{' '}
                    <strong className="font-semibold text-[#F5C451]">
                      five available as cinematic audio presentations
                    </strong>
                    . Readers can discover the novel, claim the free stories, and begin exploring
                    the universe right away.
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={GET_NOVEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Get Shadows Over Earth</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={ENTER_UNIVERSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                  >
                    <span>Explore 10 Free Prequels + Audio</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BAR — CONNECT WITH SCOTT ELLIS */}
      <section className="bg-gradient-to-b from-[#0E1016] to-[#08090C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#C99E4C]/55 bg-gradient-to-br from-[#1C1710] via-[#13151D] to-[#0D0F14] p-7 sm:p-10 shadow-[0_24px_64px_-24px_rgba(245,196,81,0.22)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Step Into the Galaxy &middot; Official Author Links
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Begin the <em>Shadows Over Earth</em> Saga Today
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  Start with the ten free prequel short stories and cinematic audio presentations,
                  dive into Book One, and hunt for all 130+ hidden Easter eggs along the way.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={ENTER_UNIVERSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#F5C451] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_12px_30px_-8px_rgba(245,196,81,0.6)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Enter the Universe (Free Prequels + Audio)</span>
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
                        href={ENTER_UNIVERSE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5C451] underline decoration-[#F5C451]/40 underline-offset-4 hover:text-[#FAD67A]"
                      >
                        <span>shadowsoverearth.com/enter</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        10 free prequels, 5 cinematic audio presentations &amp; Easter egg guide
                      </p>
                    </li>
                    <li>
                      <a
                        href={GET_NOVEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5E6C4] underline decoration-[#C99E4C]/40 underline-offset-4 hover:text-[#F5C451]"
                      >
                        <span>Get Shadows Over Earth (BookFunnel)</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={AUTHOR_WEBSITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5E6C4] underline decoration-[#C99E4C]/40 underline-offset-4 hover:text-[#F5C451]"
                      >
                        <span>shadowsoverearth.com</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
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

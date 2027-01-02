/* Copyright (c) 2027 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Feather,
  Globe,
  Info,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';

interface SpotlightJoryLaneViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const FEATURED_COVER_URL = '/images/spotlight/jory-lane-herbalists-sanctuary.jpg';
const SECONDARY_COVER_URL = '/images/spotlight/jory-lane-thread-and-thorn.jpg';

const AUTHOR_WEBSITE_URL = 'https://jorysbooks.com';
const FREE_STORY_URL = 'https://jorysbooks.com/free-gift';
const START_HERE_URL = 'https://jorysbooks.com/start-here';
const HOW_MADE_URL = 'https://jorysbooks.com/how-the-books-are-made';
const AMAZON_AUTHOR_URL = 'https://www.amazon.com/author/jorylane';
const HERBALIST_AMAZON_URL = 'https://www.amazon.com/dp/B0HB7G2719';
const HEARTHQUILL_URL = 'https://hearthquill.jorysbooks.com/';

const AUTHOR_PILLS = [
  'Cozy Fantasy',
  'Low-Stakes Magic',
  'Zero Spice · Clean Romance',
  "Publisher, Jory's Books",
  'Founder, Hearthquill',
] as const;

const NOTABLE_SERIES = [
  {
    name: 'The Oakhaven Chronicles',
    titles: "The Herbalist's Sanctuary · The Alchemist's Harvest · The Sanctuary's Secret",
    tag: 'Complete Trilogy · Start Here',
  },
  {
    name: 'The Amberfall Chronicles',
    titles: 'The Thread and the Thorn · The Hollow Root · The Last Migration',
    tag: 'Living-World Cozy Fantasy',
  },
  {
    name: 'The Wayhouse Road',
    titles: 'A Standalone Cozy Fantasy Novel · Out Jan 28, 2027',
    tag: 'Standalone · Wide Ebook',
  },
  {
    name: 'The Kindlewick Keeping & Beyond',
    titles: 'What the Hearth Remembers · Bottled Storms · The Thousandth Life',
    tag: '2027 Seasonal Slate',
  },
] as const;

export const SpotlightJoryLaneView: React.FC<SpotlightJoryLaneViewProps> = ({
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

      {/* 1. PRESTIGE MAGAZINE MASTHEAD & COVER SHOWCASE */}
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
                Jory Lane
              </h1>

              <p className="mt-3 font-display text-xl italic text-[#E5C274] sm:text-2xl">
                Warm, low-stakes cozy fantasy of small everyday magic, close-knit places, and people
                learning to belong.
              </p>

              <div
                className="mt-6 h-px w-24 bg-gradient-to-r from-[#F5C451] via-[#C99E4C]/60 to-transparent"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-2xl text-base leading-[1.82] text-[#DDD5C7] sm:text-lg">
                Author, publisher of{' '}
                <strong className="font-semibold text-white">Jory&rsquo;s Books</strong> (a
                one-person publishing house in Fort Smith, Arkansas), and founder of{' '}
                <strong className="font-semibold text-white">Hearthquill</strong>,{' '}
                <strong className="font-semibold text-white">Jory Lane</strong> builds gentle,
                zero-spice fantasy worlds centered on meals, gardens, village shops, and the quiet
                joy of finding your people&mdash;with full, open transparency about how AI tools are
                used in the craft.
              </p>

              {/* 3 Crisp Gold / Slate CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={FREE_STORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Claim a Free Signed Short Story</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={AUTHOR_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  <span>jorysbooks.com</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={AMAZON_AUTHOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-zinc-200 transition-colors hover:border-[#C99E4C]/60 hover:text-[#F5C451]"
                >
                  <Leaf className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                  <span>Amazon Author Page</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Signature Genre
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Cozy Fantasy (Zero Spice)
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Start Here
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                    <em>The Herbalist&rsquo;s Sanctuary</em>
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Publishing House
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Jory&rsquo;s Books (Fort Smith, AR)
                  </dd>
                </div>
              </dl>
            </div>

            {/* Framed Cover Showcase */}
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[380px] lg:ml-auto">
                <div className="relative overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-gradient-to-br from-[#191B23] via-[#101218] to-[#08090C] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                  {/* Inner editorial hairline frame */}
                  <div className="relative aspect-[5/8] w-full overflow-hidden rounded-lg border border-[#C99E4C]/30 bg-[#0B0D12]">
                    <img
                      src={FEATURED_COVER_URL}
                      alt="The Herbalist's Sanctuary by Jory Lane — Book 1 of The Oakhaven Chronicles"
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/35 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                          Jory Lane
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-200">
                          <em>The Oakhaven Chronicles</em> &middot; Book 1
                        </p>
                      </div>
                      <div className="w-12 shrink-0 overflow-hidden rounded border border-[#F5C451]/60 bg-[#090A0D] shadow-lg">
                        <img
                          src={SECONDARY_COVER_URL}
                          alt="The Thread and the Thorn by Jory Lane book cover thumbnail"
                          loading="eager"
                          decoding="async"
                          className="aspect-[2/3] w-full object-cover"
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
            &ldquo;I write cozy fantasy because sometimes life is too much, and you just need to
            stop thinking about what to do next and sit down for a while. I like to make the
            ordinary stuff the focus: a meal, a shop, a garden, a walk home.&rdquo;
          </blockquote>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99E4C]">
            Jory Lane &middot; Jory&rsquo;s Books
          </p>
        </div>
      </section>

      {/* 3. CHAPTER I: MEET THE AUTHOR + AI TRANSPARENCY + CATALOG HIGHLIGHTS */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main Editorial Feature Column */}
            <article className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter I &middot; The Author Behind the Worlds
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                Quiet Villages, Everyday Magic &amp; Open Craft Transparency
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#DDD5C7]">
                <p>
                  <strong className="font-semibold text-white">Jory Lane</strong> is an indie
                  author, the publisher of{' '}
                  <strong className="font-semibold text-white">Jory&rsquo;s Books</strong> (a
                  one-person publishing house based in Fort Smith, Arkansas), and the founder of{' '}
                  <strong className="font-semibold text-white">Hearthquill</strong>, book
                  formatting software built for fellow self-published authors.
                </p>
                <p>
                  Since debuting with{' '}
                  <em className="text-[#F5E6C4]">The Herbalist&rsquo;s Sanctuary</em> in August
                  2026, Jory&rsquo;s catalog has grown across multiple cozy fantasy worlds&mdash;all
                  built around found family, gentle magic, and slow-burn clean romance with zero
                  spice (plus <em className="text-[#F5E6C4]">Bottled Storms</em>, which has no
                  romance at all).
                </p>
              </div>

              {/* Open AI Transparency Callout (Requested by Jory's Books) */}
              <div className="mt-7 rounded-xl border border-[#C99E4C]/45 bg-[#141720] p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Open Transparency &middot; How These Books Are Made</span>
                </div>
                <p className="mt-3 text-sm leading-[1.78] text-[#DDD5C7]">
                  Jory&rsquo;s Books is open with every reader that these books are made with AI. In
                  the novels, the stories, the worlds, and the characters are Jory&rsquo;s, AI
                  writes the prose, and Jory reviews and checks every book.{' '}
                  <em className="text-[#F5E6C4]">Bramble&rsquo;s Watch</em> is different: it is set
                  in Jory&rsquo;s world with Jory&rsquo;s characters, while AI also generated what
                  happens in it and created its illustrations.
                </p>
                <a
                  href={HOW_MADE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F5C451] underline decoration-[#F5C451]/45 underline-offset-4 transition-colors hover:text-[#FAD67A]"
                >
                  <span>Read the full disclosure at jorysbooks.com/how-the-books-are-made</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Author DNA Pill Strip */}
              <div className="mt-7 flex flex-wrap gap-2">
                {AUTHOR_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#C99E4C]/35 bg-[#151821] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5E6C4]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </article>

            {/* Magazine Inset Callout: Notable Worlds & Series */}
            <aside className="lg:col-span-5 lg:pt-10">
              <div className="rounded-xl border border-[#C99E4C]/45 bg-gradient-to-br from-[#191610] via-[#13161E] to-[#0E1016] p-6 sm:p-7 shadow-[0_18px_48px_-24px_rgba(0,0,0,0.9)]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  <Feather className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Catalog Highlights &middot; Worlds by Jory Lane</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE]">
                  Cozy Fantasy Worlds Built to Settle Into
                </h3>

                <ul className="mt-4 space-y-3">
                  {NOTABLE_SERIES.map((series) => (
                    <li
                      key={series.name}
                      className="rounded-lg border border-white/10 bg-[#0B0D12]/80 px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-bold text-[#FAF6EE]">
                          {series.name}
                        </span>
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F5C451]">
                          {series.tag}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-400">{series.titles}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href={START_HERE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Explore the Start-Here Reading Guide</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER II: FEATURED BOOK — THE HERBALIST'S SANCTUARY */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C99E4C]/40 bg-gradient-to-b from-[#151821] via-[#11141B] to-[#0D0F15] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Full Uncropped Book Cover */}
              <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
                <div className="overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-[#090A0D] p-2 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.9)]">
                  <img
                    src={FEATURED_COVER_URL}
                    alt="The Herbalist's Sanctuary by Jory Lane — Official Book Cover"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-lg object-contain"
                  />
                </div>
              </div>

              {/* Book Details & Official Blurb */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                    Start Here &middot; The Oakhaven Chronicles Book 1
                  </span>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                    Cozy Fantasy &middot; Zero Spice
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  <em>The Herbalist&rsquo;s Sanctuary</em>
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#C99E4C]">
                  By Jory Lane &middot; Complete First Trilogy Out Now
                </p>

                {/* Official Blurb Box */}
                <div className="mt-6 space-y-3 rounded-xl border border-[#C99E4C]/30 border-l-2 border-l-[#F5C451] bg-[#0B0D12]/90 p-5 sm:p-6 text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  <p>
                    <strong className="font-semibold text-white">
                      She failed the Guild. Oakhaven never asked her to pass.
                    </strong>{' '}
                    For six years the Herbalists&rsquo; Guild has told Elara &ldquo;not yet.&rdquo;
                    So she buys a crumbling herb shop in a village she has never seen, and takes the
                    mail coach north.
                  </p>
                  <p>
                    By her first morning, every unbroken jar in the shop has been sorted by size,
                    and she didn&rsquo;t do it. The soil in the garden is warm. Then something
                    knee-high and made of moss stands up beside the old well. She names him Bramble.
                  </p>
                  <p>
                    There is no villain here and no battle. A shop gets mended, a village makes room
                    for one more, and a slow, clean romance begins. You don&rsquo;t earn a place.
                    You grow into it.
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={HERBALIST_AMAZON_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Read on Amazon &amp; Kindle Unlimited</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={FREE_STORY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                  >
                    <span>Get a Free Short Story from Any World</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BAR — CONNECT WITH JORY LANE */}
      <section className="bg-gradient-to-b from-[#0E1016] to-[#08090C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#C99E4C]/55 bg-gradient-to-br from-[#1C1710] via-[#13151D] to-[#0D0F14] p-7 sm:p-10 shadow-[0_24px_64px_-24px_rgba(245,196,81,0.22)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Pull Up a Chair &middot; Official Author Links
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Visit Jory&rsquo;s Books &amp; Pick Your Free Short Story
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  Claim a complimentary signed short story from whichever world catches your eye,
                  explore the full reading order across Oakhaven and Amberfall, or check out
                  Hearthquill if you&rsquo;re a fellow indie author formatting your own books.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={FREE_STORY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#F5C451] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_12px_30px_-8px_rgba(245,196,81,0.6)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Claim Your Free Short Story</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Secondary Quick-Links Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/15 bg-[#0A0C10]/85 p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C99E4C]">
                    Direct Reader &amp; Author Links
                  </p>
                  <ul className="mt-3 space-y-3 text-sm">
                    <li>
                      <a
                        href={AUTHOR_WEBSITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5C451] underline decoration-[#F5C451]/40 underline-offset-4 hover:text-[#FAD67A]"
                      >
                        <span>jorysbooks.com</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Reading order, free short stories, shop &amp; reader reviews
                      </p>
                    </li>
                    <li>
                      <a
                        href={HOW_MADE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5E6C4] underline decoration-[#C99E4C]/40 underline-offset-4 hover:text-[#F5C451]"
                      >
                        <span>How the Books Are Made</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Full AI transparency page from Jory&rsquo;s Books
                      </p>
                    </li>
                    <li>
                      <a
                        href={HEARTHQUILL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-[#F5C451]"
                      >
                        <span>Hearthquill (For Indie Authors)</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Print &amp; ebook formatting software &middot; First book free
                      </p>
                    </li>
                  </ul>
                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    <Leaf className="h-3.5 w-3.5 text-[#C99E4C]" aria-hidden="true" />
                    <span>Zero affiliate links &middot; 100% direct to the author</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

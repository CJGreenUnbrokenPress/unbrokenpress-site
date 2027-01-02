/* Copyright (c) 2027 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Flame,
  Globe,
  Guitar,
  Scale,
  Sparkles,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';

interface SpotlightStuartThamanViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const PORTRAIT_URL = '/images/spotlight/stuart-thaman-portrait.jpg';
const BOOK_COVER_URL = '/images/spotlight/stuart-thaman-a-dark-path.jpg';

const FREE_BOOKFUNNEL_URL = 'https://dl.bookfunnel.com/erdrwxtroj';
const AUTHOR_WEBSITE_URL = 'https://www.stuartthamanbooks.com';
const NEF_HOUSE_URL = 'https://www.nefhousepublishing.com';

const AUTHOR_PILLS = [
  'Grimdark LitRPG',
  'Epic Fantasy & Horror',
  'Attorney (KY & NC)',
  'Owner, Nef House Publishing',
  'Metal Guitarist (Arcomplex)',
] as const;

const NOTABLE_SERIES = [
  {
    name: 'Forsaken Talents',
    titles: 'A Dark Path · A Black Soul · A Ruined World',
    tag: 'Grimdark LitRPG',
  },
  {
    name: 'The Goblin Wars',
    titles: 'Siege of Talonrend · Death of a King · Rebirth of a God',
    tag: 'Dark Epic Fantasy',
  },
  {
    name: 'Killstreak',
    titles: 'Respawn · Heavy Armor · Kingsgate',
    tag: 'LitRPG Action',
  },
  {
    name: 'Umbral Blade & Beyond',
    titles: 'Shadowlith · Mournstead · No Throne Awaits the Living',
    tag: 'Dark Fantasy & Cosmic Horror',
  },
] as const;

export const SpotlightStuartThamanView: React.FC<SpotlightStuartThamanViewProps> = ({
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
                Stuart Thaman
              </h1>

              <p className="mt-3 font-display text-xl italic text-[#E5C274] sm:text-2xl">
                International best-selling author of grimdark LitRPG, epic fantasy &amp; horror.
              </p>

              <div
                className="mt-6 h-px w-24 bg-gradient-to-r from-[#F5C451] via-[#C99E4C]/60 to-transparent"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-2xl text-base leading-[1.82] text-[#DDD5C7] sm:text-lg">
                Attorney, metal guitarist, owner of{' '}
                <strong className="font-semibold text-white">Nef House Publishing</strong>, and
                creator of{' '}
                <strong className="font-semibold text-white">
                  <em>Forsaken Talents: A Dark Path</em>
                </strong>
                , <strong className="font-semibold text-white">Stuart Thaman</strong> forges
                relentless dark fantasy and high-stakes LitRPG worlds where ancient powers, brutal
                consequences, and razor-sharp plotting collide.
              </p>

              {/* 3 Crisp Gold / Slate CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={FREE_BOOKFUNNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Claim <em>A Dark Path</em> Free (BookFunnel)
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
                  <span>stuartthamanbooks.com</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={NEF_HOUSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-zinc-200 transition-colors hover:border-[#C99E4C]/60 hover:text-[#F5C451]"
                >
                  <Flame className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                  <span>Nef House Publishing</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Signature Genres
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Grimdark LitRPG &amp; Epic Fantasy
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Featured Free Book
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                    <em>Forsaken Talents: A Dark Path</em>
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Publishing House
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Nef House Publishing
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
                      src={PORTRAIT_URL}
                      alt="Stuart Thaman — International Best-Selling Author portrait"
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
                          Stuart Thaman
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-200">
                          Author of <em>Forsaken Talents</em>
                        </p>
                      </div>
                      <div className="w-12 shrink-0 overflow-hidden rounded border border-[#F5C451]/60 bg-[#090A0D] shadow-lg">
                        <img
                          src={BOOK_COVER_URL}
                          alt="Forsaken Talents: A Dark Path book cover thumbnail"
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
            &ldquo;Now he&rsquo;s building his citadel of darkness and raising an army of the dead
            with a singular goal: revenge. If it means the death of everyone inside Wonder&hellip;
            so be it.&rdquo;
          </blockquote>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99E4C]">
            Forsaken Talents: A Dark Path &middot; Grimdark LitRPG by Stuart Thaman
          </p>
        </div>
      </section>

      {/* 3. CHAPTER I: MEET THE AUTHOR + BEYOND THE KEYBOARD */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main Editorial Feature Column */}
            <article className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter I &middot; The Author Behind the Worlds
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                Classical Philosophy, Trial Law, Heavy Metal &amp; Unforgiving Dark Fantasy
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#DDD5C7]">
                <p>
                  Born and raised in Cincinnati, Ohio, international best-selling author{' '}
                  <strong className="font-semibold text-white">Stuart Thaman</strong> graduated from{' '}
                  <strong className="font-semibold text-white">Hillsdale College</strong> and{' '}
                  <strong className="font-semibold text-white">Chase College of Law</strong> with
                  degrees in politics, German, classical philosophy, and law&mdash;and practices as
                  a licensed attorney in Kentucky and North Carolina.
                </p>
                <p>
                  Beyond his own sprawling bibliography of grimdark LitRPG, epic fantasy, and
                  horror, Stuart owns and runs{' '}
                  <strong className="font-semibold text-white">Nef House Publishing</strong>,
                  championing bold speculative fiction and indie voices across multiple series.
                </p>
                <p>
                  When he isn&rsquo;t writing or building new worlds, Stuart channels the same raw
                  intensity into music as guitarist for the metalcore band{' '}
                  <em className="text-[#F5E6C4]">Arcomplex</em> and as the sole force behind his
                  one-man extreme metal project,{' '}
                  <em className="text-[#F5E6C4]">Saxo Grammaticus</em>.
                </p>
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
                  <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Catalog Highlights &middot; Worlds by Stuart Thaman</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE]">
                  A Deep Catalog Built for Dark Fantasy &amp; LitRPG Fans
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
                    href={FREE_BOOKFUNNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Start Free with A Dark Path</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER II: FEATURED FREE BOOK — FORSAKEN TALENTS: A DARK PATH */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C99E4C]/40 bg-gradient-to-b from-[#151821] via-[#11141B] to-[#0D0F15] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Full Uncropped Book Cover */}
              <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
                <div className="overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-[#090A0D] p-2 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.9)]">
                  <img
                    src={BOOK_COVER_URL}
                    alt="Forsaken Talents: A Dark Path by Stuart Thaman — Official Book Cover"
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
                    Free Reader Gift &middot; Forsaken Talents Book 1
                  </span>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                    Grimdark LitRPG
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  <em>Forsaken Talents: A Dark Path</em>
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#C99E4C]">
                  By Stuart Thaman
                </p>

                {/* Official Blurb Box */}
                <div className="mt-6 space-y-3 rounded-xl border border-[#C99E4C]/30 border-l-2 border-l-[#F5C451] bg-[#0B0D12]/90 p-5 sm:p-6 text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  <p>
                    The Seven Portals to Wonder changed the world. The most advanced AI ever
                    created powered the worlds, bringing infinite possibilities and endless
                    adventure to everyone across the globe. War on Earth practically ceased as most
                    of the planet&rsquo;s population became addicted to the game.
                  </p>
                  <p>
                    Ben Hales was no different. He spent a few years saving enough money to buy
                    lifetime passes for himself and his daughter, Ingrid. Now he has the cash, and
                    Ingrid just turned 16, the minimum age required to play.
                  </p>
                  <p>
                    Not everything&mdash;or everyone&mdash;in Wonder is quite as it seems. Evil
                    lurks both inside and outside the game, and that evil finds Ben all too soon.
                    Ravaged by loss and consumed by hatred, Ben awakens an ancient necromancer and
                    a host of long-forgotten classes. Now he&rsquo;s building his citadel of
                    darkness and raising an army of the dead with a singular goal: revenge. If it
                    means the death of everyone inside Wonder&hellip; so be it.
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={FREE_BOOKFUNNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Get Your FREE Copy on BookFunnel</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={`${AUTHOR_WEBSITE_URL}/books`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white"
                  >
                    <span>Browse Stuart&rsquo;s Full Catalog</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BAR — CONNECT WITH STUART THAMAN */}
      <section className="bg-gradient-to-b from-[#0E1016] to-[#08090C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#C99E4C]/55 bg-gradient-to-br from-[#1C1710] via-[#13151D] to-[#0D0F14] p-7 sm:p-10 shadow-[0_24px_64px_-24px_rgba(245,196,81,0.22)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Step Into the Darkness &middot; Official Author Links
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Start <em>Forsaken Talents: A Dark Path</em> Free Today
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  Claim your complimentary copy directly from Stuart via BookFunnel, explore his
                  full epic fantasy and LitRPG catalog, and check out the indie slate at Nef House
                  Publishing.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={FREE_BOOKFUNNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#F5C451] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_12px_30px_-8px_rgba(245,196,81,0.6)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Get A Dark Path Free (BookFunnel)</span>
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
                        href={FREE_BOOKFUNNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5C451] underline decoration-[#F5C451]/40 underline-offset-4 hover:text-[#FAD67A]"
                      >
                        <span>Claim Forsaken Talents: A Dark Path (Free)</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Direct BookFunnel welcome gift + newsletter updates
                      </p>
                    </li>
                    <li>
                      <a
                        href={AUTHOR_WEBSITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#F5E6C4] underline decoration-[#C99E4C]/40 underline-offset-4 hover:text-[#F5C451]"
                      >
                        <span>stuartthamanbooks.com</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Full bibliography, LitRPG guide &amp; upcoming events
                      </p>
                    </li>
                    <li>
                      <a
                        href={NEF_HOUSE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-[#F5C451]"
                      >
                        <span>nefhousepublishing.com</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-zinc-400">
                        Nef House Publishing &middot; Indie speculative fiction imprint
                      </p>
                    </li>
                  </ul>
                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    <Guitar className="h-3.5 w-3.5 text-[#C99E4C]" aria-hidden="true" />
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

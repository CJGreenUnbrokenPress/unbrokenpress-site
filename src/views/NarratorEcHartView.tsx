/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ExternalLink,
  Headphones,
  Mic,
} from 'lucide-react';
import { FICTION_CATALOG, FictionTitle, ViewId } from '../data/catalogData';
import { AudioSamplePlayer } from '../components/AudioSamplePlayer';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { useLanguageFilter } from '../context/LanguageFilterContext';

interface NarratorEcHartViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook?: (book: FictionTitle) => void;
}

/**
 * Weekend Studio Portrait Drop-In:
 * Drop Eli's approved portrait image into `public/assets/narrators/ec-hart-portrait.jpg`
 * and update `EC_HART_PORTRAIT_URL` below to `'/assets/narrators/ec-hart-portrait.jpg'`.
 */
const EC_HART_PORTRAIT_URL: string | null = null;
const EC_HART_LINKTREE_URL = 'https://linktr.ee/ec.hart.va';
const EC_HART_ACX_URL = 'https://www.acx.com/';

const GENRE_INFLUENCES = [
  'X-Men',
  'Star Wars',
  'Star Trek',
  'Goosebumps',
  'Tolkien',
] as const;

const BEHIND_THE_MIC_MOMENTS = [
  {
    number: 'I',
    bookLabel: 'Unbroken, Uncrowned · Book 1',
    title: 'The Emotional Turning Point',
    body: 'A deeply emotional centerpiece scene that challenged EC Hart to carry both the narrator’s weight and every character’s voice in the room at once—without letting the emotional truth slip for a single beat.',
  },
  {
    number: 'II',
    bookLabel: 'Unbroken, Uncrowned · Book 1',
    title: 'Izzy’s Fire',
    body: 'Bringing to life Izzy’s fierce, symbolic reckoning for her lost little brother—a raw, unforgettable flashpoint where street-smart grit turns into unshakable resolve.',
  },
  {
    number: 'III',
    bookLabel: 'Books 1 & 2 · Unbroken, Uncrowned & Chainbreak',
    title: 'Grok’s Heart & Wit',
    body: 'Flipping the mindless fantasy-orc trope on its head—from Grok’s raw emotional vulnerability with Grimslam in Book 1 (“not used to being treated like a person”) to effortlessly schooling Izzy at the group’s own game in Book 2.',
  },
] as const;

const GOLDEN_RULES = [
  {
    numeral: '01',
    rule: '“Treat the room before the mic.”',
    detail:
      'A quiet, acoustically treated recording space matters far more than expensive equipment. Clean sound starts with the walls around you before you ever upgrade your microphone.',
  },
  {
    numeral: '02',
    rule: '“Swing for the fences.”',
    detail:
      'Stop self-eliminating on auditions. EC Hart specifically browsed ACX looking for “Book Ones” of new series, took a bold swing on The Unbroken Mark, and landed the role.',
  },
] as const;

export const NarratorEcHartView: React.FC<NarratorEcHartViewProps> = ({
  onNavigate,
  onInspectBook,
}) => {
  const { localizeAmazonUrl } = useLanguageFilter();

  const bookOne = useMemo(
    () => FICTION_CATALOG.find((b) => b.id === 'um-book-1'),
    []
  );
  const bookTwo = useMemo(
    () => FICTION_CATALOG.find((b) => b.id === 'um-book-2'),
    []
  );
  const bookThree = useMemo(
    () => FICTION_CATALOG.find((b) => b.id === 'um-book-3'),
    []
  );

  const seriesCredits = useMemo(
    () => [
      {
        id: 'um-book-1',
        book: bookOne,
        bookNumber: 'Book 1 · The Unbroken Mark',
        title: 'Unbroken, Uncrowned',
        statusBadge: 'Live Now',
        statusTone:
          'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
        availability: 'Live on Audible (B0HT4HZW13) · Amazon · Apple Books',
        blurb:
          'Unabridged narration by EC Hart. Enter the Iron Ridge where magic obeys thermodynamics and four outcasts answer an eleven-year-old’s plea.',
        coverUrl:
          bookOne?.imageUrl || '/src/assets/images/cover_unbroken_uncrowned.jpg',
        primaryUrl:
          bookOne?.audibleUrl ||
          'https://www.audible.com/pd/Unbroken-Uncrowned-Book-One-of-THE-UNBROKEN-MARK-Audiobook/B0HT4HZW13',
        primaryLabel: 'Listen on Audible (B0HT4HZW13)',
        amazonUrl: bookOne?.amazonUrl
          ? localizeAmazonUrl(bookOne.amazonUrl)
          : localizeAmazonUrl('https://www.amazon.com/dp/B0HKGK33L7'),
      },
      {
        id: 'um-book-2',
        book: bookTwo,
        bookNumber: 'Book 2 · The Unbroken Mark',
        title: 'Chainbreak',
        statusBadge: 'Live on Audible · 6h 25m',
        statusTone:
          'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
        availability:
          'Live to Order on Audible Now · 6 hrs 25 mins Unabridged · ASIN B0HYL54M27',
        blurb:
          'Trapped beneath a shattered mountain, the Founding Crew holds the drowned shafts—and listeners with sharp ears will catch EC Hart’s tweaked Gollum-inspired vocal cameo.',
        coverUrl: bookTwo?.imageUrl || '/src/assets/images/cover_chainbreak.jpg',
        primaryUrl:
          bookTwo?.audibleUrl || 'https://www.audible.com/pd/B0HYL54M27',
        primaryLabel: 'Listen / Order on Audible (B0HYL54M27)',
        amazonUrl: bookTwo?.amazonUrl
          ? localizeAmazonUrl(bookTwo.amazonUrl)
          : localizeAmazonUrl('https://www.amazon.com/dp/B0HK31VLHQ'),
      },
      {
        id: 'um-book-3',
        book: bookThree,
        bookNumber: 'Book 3 · The Unbroken Mark',
        title: 'The Honest Mark',
        statusBadge: 'Next in Production',
        statusTone: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
        availability: 'Narrated by EC Hart · Next in Production',
        blurb:
          'Six hundred free souls ratify the Charter of Fifty Percent as siege engines gather on the snow-swept slopes above Starview Basin.',
        coverUrl:
          bookThree?.imageUrl || '/src/assets/images/cover_the_honest_mark.jpg',
        primaryUrl: null,
        primaryLabel: null,
        amazonUrl: bookThree?.amazonUrl
          ? localizeAmazonUrl(bookThree.amazonUrl)
          : localizeAmazonUrl('https://www.amazon.com/dp/B0HL3XT8D2'),
      },
    ],
    [bookOne, bookTwo, bookThree, localizeAmazonUrl]
  );

  const scrollToAudioShowcase = () => {
    const el = document.getElementById('ec-hart-audio-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#0B0C0F] text-[#EFE9DC] overflow-x-clip">
      {/* Magazine Running Issue Bar */}
      <div className="border-b border-amber-400/15 bg-[#090A0D]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('fiction')}
            className="inline-flex items-center gap-1.5 font-medium text-zinc-400 transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Fiction &amp; Audiobooks</span>
          </button>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300/90">
            Unbroken Press Editorial · Featured Narrator Profile
          </p>
        </div>
      </div>

      {/* 1. PRESTIGE MAGAZINE MASTHEAD & WEEKEND-READY PORTRAIT FRAME */}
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
                <Mic className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Featured Narrator Spotlight · Voice of The Unbroken Mark</span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.9rem,6.5vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.03em] text-[#FAF6EE]">
                EC Hart
              </h1>

              <p className="mt-3 font-display text-xl italic text-[#E5C274] sm:text-2xl">
                Audiobook Narrator &amp; Voice Actor
              </p>

              <div
                className="mt-6 h-px w-24 bg-gradient-to-r from-[#F5C451] via-[#C99E4C]/60 to-transparent"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-2xl text-base leading-[1.82] text-[#DDD5C7] sm:text-lg">
                From karaoke nights and full-character stand-up recreations to carrying an entire
                mountain of outcasts on ACX, <strong className="font-semibold text-white">EC Hart</strong>{' '}
                brings <em className="text-[#F5E6C4]">The Unbroken Mark</em> by CJ GREEN to life
                with heart, grit, timing, and unmistakable vocal craft.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={EC_HART_LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.55)] transition-colors hover:bg-[#FAD67A]"
                >
                  <span>Visit EC Hart&rsquo;s Linktree</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={scrollToAudioShowcase}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/45 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white cursor-pointer"
                >
                  <Headphones className="h-4 w-4 text-[#F5C451]" aria-hidden="true" />
                  <span>Hear Book 1 Preview ↓</span>
                </button>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Home Turf
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Sci-Fi, Fantasy &amp; Horror
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Series Voice
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    The Unbroken Mark
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Booking &amp; Links
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                    Linktree &amp; ACX Producer
                  </dd>
                </div>
              </dl>
            </div>

            {/* Weekend-Ready Studio Portrait Frame */}
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[400px] lg:ml-auto">
                <div className="relative overflow-hidden rounded-xl border border-[#C99E4C]/50 bg-gradient-to-br from-[#191B23] via-[#101218] to-[#08090C] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                  {/* Inner editorial hairline frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#C99E4C]/30 bg-[#0B0D12]">
                    {EC_HART_PORTRAIT_URL ? (
                      <img
                        src={resolveAssetUrl(EC_HART_PORTRAIT_URL)}
                        alt="EC Hart — Audiobook Narrator & Voice Actor studio portrait"
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-between px-6 py-8 text-center">
                        {/* Subtle radial studio spotlight */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(245,196,81,0.16),rgba(12,13,18,0)_65%)]"
                        />

                        {/* Corner editorial registration ticks */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-[#C99E4C]/60"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#C99E4C]/60"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#C99E4C]/60"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#C99E4C]/60"
                        />

                        <p className="relative z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C99E4C]">
                          Unbroken Press · Audio Desk
                        </p>

                        {/* Monogram / Studio Crest */}
                        <div className="relative z-10 flex flex-col items-center">
                          <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#C99E4C]/55 bg-gradient-to-b from-[#1D1A13] to-[#0D0F14] shadow-[0_0_40px_rgba(245,196,81,0.16)]">
                            <div className="flex h-[126px] w-[126px] flex-col items-center justify-center rounded-full border border-[#F5C451]/25">
                              <Mic
                                className="h-5 w-5 text-[#F5C451]/90"
                                aria-hidden="true"
                              />
                              <span className="mt-1.5 font-display text-4xl font-bold tracking-[0.14em] text-[#FAF6EE]">
                                ECH
                              </span>
                              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-[#C99E4C]">
                                Voice Craft
                              </span>
                            </div>
                          </div>

                          {/* Minimal decorative waveform lines */}
                          <div
                            aria-hidden="true"
                            className="mt-6 flex items-center gap-1.5"
                          >
                            {[12, 24, 18, 32, 20, 38, 22, 30, 16, 26, 12].map(
                              (h, i) => (
                                <span
                                  key={i}
                                  style={{ height: `${h}px` }}
                                  className="w-[3px] rounded-full bg-gradient-to-t from-[#C99E4C]/35 via-[#F5C451]/85 to-[#FAF6EE]/80"
                                />
                              )
                            )}
                          </div>
                        </div>

                        {/* Studio Portrait Coming Soon Plaque */}
                        <div className="relative z-10 w-full border-t border-[#C99E4C]/25 pt-4">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                            EC HART · STUDIO PORTRAIT COMING SOON
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            Voice of <em>The Unbroken Mark</em>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Featured Narrator Spotlight · Unbroken Press Audio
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
            &ldquo;Treat the room before the mic. Stop self-eliminating on auditions—and swing for
            the fences.&rdquo;
          </blockquote>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99E4C]">
            EC Hart · On Audiobook Narration &amp; Stepping Up to the Booth
          </p>
        </div>
      </section>

      {/* 3. CHAPTER I: THE ORIGIN STORY + CHAINBREAK EASTER EGG CALLOUT */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main Editorial Feature Column */}
            <article className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter I · The Origin Story
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                &ldquo;A Performer Looking for a Stage&rdquo;
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#DDD5C7]">
                <p>
                  Long before he ever stepped inside a vocal booth, EC Hart was already a lifelong
                  performer—a karaoke regular (no alcohol required!) and the kind of storyteller who
                  never settled for repeating a stand-up comedian&rsquo;s punchline when he could
                  recreate the entire bit in full character.
                </p>
                <p>
                  What drew him to voice acting was the pure magic of disappearing completely into a
                  role off-camera—building posture, rhythm, humor, and emotional weight strictly
                  through the human voice.
                </p>
                <p>
                  His break began the moment someone overheard his Peter Griffin and Gollum
                  impressions. That spark led straight into audio drama and then onto ACX
                  audiobooks, where he discovered the medium he loves most: one craft that unites
                  acting, pacing, and vocal performance into an immersive world for the listener.
                </p>
              </div>
            </article>

            {/* Magazine Inset Callout: Chainbreak Easter Egg */}
            <aside className="lg:col-span-5 lg:pt-10">
              <div className="rounded-xl border border-[#C99E4C]/45 bg-gradient-to-br from-[#191610] via-[#13161E] to-[#0E1016] p-6 sm:p-7 shadow-[0_18px_48px_-24px_rgba(0,0,0,0.9)]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Listener Easter Egg · Book 2</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE]">
                  Keep Your Ears Sharp in <em>Chainbreak</em>
                </h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#DDD5C7]">
                  Remember the Gollum impression that helped launch EC Hart&rsquo;s voice acting
                  journey? Listen closely during{' '}
                  <strong className="font-semibold text-white">
                    <em>Chainbreak</em>
                  </strong>{' '}
                  (<em>The Unbroken Mark</em>, Book 2) for a tweaked Gollum-inspired vocal cameo
                  tucked right into the performance!
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-emerald-200/95">
                  <span>
                    Status: <strong>Live on Audible · 6 hrs 25 mins Unabridged (B0HYL54M27)</strong>
                  </span>
                  <a
                    href={bookTwo?.audibleUrl || 'https://www.audible.com/pd/B0HYL54M27'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#F5C451] px-3 py-1.5 text-[11px] font-bold text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Listen / Order on Audible (B0HYL54M27)</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER II: GENRE DNA & SIGNATURE VOICES */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter II · Genre DNA &amp; Signature Voices
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                Sci-Fi, Fantasy &amp; Horror Are Home Turf
              </h2>
              <p className="mt-5 text-[16px] leading-[1.82] text-[#DDD5C7]">
                Raised on X-Men, Star Wars, Star Trek, Goosebumps, and Tolkien, EC Hart brings a
                lifelong reader&rsquo;s intuition to speculative fiction. Whether he&rsquo;s
                anchoring high-stakes fantasy, uncanny horror, or sharp character comedy, he knows
                the heartbeat of genre storytelling from the inside out.
              </p>

              {/* Genre DNA Pill Strip */}
              <div className="mt-6 flex flex-wrap gap-2">
                {GENRE_INFLUENCES.map((influence) => (
                  <span
                    key={influence}
                    className="rounded-full border border-[#C99E4C]/35 bg-[#151821] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5E6C4]"
                  >
                    {influence}
                  </span>
                ))}
              </div>
            </div>

            {/* Signature Original Roles */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141720] p-6">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
                    Favorite Original Role · Audio Drama
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#FAF6EE]">
                    Leslie &ldquo;Chuckles&rdquo; Simon
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Valmont: The Black Raven Chronicles
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#DDD5C7]">
                  A standout original audio-drama performance returning when{' '}
                  <strong className="text-white">Season 3 premieres January 1, 2027</strong>.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#C99E4C]/35 bg-[#141720] p-6">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
                    Favorite Original Role · Audiobook
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#FAF6EE]">
                    Izzy
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    The Unbroken Mark by CJ GREEN
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#DDD5C7]">
                  Razor-edged, loyal to the bone, and carrying a fierce fire that anchors the
                  Founding Crew across the Iron Ridge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEHIND THE MIC ON THE UNBROKEN MARK (SPOILER-FREE FEATURE BOX) */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C99E4C]/35 bg-gradient-to-b from-[#151821] via-[#11141B] to-[#0D0F15] p-6 sm:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Spoiler-Free Feature Box · Behind the Mic
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Inside <em>The Unbroken Mark</em> Booth
                </h2>
              </div>
              <span className="inline-flex self-start rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200 sm:self-auto">
                100% Spoiler-Free
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {BEHIND_THE_MIC_MOMENTS.map((moment) => (
                <article
                  key={moment.title}
                  className="flex flex-col rounded-xl border border-white/10 bg-[#0B0D12]/90 p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[#C99E4C]">
                      {moment.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                      {moment.bookLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#FAF6EE]">
                    {moment.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.78] text-[#DDD5C7]">
                    {moment.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TWO GOLDEN RULES FOR ASPIRING VOICE ACTORS (MAGAZINE SIDEBAR CALLOUT) */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Magazine Craft Sidebar · For Aspiring Voice Actors
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                EC Hart&rsquo;s Two Golden Rules
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Practical booth wisdom from an audiobook narrator who built his path one bold audition
              at a time.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {GOLDEN_RULES.map((item) => (
              <div
                key={item.numeral}
                className="relative overflow-hidden rounded-xl border border-[#C99E4C]/40 bg-gradient-to-br from-[#171510] via-[#13161E] to-[#0E1016] p-7 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-3 font-display text-6xl font-bold text-[#C99E4C]/12 select-none"
                >
                  {item.numeral}
                </span>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  Golden Rule {item.numeral}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE] sm:text-[26px]">
                  {item.rule}
                </h3>
                <p className="mt-3.5 text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERIES CREDITS, LIVE AUDIO SHOWCASE & VALMONT CROSS-PROMO */}
      <section
        id="ec-hart-audio-showcase"
        className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                Series Credits &amp; Audio Showcase
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                Listen to EC Hart on <em>The Unbroken Mark</em>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('fiction')}
              className="inline-flex items-center gap-1.5 self-start text-xs font-semibold uppercase tracking-[0.12em] text-[#F5C451] transition-colors hover:text-[#FAD67A] cursor-pointer sm:self-auto"
            >
              <span>Explore Full Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Live Unabridged Book 1 Audio Sample Player */}
          {bookOne?.audioSample && (
            <div className="mt-8">
              <AudioSamplePlayer
                variant="featured"
                linkNarrator={false}
                sample={{
                  ...bookOne.audioSample,
                  title: `${bookOne.title} — ${bookOne.audioSample.title}`,
                  bookTitle: bookOne.title,
                  bookId: bookOne.id,
                  narrator: bookOne.narrator,
                  coverUrl: bookOne.imageUrl,
                  externalUrl: bookOne.audibleUrl,
                  externalLabel: 'Full Audiobook on Audible',
                }}
                onInspectBook={
                  onInspectBook && bookOne ? () => onInspectBook(bookOne) : undefined
                }
                inspectLabel="Look Inside Book 1"
              />
            </div>
          )}

          {/* 3-Book Series Credits Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {seriesCredits.map((credit) => (
              <article
                key={credit.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13161E] p-5 transition-colors hover:border-[#C99E4C]/55"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-20 shrink-0 overflow-hidden rounded-md border border-white/12 bg-[#0B0D12]">
                      <img
                        src={resolveAssetUrl(credit.coverUrl)}
                        alt={`${credit.title} audiobook cover — narrated by EC Hart`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[2/3] h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${credit.statusTone}`}
                      >
                        {credit.statusBadge}
                      </span>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {credit.bookNumber}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold leading-snug text-[#FAF6EE]">
                        {credit.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[#E5C274]">
                    {credit.availability}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#DDD5C7]">
                    {credit.blurb}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  {credit.primaryUrl && credit.primaryLabel ? (
                    <a
                      href={credit.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#F5C451] px-3.5 py-2 text-center text-xs font-bold text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                    >
                      <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{credit.primaryLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={credit.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#C99E4C]/40 bg-[#C99E4C]/12 px-3.5 py-2 text-xs font-semibold text-[#F5E6C4] whitespace-nowrap transition-colors hover:border-[#F5C451] hover:text-white"
                    >
                      <span>Print &amp; Kindle on Amazon</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  {onInspectBook && credit.book && (
                    <button
                      type="button"
                      onClick={() => onInspectBook(credit.book!)}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap transition-colors hover:border-[#C99E4C]/55 hover:text-[#F5C451] cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Look Inside</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Bonus Cross-Promo Spotlight Card: Valmont Season 3 */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#C99E4C]/50 bg-gradient-to-r from-[#1E1418] via-[#151621] to-[#11151E] p-6 sm:p-8 shadow-[0_18px_46px_-20px_rgba(0,0,0,0.85)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                    Bonus Cross-Promo Spotlight · Audio Drama
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-rose-200">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    <span>Premieres January 1, 2027</span>
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#FAF6EE] sm:text-3xl">
                  <em>Valmont: The Black Raven Chronicles</em> — Season 3
                </h3>
                <p className="mt-2.5 text-sm leading-[1.8] text-[#DDD5C7] sm:text-base">
                  Hear EC Hart reprise one of his favorite original roles—
                  <strong className="font-semibold text-white">
                    Leslie &ldquo;Chuckles&rdquo; Simon
                  </strong>
                  —when Season 3 of <em>Valmont: The Black Raven Chronicles</em> premieres on{' '}
                  <strong className="font-semibold text-[#F5C451]">January 1, 2027</strong>. Visit
                  EC Hart&rsquo;s Linktree for direct show links and premiere updates.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={EC_HART_LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#F5C451]/60 bg-[#F5C451]/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6EE] whitespace-nowrap transition-colors hover:bg-[#F5C451] hover:text-[#090A0D]"
                >
                  <span>Follow Premiere via Linktree</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HIRE & FOLLOW EC HART — PROMINENT BOOKING CTA BAR */}
      <section className="bg-gradient-to-b from-[#0E1016] to-[#08090C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#C99E4C]/55 bg-gradient-to-br from-[#1C1710] via-[#13151D] to-[#0D0F14] p-7 sm:p-10 shadow-[0_24px_64px_-24px_rgba(245,196,81,0.22)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Hire &amp; Follow EC Hart · Direct Booking &amp; Socials
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Bring EC Hart Behind the Mic for Your Next Project
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.82] text-[#DDD5C7] sm:text-base">
                  Authors, publishers, and audio-drama producers can connect with EC Hart for
                  audiobook narration, character work, and series bookings directly through his
                  official Linktree or producer profile on ACX.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={EC_HART_LINKTREE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#F5C451] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_12px_30px_-8px_rgba(245,196,81,0.6)] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Visit EC Hart&rsquo;s Linktree (Socials, Credits &amp; Booking)</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Secondary Ghost ACX Producer Note */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/15 bg-[#0A0C10]/85 p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C99E4C]">
                    Authors &amp; Rights Holders on ACX
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#FAF6EE]">
                    On ACX?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#DDD5C7]">
                    Sign in to{' '}
                    <a
                      href={EC_HART_ACX_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#F5C451] underline decoration-[#F5C451]/50 underline-offset-4 hover:text-[#FAD67A]"
                    >
                      acx.com
                    </a>{' '}
                    and search <strong className="text-white">&ldquo;EC Hart&rdquo;</strong> to view
                    his full producer profile and book him for your next audiobook!
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-zinc-400">
                    All direct social channels, audio credits, and booking inquiries are maintained
                    on{' '}
                    <a
                      href={EC_HART_LINKTREE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-amber-200 hover:underline"
                    >
                      linktr.ee/ec.hart.va
                    </a>
                    .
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

/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Feather,
  Heart,
  Headphones,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface AuthorCjGreenViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const AUTHOR_PORTRAIT_PATH = '/src/assets/images/author_cj_green_desert.jpg';

const LIFE_TIMELINE = [
  {
    stage: '01',
    era: 'Early Grit & Showing Up',
    summary:
      'Growing up as a middle child in a large, working-class family that knew financial struggle firsthand—and all before the age of 16, running a neighborhood newspaper route, working the school lunchroom to pay for his own lunch, bussing tables, pulling overnight shifts at Jack in the Box, and running a frozen yogurt shop.',
    takeaway: 'Learned early what honest work feels like—and how much a little kindness means during a long shift.',
  },
  {
    stage: '02',
    era: 'Hospitality, Teams & Training',
    summary:
      'Food service trainer at SeaWorld, working at Domino’s Pizza while attending Pacific Christian College, and leading restaurant teams across several communities—General Manager at Boston Market, plus leadership across Romano’s Macaroni Grill, Cracker Barrel, The Melting Pot, Pepperoni Grill in Oklahoma City, and Old Chicago Pizza.',
    takeaway: 'Learned that taking care of a team—listening, training, and having their backs—builds communities where everyone can breathe.',
  },
  {
    stage: '03',
    era: 'Field Work, Late Nights & 198 National Parks',
    summary:
      'Driving limousines and party buses, serving clients with Ecolab in San Diego, traveling over 50,000 miles across the United States in an RV, and exploring 198 National Park Service sites—seeing firsthand both the quiet challenges people carry and how remarkable everyday people can be.',
    takeaway: 'Saw across back roads, late nights, and wide-open country just how deeply people need connection, nurturing, and support.',
  },
  {
    stage: '04',
    era: 'Certified Teacher, Giving Back & Unbroken Press',
    summary:
      'Navigating personal loss, driven by an insatiable thirst for knowledge and always looking to learn new things—attending Pacific Christian College and the University of Arizona, working professionally for many years, and later returning to school to graduate summa cum laude with a 4.0 GPA from Southern New Hampshire University for his fully certified teaching position—while finding writing as a meaningful form of escapism from the nonstop emotional and mental demands of middle school teaching.',
    takeaway: 'Bringing every lesson from a life of serving people to the classroom, the page, and the neighbors right in front of him.',
  },
] as const;

const PERSONAL_VIRTUES = [
  {
    numeral: '01',
    icon: Sun,
    virtue: 'Shine your light on those around you.',
    reflection:
      'Notice the people sharing the road with you. Encourage them, lift them up, and leave the room a little warmer and brighter than you found it.',
  },
  {
    numeral: '02',
    icon: Compass,
    virtue: 'Control only that which you can control.',
    reflection:
      'Focus your energy on your own effort, choices, and kindness—showing up honestly with the resources you have, and letting go of what lies outside your hands.',
  },
  {
    numeral: '03',
    icon: Heart,
    virtue: 'Be grateful.',
    reflection:
      'Gratitude keeps life grounded. Even in hard seasons, remembering what is good—and who walks beside you—turns ordinary days into something worth cherishing.',
  },
] as const;

const STORY_THREADS: {
  label: string;
  title: string;
  description: string;
  targetView: ViewId;
  ctaLabel: string;
}[] = [
  {
    label: 'Fiction · Working-Class Fantasy',
    title: 'The Unbroken Mark',
    description:
      'Stories about outcasts and craftspeople who choose solidarity over thrones—holding the ceiling for one another when the mountain shakes.',
    targetView: 'fiction',
    ctaLabel: 'Explore The Unbroken Mark',
  },
  {
    label: 'Fiction · Contemporary Techno-Thriller',
    title: 'Port Eylisia',
    description:
      'Ordinary people caught in extraordinary circumstances at sea, learning that courage and community matter far more than comfort or status.',
    targetView: 'port-eylisia',
    ctaLabel: 'Explore Port Eylisia',
  },
  {
    label: 'Fiction · Ledger Fantasy',
    title: 'The Gilded Ledger',
    description:
      'A world where the quiet work of keeping seams intact—and standing by your neighbors—carries more weight than any gilded title.',
    targetView: 'gilded-ledger',
    ctaLabel: 'Explore The Gilded Ledger',
  },
  {
    label: 'Non-Fiction · Human-First Guides',
    title: 'Hey Clanker!',
    description:
      'Honest, unscripted back-and-forth conversations with AI through the lived perspective of a real-life human being—pushing back, questioning, and working together to understand where modern tools genuinely serve everyday people and strengthen our communities.',
    targetView: 'nonfiction',
    ctaLabel: 'Explore Hey Clanker!',
  },
];

export const AuthorCjGreenView: React.FC<AuthorCjGreenViewProps> = ({ onNavigate }) => {
  const portraitSrc = resolveAssetUrl(AUTHOR_PORTRAIT_PATH);

  return (
    <div className="bg-[#0B0C0F] text-[#EFE9DC] overflow-x-clip">
      {/* Running Editorial Bar */}
      <div className="border-b border-amber-400/15 bg-[#090A0D]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 font-medium text-zinc-400 transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span aria-hidden="true">←</span>
            <span>Back to About Unbroken Press</span>
          </button>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300/90">
            Unbroken Press Editorial · Author Spotlight
          </p>
        </div>
      </div>

      {/* 1. WARM SONORAN MASTHEAD & DESERT SUNSET PORTRAIT */}
      <section className="relative overflow-hidden border-b border-amber-400/20 bg-gradient-to-b from-[#11131A] via-[#0C0E13] to-[#0B0C0F] py-14 sm:py-20">
        {/* Subtle desert-sunset amber & slate glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-amber-500/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-slate-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Masthead Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C99E4C]/45 bg-[#C99E4C]/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                <Feather className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Author Spotlight · Founder of Unbroken Press</span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.9rem,6.5vw,5.1rem)] font-bold leading-[0.96] tracking-[-0.03em] text-[#FAF6EE]">
                CJ GREEN
              </h1>

              <p className="mt-3 font-display text-xl italic text-[#E5C274] sm:text-2xl">
                Arizona Educator, Husband, Coach &amp; Storyteller
              </p>

              <div
                className="mt-6 h-px w-24 bg-gradient-to-r from-[#F5C451] via-[#C99E4C]/60 to-transparent"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-2xl text-base leading-[1.85] text-[#DDD5C7] sm:text-lg">
                Writing under the pen name <strong className="font-semibold text-white">CJ GREEN</strong>,
                Cameron is an Arizona certified teacher, coach, husband, proud father and
                grandfather who loves visiting with his kids and enjoying the energy of his
                grandkids, and the founder of Unbroken Press. Whether he is in a classroom, on
                the sidelines, or at the keyboard late in the evening, his goal stays simple: to
                give back, to build things that genuinely help people, and to do the very best he
                can with the resources he has.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('fiction')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] shadow-[0_10px_28px_-8px_rgba(245,196,81,0.45)] transition-colors hover:bg-[#FAD67A] cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Explore His Books</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('vault')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C99E4C]/45 bg-[#151821] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5E6C4] transition-colors hover:border-[#F5C451] hover:text-white cursor-pointer"
                >
                  <span>Visit the Free Reader Vault</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Home
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Phoenix, Arizona
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Calling
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#FAF6EE]">
                    Educator, Coach &amp; Author
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Guiding Thread
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                    Community &amp; the Win-Win-Win
                  </dd>
                </div>
              </dl>
            </div>

            {/* Desert Sunset Portrait Frame */}
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[400px] lg:ml-auto">
                <div className="relative overflow-hidden rounded-2xl border border-[#C99E4C]/55 bg-gradient-to-br from-[#231C14] via-[#151822] to-[#0D1017] p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                  <div className="relative aspect-[900/947] w-full overflow-hidden rounded-xl border border-slate-400/25 bg-[#0B0D12]">
                    <img
                      src={portraitSrc}
                      alt="CJ GREEN smiling at sunset in the Arizona Sonoran desert surrounded by saguaro cacti and mountains"
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  CJ GREEN · Sonoran Desert, Arizona
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PULL-QUOTE BAND */}
      <section className="border-b border-white/10 bg-[#0F1117] py-10 sm:py-12">
        <div className="mx-auto max-w-[900px] px-4 text-center sm:px-6 lg:px-8">
          <div
            className="mx-auto mb-5 h-px w-16 bg-[#C99E4C]/70"
            aria-hidden="true"
          />
          <blockquote className="font-display text-2xl italic leading-[1.45] text-[#FAF6EE] sm:text-3xl">
            &ldquo;Kindness is contagious; when we give more than we take, the whole community wins.&rdquo;
          </blockquote>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99E4C]">
            CJ GREEN · On Community &amp; the Win-Win-Win
          </p>
        </div>
      </section>

      {/* 3. CHAPTER I: THE JOURNEY — LOSS, GIVING BACK & FINDING THE PAGE */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <article className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter I · The Journey
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                From Personal Loss to Giving Back
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#DDD5C7]">
                <p>
                  CJ GREEN did not set out chasing headlines or a literary spotlight. Through
                  personal loss and lived experience, he arrived at a place in life where what
                  mattered most was finding honest, meaningful ways to{' '}
                  <strong className="font-semibold text-white">give back</strong>.
                </p>
                <p>
                  Driven by an{' '}
                  <strong className="font-semibold text-white">
                    insatiable thirst for knowledge—always looking to learn new things
                  </strong>
                  —he attended Pacific Christian College after high school, then the University of
                  Arizona, worked professionally for many years, and later returned to school to
                  earn a second bachelor&rsquo;s degree—graduating{' '}
                  <strong className="font-semibold text-white">
                    <em>summa cum laude</em> with a 4.0 GPA from Southern New Hampshire University
                  </strong>
                  —leading to his fully certified teaching position. Stepping into the classroom and
                  taking on coaching and mentoring roles supporting
                  young people reshaped how he saw community and responsibility. He intentionally
                  chose to teach at a{' '}
                  <strong className="font-semibold text-white">Title I middle school</strong>—serving
                  students with the greatest need at an age widely considered the most challenging to
                  teach. Showing up for those kids every day—listening, encouraging, and helping them
                  discover what they are capable of—became a steady anchor.
                </p>
                <p>
                  Along the way,{' '}
                  <strong className="font-semibold text-white">
                    writing became a deeply meaningful form of escapism from the nonstop emotional
                    and mental demands of being a middle school teacher
                  </strong>
                  . What began as a quiet creative outlet grew into the spark behind{' '}
                  <strong className="font-semibold text-white">Unbroken Press</strong>—and a joyful
                  obsession with building and expanding stories, worlds, and practical resources he
                  truly hopes people will both{' '}
                  <strong className="font-semibold text-white">enjoy and genuinely benefit from</strong>.
                  Every page is shaped by the same quiet promise: to do the very best he can with
                  the resources he has.
                </p>
              </div>
            </article>

            {/* Quiet Side Note Card */}
            <aside className="lg:col-span-5 lg:pt-10">
              <div className="rounded-xl border border-[#C99E4C]/40 bg-gradient-to-br from-[#191610] via-[#13161E] to-[#0E1016] p-6 sm:p-7 shadow-[0_18px_48px_-24px_rgba(0,0,0,0.9)]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Why Unbroken Press Exists</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAF6EE]">
                  Stories to Enjoy. Tools to Use.
                </h3>
                <p className="mt-3 text-sm leading-[1.82] text-[#DDD5C7]">
                  Whether a reader picks up a fantasy novel to unwind after a long week, opens a
                  plainspoken guide to make sense of a fast-changing world, or uses a classroom
                  resource with a student, Cameron&rsquo;s hope is always the same: that you walk
                  away feeling encouraged, respected, and a little better equipped for tomorrow.
                </p>
                <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-400">
                  Built alongside his wife and co-founder, <strong className="text-zinc-200">Sandra Green</strong>,
                  with gratitude for every reader, student, and collaborator along the way.
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER II: A LIFE SPENT SERVING PEOPLE — 4-STAGE VISUAL TIMELINE */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter II · A Life Spent Serving People
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                The Road That Built the Voice
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Every chapter taught him something about the weight people carry, how wonderful
              everyday people can be, and how much we all need connection, nurturing, and
              support—while working to take care of family.
            </p>
          </div>

          <div className="relative mt-10">
            {/* Subtle horizontal connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-6 right-6 top-5 hidden h-px bg-gradient-to-r from-[#C99E4C]/55 via-[#C99E4C]/30 to-[#C99E4C]/55 lg:block"
            />

            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LIFE_TIMELINE.map((stop) => (
                <li
                  key={stop.stage}
                  className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-b from-[#151822] via-[#12141C] to-[#0E1016] p-6 transition-colors hover:border-[#C99E4C]/45"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99E4C]/60 bg-[#18140E] font-mono text-xs font-bold text-[#F5C451] shadow-[0_0_0_4px_#0F1117]">
                        {stop.stage}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C99E4C]">
                        Chapter {stop.stage}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#FAF6EE]">
                      {stop.era}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.78] text-[#DDD5C7]">
                      {stop.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-3.5 text-xs italic leading-relaxed text-[#E5C274]/90">
                    {stop.takeaway}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. CHAPTER III: THREE PERSONAL VIRTUES FOR HAPPINESS */}
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99E4C]">
                Chapter III · A Simple Compass
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                Three Personal Virtues for Happiness
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Three quiet reminders Cameron tries to live by—at home, in the classroom, on the
              field, and in every story he writes.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PERSONAL_VIRTUES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.numeral}
                  className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#C99E4C]/35 bg-gradient-to-b from-[#171612] via-[#13161E] to-[#0E1016] p-7 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.85)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-3 font-display text-6xl font-bold text-[#C99E4C]/12 select-none"
                  >
                    {item.numeral}
                  </span>

                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C99E4C]/40 bg-[#C99E4C]/10 text-[#F5C451]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                      Virtue {item.numeral}
                    </p>

                    <h3 className="mt-2.5 font-display text-2xl font-bold leading-snug text-[#FAF6EE]">
                      {item.virtue}
                    </h3>
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-[1.8] text-[#DDD5C7]">
                    {item.reflection}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CHAPTER IV: CORE THEMES ACROSS FICTION & NONFICTION */}
      <section className="border-b border-white/10 bg-[#0F1117] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
              <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Chapter IV · The Common Thread</span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
              Community First &amp; the Win-Win-Win
            </h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#DDD5C7]">
              Across both his fiction (<em className="text-[#F5E6C4]">The Unbroken Mark</em>,{' '}
              <em className="text-[#F5E6C4]">Port Eylisia</em>, and{' '}
              <em className="text-[#F5E6C4]">The Gilded Ledger</em>) and his nonfiction (
              <em className="text-[#F5E6C4]">Hey Clanker!</em>), one thread runs through everything
              CJ GREEN writes: supporting community and believing in the{' '}
              <strong className="font-semibold text-white">win-win-win</strong>. When we build the
              capacity to give to others and lift up the people around us, everybody rises together.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {STORY_THREADS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13161E] p-6 transition-colors hover:border-[#C99E4C]/50"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C99E4C]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#FAF6EE]">
                    <em>{item.title}</em>
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-[#DDD5C7]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.targetView)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5C451] transition-colors hover:text-[#FAD67A] cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WARM CLOSING & COMPANION SPOTLIGHT */}
      <section className="bg-gradient-to-b from-[#0E1016] to-[#08090C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C99E4C]/45 bg-gradient-to-br from-[#1A1610] via-[#13151D] to-[#0D0F14] p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  Thank You for Stopping By
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
                  Start Wherever You Feel Drawn
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.85] text-[#DDD5C7] sm:text-base">
                  Whether you are looking for a free story to try out in the Reader Vault, a
                  classroom guide for students, or an audiobook to keep you company on a long drive,
                  you are always welcome here.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('vault')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#090A0D] transition-colors hover:bg-[#FAD67A] cursor-pointer"
                  >
                    <span>Browse the Free Vault</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('learning')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF6EE] transition-colors hover:border-[#C99E4C]/55 hover:text-[#F5C451] cursor-pointer"
                  >
                    <span>Unbroken Learning</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/12 bg-[#0A0C10]/85 p-6">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C99E4C]">
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Companion Editorial Spotlight</span>
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#FAF6EE]">
                    Featured Narrator: EC Hart
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#DDD5C7]">
                    Meet the voice actor who brings <em className="text-[#F5E6C4]">The Unbroken Mark</em>{' '}
                    to life on Audible—with behind-the-mic reflections, craft advice, and audio
                    previews.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('narrator-ec-hart')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#F5C451] transition-colors hover:text-[#FAD67A] cursor-pointer"
                  >
                    <span>Read EC Hart&rsquo;s Spotlight</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

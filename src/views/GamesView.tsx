import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Dna,
  ExternalLink,
  Gamepad2,
  Maximize2,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { GameCategory, UNBROKEN_GAMES, UnbrokenGame } from '../data/gamesData';

interface GamesViewProps {
  onLaunchModal: (game: UnbrokenGame) => void;
}

type FilterOption = 'all' | GameCategory;

function getFallbackIcon(gameId: string) {
  if (gameId === 'evo-crush') return Dna;
  if (gameId === 'living-arch') return Shield;
  return Sparkles;
}

function getAccentTextClass(gameId: string) {
  if (gameId === 'evo-crush') return 'text-emerald-400';
  if (gameId === 'living-arch') return 'text-amber-400';
  return 'text-cyan-300';
}

export const GamesView: React.FC<GamesViewProps> = ({ onLaunchModal }) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [failedBanners, setFailedBanners] = useState<Record<string, boolean>>({});

  const edutainmentCount = UNBROKEN_GAMES.filter(
    (g) => g.category === 'Edutainment & Classroom'
  ).length;
  const strategyCount = UNBROKEN_GAMES.filter(
    (g) => g.category === 'Dark Fantasy Strategy'
  ).length;

  const filteredGames =
    activeFilter === 'all'
      ? UNBROKEN_GAMES
      : UNBROKEN_GAMES.filter((g) => g.category === activeFilter);

  const filterTabs: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: 'All Games', count: UNBROKEN_GAMES.length },
    { id: 'Edutainment & Classroom', label: 'Edutainment & Classroom', count: edutainmentCount },
    { id: 'Dark Fantasy Strategy', label: 'Dark Fantasy Strategy', count: strategyCount },
  ];

  return (
    <div className="bg-[#0B0D12] text-zinc-100">
      {/* Studio Header */}
      <section className="border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-300">
            <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>UNBROKEN INTERACTIVE • STUDIO ARCADE</span>
          </div>

          <h1 className="mt-5 w-full text-center font-display text-[clamp(2.25rem,5.6vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Zero Ads. Zero Paywalls.</span>
            <span className="block text-emerald-400">Pure Strategy &amp; STEM Mastery.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-relaxed text-zinc-300 sm:text-lg">
            Three flagship, zero-install browser games crafted by Unbroken Interactive—running instantly on desktop, mobile touch, gamepad controllers, and school Chromebooks.
          </p>

          {/* 3-Tab Filter Bar */}
          <div
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#12151D] p-1.5"
            role="tablist"
            aria-label="Filter games by category"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship 21:9 Widescreen Showcase Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] space-y-10 px-4 sm:px-6 lg:px-8">
          {filteredGames.map((game) => {
            const FallbackIcon = getFallbackIcon(game.id);
            const accentText = getAccentTextClass(game.id);
            const showFallback = Boolean(failedBanners[game.id]);

            return (
              <article
                key={game.id}
                className={`group overflow-hidden rounded-xl border bg-[#12151E] transition-colors ${game.accentBorder}`}
              >
                {/* 21:9 Widescreen Hero Banner Container */}
                <div
                  className={`relative aspect-[21/9] w-full overflow-hidden border-b border-white/10 bg-gradient-to-br ${game.accentGradient}`}
                >
                  {!showFallback ? (
                    <img
                      src={game.bannerUrl}
                      alt={`${game.title} — ${game.subtitle}`}
                      onError={() =>
                        setFailedBanners((prev) => ({ ...prev, [game.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/15 bg-black/35 backdrop-blur-sm sm:h-20 sm:w-20">
                        <FallbackIcon
                          className={`h-8 w-8 sm:h-10 sm:w-10 ${accentText}`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
                        {game.title}
                      </p>
                      <p className={`mt-1 text-xs font-semibold uppercase tracking-widest ${accentText}`}>
                        {game.domainLabel} · {game.category}
                      </p>
                    </div>
                  )}

                  {/* Subtle bottom vignette & domain corner indicator */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#12151E]/85 to-transparent" />
                  <div className="absolute right-3 top-3 rounded-md border border-white/15 bg-black/70 px-3 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-sm sm:right-4 sm:top-4">
                    {game.domainLabel}
                  </div>
                </div>

                {/* Rich Card Body */}
                <div className="p-6 sm:p-8 lg:p-9">
                  {/* Category, Playtime & Audience Metadata Bar */}
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span
                      className={`inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-semibold ${accentText}`}
                    >
                      {game.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-zinc-300">
                      <Clock className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      <span>{game.playtime}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-zinc-300">
                      <Users className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      <span>{game.audienceTag}</span>
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="mt-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                      {game.title}
                    </h2>
                    <p className={`mt-1.5 text-sm font-medium sm:text-base ${accentText}`}>
                      {game.subtitle}
                    </p>
                  </div>

                  {/* Feature Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {game.featurePills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-md border border-white/10 bg-[#191D29] px-3 py-1 text-xs font-medium text-zinc-200"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  {/* Short Description */}
                  <p className="mt-5 max-w-4xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {game.shortDescription}
                  </p>

                  {/* 3 Highlights + Controls Spec */}
                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 lg:grid-cols-12">
                    <ul className="space-y-3 text-sm text-zinc-200 lg:col-span-8">
                      {game.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D1017] p-4 lg:col-span-4">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Controls &amp; Access</span>
                        </p>
                        <p className="mt-2 text-sm font-medium text-zinc-100">
                          {game.controls}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-white/10 pt-3 text-xs text-zinc-400">
                        100% Free Browser Play · Zero Installs · Chromebook &amp; Mobile Friendly
                      </p>
                    </div>
                  </div>

                  {/* Dual Launch Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                    <a
                      href={game.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold whitespace-nowrap transition-colors ${game.buttonClasses}`}
                    >
                      <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                      <span>Play Free at {game.domainLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onLaunchModal(game)}
                      className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 whitespace-nowrap transition-colors hover:border-white/40 hover:bg-white/10 cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      <span>Preview In-Page</span>
                    </button>
                  </div>

                  {/* Connected Unbroken Press Book Cross-Sell Bar */}
                  <div className="mt-5 flex flex-col gap-3 rounded-lg border border-white/10 bg-[#0D1017]/90 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3 sm:items-center">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5">
                        <BookOpen className={`h-4 w-4 ${accentText}`} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                          Connected Unbroken Press Book · {game.companionBook.label}
                        </p>
                        <p className="text-sm font-semibold text-zinc-100">
                          {game.companionBook.title}
                        </p>
                      </div>
                    </div>

                    <a
                      href={game.companionBook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap transition-colors hover:border-white/35 hover:bg-white/10"
                    >
                      <span>View Book on Amazon</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

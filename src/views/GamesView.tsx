/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Dna,
  ExternalLink,
  Gamepad2,
  History,
  KeyRound,
  Maximize2,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trophy,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { GameCategory, UNBROKEN_GAMES, UnbrokenGame } from '../data/gamesData';
import { getHuntEngineForGame, HuntEngineId } from '../data/unbrokenHuntConfig';
import { ThreeDoorsHuntSection } from '../components/ThreeDoorsHuntSection';
import { SanctumTripleKeyArchCrest } from '../components/ForgeIcons';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  COOKIE_CHANGE_EVENT,
  COOKIE_NAMES,
  GameArcadeStats,
  GamePlayerProfile,
  PreferredControls,
  PreferredLaunchMode,
  areFunctionalCookiesAllowed,
  getStringCookie,
  loadGameProfile,
  loadGameStats,
  recordGamePlay,
  saveGamePersonalBest,
  saveGameProfile,
  setStringCookie,
  toggleFavoriteGame,
} from '../utils/cookies';

interface GamesViewProps {
  onLaunchModal: (game: UnbrokenGame) => void;
  onNavigate?: (view: ViewId) => void;
  scrollToKeyPortal?: boolean;
  initialPortalFeedback?: string;
}

type FilterOption = 'all' | GameCategory | 'favorites';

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

function getBestPlaceholder(gameId: string): string {
  if (gameId === 'evo-crush') return 'e.g., 14,500 pts · 3-Star';
  if (gameId === 'living-arch') return 'e.g., Living Arch Win · Turn 10';
  return 'e.g., 9,800 pts · 2-Min Blitz';
}

function loadSavedFilter(): FilterOption {
  const saved = getStringCookie(COOKIE_NAMES.gamesFilter, 'all');
  if (
    saved === 'Edutainment & Classroom' ||
    saved === 'Dark Fantasy Strategy' ||
    saved === 'favorites'
  ) {
    return saved;
  }
  return 'all';
}

export const GamesView: React.FC<GamesViewProps> = ({
  onLaunchModal,
  onNavigate,
  scrollToKeyPortal,
  initialPortalFeedback,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>(() => loadSavedFilter());
  const [failedBanners, setFailedBanners] = useState<Record<string, boolean>>({});
  const [profile, setProfile] = useState<GamePlayerProfile>(() => loadGameProfile());
  const [stats, setStats] = useState<GameArcadeStats>(() => loadGameStats());
  const [cookiesEnabled, setCookiesEnabled] = useState<boolean>(() =>
    areFunctionalCookiesAllowed()
  );
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  // Inline Personal Best editor state per game
  const [editingBestGameId, setEditingBestGameId] = useState<string | null>(null);
  const [bestInput, setBestInput] = useState('');

  // Subtle dismissible Field Clue state per game & Three Doors modal state
  const [openClues, setOpenClues] = useState<Record<string, boolean>>({});
  const [doorsModalOpen, setDoorsModalOpen] = useState(false);
  const [doorsModalEngine, setDoorsModalEngine] = useState<HuntEngineId | 'auto'>('auto');

  useEffect(() => {
    if (!doorsModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDoorsModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [doorsModalOpen]);

  useEffect(() => {
    if (!scrollToKeyPortal) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById('unbroken-key-portal');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [scrollToKeyPortal]);

  useEffect(() => {
    const syncCookies = () => {
      setProfile(loadGameProfile());
      setStats(loadGameStats());
      setCookiesEnabled(areFunctionalCookiesAllowed());
      const nextFilter = loadSavedFilter();
      setActiveFilter(nextFilter);
    };
    window.addEventListener(COOKIE_CHANGE_EVENT, syncCookies);
    return () => window.removeEventListener(COOKIE_CHANGE_EVENT, syncCookies);
  }, []);

  const handleFilterChange = (next: FilterOption) => {
    setActiveFilter(next);
    setStringCookie(COOKIE_NAMES.gamesFilter, next, 180);
  };

  const handleProfileUpdate = (patch: Partial<GamePlayerProfile>) => {
    const updated = saveGameProfile({ ...profile, ...patch });
    setProfile(updated);
    if (areFunctionalCookiesAllowed()) {
      setProfileSavedToast(true);
      window.setTimeout(() => setProfileSavedToast(false), 1800);
    }
  };

  const handleToggleFavorite = (gameId: string) => {
    const updated = toggleFavoriteGame(gameId);
    setStats(updated);
    if (activeFilter === 'favorites' && updated.favorites.length === 0) {
      handleFilterChange('all');
    }
  };

  const handleExternalPlay = (game: UnbrokenGame) => {
    setStats(recordGamePlay(game.id));
  };

  const handleQuickResume = (game: UnbrokenGame) => {
    if (profile.preferredLaunch === 'new-tab') {
      setStats(recordGamePlay(game.id));
      const a = document.createElement('a');
      a.href = game.playUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      onLaunchModal(game);
    }
  };

  const handleOpenBestEditor = (gameId: string) => {
    setEditingBestGameId(gameId);
    setBestInput(stats.personalBests[gameId]?.score || '');
  };

  const handleSaveBest = (e: React.FormEvent, gameId: string) => {
    e.preventDefault();
    setStats(saveGamePersonalBest(gameId, bestInput));
    setEditingBestGameId(null);
  };

  const edutainmentCount = UNBROKEN_GAMES.filter(
    (g) => g.category === 'Edutainment & Classroom'
  ).length;
  const strategyCount = UNBROKEN_GAMES.filter(
    (g) => g.category === 'Dark Fantasy Strategy'
  ).length;
  const favoritesCount = UNBROKEN_GAMES.filter((g) =>
    stats.favorites.includes(g.id)
  ).length;

  const filteredGames =
    activeFilter === 'all'
      ? UNBROKEN_GAMES
      : activeFilter === 'favorites'
        ? UNBROKEN_GAMES.filter((g) => stats.favorites.includes(g.id))
        : UNBROKEN_GAMES.filter((g) => g.category === activeFilter);

  const lastPlayedGame = stats.lastPlayedId
    ? UNBROKEN_GAMES.find((g) => g.id === stats.lastPlayedId) || null
    : null;

  const filterTabs: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: 'All Games', count: UNBROKEN_GAMES.length },
    {
      id: 'Edutainment & Classroom',
      label: 'Edutainment & Classroom',
      count: edutainmentCount,
    },
    {
      id: 'Dark Fantasy Strategy',
      label: 'Dark Fantasy Strategy',
      count: strategyCount,
    },
    ...(favoritesCount > 0
      ? [{ id: 'favorites' as const, label: 'Pinned Favorites', count: favoritesCount }]
      : []),
  ];

  return (
    <div className="bg-[#0B0D12] text-zinc-100">
      {/* Studio Header */}
      <section className="border-b border-white/10 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-300">
            <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unbroken Interactive · Studio Arcade</span>
          </div>

          <h1 className="mt-4 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Zero Ads. Zero Paywalls.</span>
            <span className="block text-emerald-400">Pure Strategy &amp; STEM Mastery.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            Three zero-install browser games running instantly on desktop, mobile touch, gamepads, and school Chromebooks.
          </p>

          {/* Filter Bar + Three Doors Gate Trigger */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#12151D] p-1.5"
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
                    onClick={() => handleFilterChange(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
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

            <button
              type="button"
              onClick={() => {
                setDoorsModalEngine('auto');
                setDoorsModalOpen(true);
              }}
              className="sanctum-trigger-btn inline-flex items-center gap-2 rounded-lg border border-amber-400/45 bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-500 hover:text-zinc-950 cursor-pointer sm:text-sm"
            >
              <SanctumTripleKeyArchCrest className="h-4 w-4" />
              <span>Three Doors Gate</span>
            </button>
          </div>

          {/* Compact Collapsible Arcade Player Pass & Quick Resume */}
          {cookiesEnabled && (
            <div className="mx-auto mt-5 flex max-w-4xl flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {lastPlayedGame && (
                  <button
                    type="button"
                    onClick={() => handleQuickResume(lastPlayedGame)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${lastPlayedGame.buttonClasses}`}
                  >
                    <History className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resume {lastPlayedGame.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}

                <DisclosurePanel
                  label="Arcade Player Pass"
                  badge={profile.initials || 'Cookie Saved'}
                  icon={<UserCheck className="h-3.5 w-3.5 text-emerald-300" />}
                  variant="dark"
                  className="w-full max-w-4xl text-left"
                  triggerClassName="mx-auto"
                >
                  <div className="rounded-xl border border-emerald-500/25 bg-[#12151E] p-4 sm:p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                            Arcade Player Pass
                          </p>
                          {profileSavedToast && (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>Saved</span>
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Save your 3-letter tag, preferred controls, and launch mode locally—no account needed.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <label className="flex items-center gap-2 rounded-md border border-white/10 bg-[#0B0D12] px-2.5 py-1.5">
                          <span className="font-mono text-[11px] text-zinc-400">TAG</span>
                          <input
                            type="text"
                            maxLength={3}
                            value={profile.initials}
                            onChange={(e) =>
                              handleProfileUpdate({
                                initials: e.target.value
                                  .replace(/[^a-zA-Z0-9]/g, '')
                                  .toUpperCase()
                                  .slice(0, 3),
                              })
                            }
                            placeholder="AAA"
                            aria-label="3-letter arcade initials"
                            className="w-11 bg-transparent text-center font-mono text-xs font-bold tracking-widest text-amber-300 placeholder:text-zinc-600 focus:outline-none"
                          />
                        </label>

                        <label className="flex items-center gap-2 rounded-md border border-white/10 bg-[#0B0D12] px-2.5 py-1.5">
                          <span className="text-[11px] text-zinc-400">Controls</span>
                          <select
                            value={profile.preferredControls}
                            onChange={(e) =>
                              handleProfileUpdate({
                                preferredControls: e.target.value as PreferredControls,
                              })
                            }
                            aria-label="Preferred game controls"
                            className="bg-transparent text-xs font-semibold text-zinc-100 focus:outline-none cursor-pointer"
                          >
                            <option value="Auto" className="bg-[#12151E]">Auto</option>
                            <option value="Mouse & Keyboard" className="bg-[#12151E]">Mouse &amp; Keyboard</option>
                            <option value="Mobile Touch" className="bg-[#12151E]">Mobile Touch</option>
                            <option value="Gamepad" className="bg-[#12151E]">Gamepad</option>
                          </select>
                        </label>

                        <label className="flex items-center gap-2 rounded-md border border-white/10 bg-[#0B0D12] px-2.5 py-1.5">
                          <span className="text-[11px] text-zinc-400">Resume In</span>
                          <select
                            value={profile.preferredLaunch}
                            onChange={(e) =>
                              handleProfileUpdate({
                                preferredLaunch: e.target.value as PreferredLaunchMode,
                              })
                            }
                            aria-label="Preferred game launch mode"
                            className="bg-transparent text-xs font-semibold text-zinc-100 focus:outline-none cursor-pointer"
                          >
                            <option value="modal" className="bg-[#12151E]">In-Page Theater</option>
                            <option value="new-tab" className="bg-[#12151E]">Full New Tab</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </div>
                </DisclosurePanel>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Flagship 21:9 Widescreen Showcase Cards */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] space-y-8 px-4 sm:px-6 lg:px-8">
          {filteredGames.map((game) => {
            const FallbackIcon = getFallbackIcon(game.id);
            const accentText = getAccentTextClass(game.id);
            const showFallback = Boolean(failedBanners[game.id]);
            const isFavorite = stats.favorites.includes(game.id);
            const playCount = stats.playCounts[game.id] || 0;
            const personalBest = stats.personalBests[game.id];
            const isEditingBest = editingBestGameId === game.id;

            return (
              <article
                key={game.id}
                className={`group overflow-hidden rounded-xl border bg-[#12151E] transition-colors ${game.accentBorder}`}
              >
                {/* 21:9 Widescreen Hero Banner Container */}
                <div
                  className={`relative aspect-[21/9] w-full overflow-hidden border-b border-white/10 bg-gradient-to-br ${game.accentGradient}`}
                >
                  {/* Persistent themed artwork backdrop while high-res banner decodes (or if fallback triggers) */}
                  <div
                    aria-hidden={!showFallback}
                    className="absolute inset-0 flex h-full w-full flex-col items-center justify-center p-6 text-center"
                  >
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

                  {!showFallback && (
                    <img
                      src={game.bannerUrl}
                      alt={`${game.title} — ${game.subtitle}`}
                      loading="eager"
                      decoding="async"
                      onError={() =>
                        setFailedBanners((prev) => ({ ...prev, [game.id]: true }))
                      }
                      className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#12151E]/85 to-transparent" />

                  {cookiesEnabled && (
                    <button
                      type="button"
                      onClick={() => handleToggleFavorite(game.id)}
                      aria-pressed={isFavorite}
                      aria-label={
                        isFavorite
                          ? `Remove ${game.title} from pinned favorites`
                          : `Pin ${game.title} to favorites`
                      }
                      className={`absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition-colors cursor-pointer sm:left-4 sm:top-4 ${
                        isFavorite
                          ? 'border-amber-400/70 bg-amber-500/90 text-zinc-950'
                          : 'border-white/20 bg-black/65 text-zinc-200 hover:border-amber-400/60 hover:text-amber-200'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${isFavorite ? 'fill-zinc-950' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isFavorite ? 'Pinned' : 'Pin'}</span>
                    </button>
                  )}

                  <div className="absolute right-3 top-3 z-20 rounded-md border border-white/15 bg-black/70 px-3 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-sm sm:right-4 sm:top-4">
                    {game.domainLabel}
                  </div>
                </div>

                {/* Clean Card Body */}
                <div className="p-5 sm:p-7">
                  {/* Max 3 Chips + Optional Play Count */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-semibold ${accentText}`}
                    >
                      {game.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/25 px-2.5 py-0.5 text-zinc-300">
                      <Clock className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                      <span>{game.playtime}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/25 px-2.5 py-0.5 text-zinc-300">
                      <Users className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                      <span>{game.audienceTag}</span>
                    </span>
                    {cookiesEnabled && playCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 tabular-nums">
                        Played {playCount}×
                      </span>
                    )}
                  </div>

                  {/* Title & 1-Sentence Hook */}
                  <div className="mt-3">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {game.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                      {game.subtitle}
                    </p>
                  </div>

                  {/* Primary Launch Actions + Field Clue */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={game.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleExternalPlay(game)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${game.buttonClasses}`}
                    >
                      <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                      <span>Play Free at {game.domainLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onLaunchModal(game)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-100 whitespace-nowrap transition-colors hover:border-white/40 hover:bg-white/10 cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      <span>Preview In-Page</span>
                    </button>

                    <a
                      href={game.companionBook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/12 bg-black/25 px-3.5 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-white/30 hover:text-white transition-colors"
                    >
                      <BookOpen className={`h-3.5 w-3.5 ${accentText}`} aria-hidden="true" />
                      <span>Companion Book</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>

                    {(() => {
                      const linkedEngine = getHuntEngineForGame(game.id);
                      if (!linkedEngine) return null;
                      const isClueOpen = Boolean(openClues[game.id]);
                      return (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenClues((prev) => ({ ...prev, [game.id]: !prev[game.id] }))
                          }
                          aria-expanded={isClueOpen}
                          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:ml-auto ${
                            isClueOpen
                              ? 'border-amber-400/65 bg-amber-500/20 text-amber-200'
                              : 'border-white/15 bg-white/5 text-zinc-300 hover:border-amber-400/45 hover:text-amber-200'
                          }`}
                        >
                          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isClueOpen ? 'Hide Field Clue' : 'Field Clue'}</span>
                        </button>
                      );
                    })()}
                  </div>

                  {/* Dismissible Field Clue Drawer */}
                  {(() => {
                    const linkedEngine = getHuntEngineForGame(game.id);
                    if (!linkedEngine || !openClues[game.id]) return null;
                    return (
                      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-amber-400/35 bg-[#1B150D] px-4 py-3 text-xs text-amber-100 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                          <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                            {linkedEngine.label} · Field Clue
                          </span>
                          <p className="leading-relaxed text-amber-50">{linkedEngine.fieldClue}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setDoorsModalEngine(linkedEngine.id);
                              setDoorsModalOpen(true);
                            }}
                            className="rounded border border-amber-400/50 bg-amber-500/20 px-3 py-1.5 text-[11px] font-bold text-amber-200 hover:bg-amber-500 hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Enter Phrase
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenClues((prev) => ({ ...prev, [game.id]: false }))
                            }
                            aria-label={`Dismiss field clue for ${game.title}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Progressive Disclosure: Full Features, Controls & Personal Best */}
                  <DisclosurePanel
                    label="Gameplay Highlights, Controls & Personal Best"
                    badge={personalBest ? `Best: ${personalBest.score}` : undefined}
                    variant="dark"
                    className="mt-4 border-t border-white/10 pt-4"
                  >
                    <div className="space-y-4 rounded-lg border border-white/10 bg-[#0D1017] p-4 sm:p-5">
                      <p className="text-sm leading-relaxed text-zinc-200">
                        {game.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {game.featurePills.map((pill) => (
                          <span
                            key={pill}
                            className="rounded-md border border-white/10 bg-[#161A26] px-2.5 py-1 text-[11px] font-medium text-zinc-200"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-4 lg:grid-cols-12">
                        <ul className="space-y-2.5 text-xs text-zinc-200 lg:col-span-7 sm:text-sm">
                          {game.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 leading-relaxed">
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-col justify-between gap-3.5 rounded-md border border-white/10 bg-[#12151E] p-3.5 lg:col-span-5">
                          <div>
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Controls &amp; Access</span>
                            </p>
                            <p className="mt-1.5 text-xs font-medium text-zinc-100">
                              {game.controls}
                            </p>
                          </div>

                          {cookiesEnabled && (
                            <div className="border-t border-white/10 pt-3">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>
                                    Personal Best {profile.initials ? `(${profile.initials})` : ''}
                                  </span>
                                </span>
                                {!isEditingBest && (
                                  <button
                                    type="button"
                                    onClick={() => handleOpenBestEditor(game.id)}
                                    className="text-[11px] font-semibold text-zinc-300 underline hover:text-amber-300 cursor-pointer"
                                  >
                                    {personalBest ? 'Update' : '+ Log Best'}
                                  </button>
                                )}
                              </div>

                              {isEditingBest ? (
                                <form
                                  onSubmit={(e) => handleSaveBest(e, game.id)}
                                  className="mt-2 flex items-center gap-1.5"
                                >
                                  <input
                                    type="text"
                                    maxLength={36}
                                    value={bestInput}
                                    onChange={(e) => setBestInput(e.target.value)}
                                    placeholder={getBestPlaceholder(game.id)}
                                    aria-label={`Log personal best for ${game.title}`}
                                    className="min-w-0 flex-1 rounded border border-amber-400/45 bg-[#0D1017] px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                                    autoFocus
                                  />
                                  <button
                                    type="submit"
                                    className="rounded bg-amber-500 px-2.5 py-1.5 text-xs font-bold text-zinc-950 hover:bg-amber-400 cursor-pointer"
                                  >
                                    Save
                                  </button>
                                </form>
                              ) : personalBest ? (
                                <p className="mt-1 font-mono text-xs font-semibold text-amber-200">
                                  {personalBest.score}
                                </p>
                              ) : (
                                <p className="mt-1 text-[11px] text-zinc-500">
                                  No record saved yet—log your high score or campaign win.
                                </p>
                              )}
                            </div>
                          )}

                          <p className="border-t border-white/10 pt-2.5 text-[11px] text-zinc-400">
                            Connected Book: <strong className="text-zinc-200">{game.companionBook.title}</strong>
                          </p>
                        </div>
                      </div>
                    </div>
                  </DisclosurePanel>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Three Doors World Engine Key Phrase Portal (Relocated from Free Vault) */}
      <section className="border-t border-white/10 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ThreeDoorsHuntSection
            onNavigate={onNavigate}
            initialFeedback={initialPortalFeedback}
          />
        </div>
      </section>

      {/* Three Doors Gate Modal */}
      {doorsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Three Doors Key Phrase Gate"
          onClick={() => setDoorsModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDoorsModalOpen(false)}
              aria-label="Close Three Doors Gate"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-[#0B0D12]/90 text-zinc-200 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <ThreeDoorsHuntSection
              defaultEngine={doorsModalEngine}
              compact
              onNavigate={(view) => {
                setDoorsModalOpen(false);
                if (onNavigate) onNavigate(view);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

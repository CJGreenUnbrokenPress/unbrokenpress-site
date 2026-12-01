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

export const GamesView: React.FC<GamesViewProps> = ({ onLaunchModal, onNavigate }) => {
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

          {/* 3-Tab (+ Favorites) Filter Bar + Three Doors Gate Trigger */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div
              className="inline-flex flex-wrap items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#12151D] p-1.5"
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

          {/* Browser-Saved Arcade Player Pass & Quick Resume Bar */}
          {cookiesEnabled && (
            <div className="mx-auto mt-8 max-w-5xl rounded-xl border border-emerald-500/25 bg-[#12151E] p-4 text-left sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                        Arcade Player Pass (Saved via Browser Cookie)
                      </p>
                      {profileSavedToast && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>Saved</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Store your 3-letter arcade tag, favorite games, control setup, and personal bests right in your browser—no account needed.
                    </p>
                  </div>
                </div>

                {/* Compact Controls: Initials + Controls + Launch Mode */}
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

              {/* Quick Resume Last Played Game Strip */}
              {lastPlayedGame && (
                <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-amber-300">
                      <History className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>LAST PLAYED:</span>
                    </span>
                    <span className="font-semibold text-white">{lastPlayedGame.title}</span>
                    {stats.playCounts[lastPlayedGame.id] > 0 && (
                      <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300 tabular-nums">
                        {stats.playCounts[lastPlayedGame.id]}{' '}
                        {stats.playCounts[lastPlayedGame.id] === 1 ? 'session' : 'sessions'}
                      </span>
                    )}
                    {stats.personalBests[lastPlayedGame.id]?.score && (
                      <span className="inline-flex items-center gap-1 rounded border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
                        <Trophy className="h-3 w-3 text-amber-400" aria-hidden="true" />
                        <span>Best: {stats.personalBests[lastPlayedGame.id].score}</span>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickResume(lastPlayedGame)}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${lastPlayedGame.buttonClasses}`}
                  >
                    <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Resume {profile.initials ? `as ${profile.initials}` : 'Last Game'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Flagship 21:9 Widescreen Showcase Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] space-y-10 px-4 sm:px-6 lg:px-8">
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

                  {/* Subtle bottom vignette & corner indicators */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#12151E]/85 to-transparent" />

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
                      className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition-colors cursor-pointer sm:left-4 sm:top-4 ${
                        isFavorite
                          ? 'border-amber-400/70 bg-amber-500/90 text-zinc-950'
                          : 'border-white/20 bg-black/65 text-zinc-200 hover:border-amber-400/60 hover:text-amber-200'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${isFavorite ? 'fill-zinc-950' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isFavorite ? 'Pinned' : 'Pin Favorite'}</span>
                    </button>
                  )}

                  <div className="absolute right-3 top-3 rounded-md border border-white/15 bg-black/70 px-3 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-sm sm:right-4 sm:top-4">
                    {game.domainLabel}
                  </div>
                </div>

                {/* Rich Card Body */}
                <div className="p-6 sm:p-8 lg:p-9">
                  {/* Category, Playtime, Audience & Saved Session Metadata Bar */}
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
                    {cookiesEnabled && playCount > 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 tabular-nums">
                        <History className="h-3 w-3" aria-hidden="true" />
                        <span>Played {playCount}×</span>
                      </span>
                    )}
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

                  {/* 3 Highlights + Controls Spec & Personal Best Tracker */}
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

                    <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#0D1017] p-4 lg:col-span-4">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Controls &amp; Access</span>
                        </p>
                        <p className="mt-2 text-sm font-medium text-zinc-100">
                          {game.controls}
                        </p>
                      </div>

                      {/* Cookie-Backed Personal Best Record */}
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
                                className="min-w-0 flex-1 rounded border border-amber-400/45 bg-[#12151E] px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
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
                            <p className="mt-1.5 font-mono text-xs font-semibold text-amber-200">
                              {personalBest.score}
                            </p>
                          ) : (
                            <p className="mt-1 text-[11px] text-zinc-500">
                              No record saved yet—log your high score or campaign win.
                            </p>
                          )}
                        </div>
                      )}

                      <p className="border-t border-white/10 pt-3 text-xs text-zinc-400">
                        100% Free Browser Play · Zero Installs · Chromebook &amp; Mobile Friendly
                      </p>
                    </div>
                  </div>

                  {/* Dual Launch Actions + Subtle Field Clue Toggle */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                    <a
                      href={game.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleExternalPlay(game)}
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
                          className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:ml-auto ${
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

                  {/* Dismissible Field Clue Drawer for This Game's Primary Engine */}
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

      {/* Three Doors Gate Modal (accessible from the Games landing screen) */}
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

import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Gamepad2, KeyRound, Star, Trophy, X } from 'lucide-react';
import { UnbrokenGame } from '../data/gamesData';
import { getHuntEngineForGame } from '../data/unbrokenHuntConfig';
import {
  COOKIE_CHANGE_EVENT,
  areFunctionalCookiesAllowed,
  loadGameProfile,
  loadGameStats,
  recordGamePlay,
  saveGamePersonalBest,
  toggleFavoriteGame,
} from '../utils/cookies';

interface GameLaunchModalProps {
  game: UnbrokenGame | null;
  onClose: () => void;
  onOpenThreeDoors?: () => void;
}

export const GameLaunchModal: React.FC<GameLaunchModalProps> = ({
  game,
  onClose,
  onOpenThreeDoors,
}) => {
  const [thumbFailed, setThumbFailed] = useState(false);
  const [stats, setStats] = useState(() => loadGameStats());
  const [profile, setProfile] = useState(() => loadGameProfile());
  const [cookiesEnabled, setCookiesEnabled] = useState(() => areFunctionalCookiesAllowed());
  const [editingBest, setEditingBest] = useState(false);
  const [bestInput, setBestInput] = useState('');
  const [savedBestToast, setSavedBestToast] = useState(false);
  const [clueOpen, setClueOpen] = useState(false);

  // Record a play session once whenever a game opens inside the modal
  useEffect(() => {
    setThumbFailed(false);
    setEditingBest(false);
    setSavedBestToast(false);
    setClueOpen(false);
    if (!game) return;
    const updatedStats = recordGamePlay(game.id);
    setStats(updatedStats);
    setProfile(loadGameProfile());
    setCookiesEnabled(areFunctionalCookiesAllowed());
    setBestInput(updatedStats.personalBests[game.id]?.score || '');
  }, [game?.id]);

  useEffect(() => {
    const sync = () => {
      setStats(loadGameStats());
      setProfile(loadGameProfile());
      setCookiesEnabled(areFunctionalCookiesAllowed());
    };
    window.addEventListener(COOKIE_CHANGE_EVENT, sync);
    return () => window.removeEventListener(COOKIE_CHANGE_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!game) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [game, onClose]);

  if (!game) return null;

  const isFavorite = stats.favorites.includes(game.id);
  const personalBest = stats.personalBests[game.id]?.score;
  const linkedEngine = getHuntEngineForGame(game.id);

  const handleSaveBest = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveGamePersonalBest(game.id, bestInput);
    setStats(updated);
    setEditingBest(false);
    setSavedBestToast(true);
    window.setTimeout(() => setSavedBestToast(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/92 text-zinc-100 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${game.title}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0E1015] px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          {!thumbFailed && game.bannerUrl ? (
            <img
              src={game.bannerUrl}
              alt=""
              aria-hidden="true"
              onError={() => setThumbFailed(true)}
              className="hidden h-10 w-24 shrink-0 rounded-sm border border-white/10 bg-[#0A0C11] object-cover sm:block"
            />
          ) : (
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/5 sm:flex">
              <Gamepad2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-400">
              <span>Unbroken Interactive · {game.category}</span>
              {cookiesEnabled && profile.initials && (
                <span className="rounded border border-amber-400/35 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-amber-300">
                  TAG: {profile.initials}
                </span>
              )}
            </div>
            <h2 className="truncate font-display text-base font-semibold text-white sm:text-lg">
              {game.title}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {linkedEngine && (
            <button
              type="button"
              onClick={() => setClueOpen((prev) => !prev)}
              aria-expanded={clueOpen}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                clueOpen
                  ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                  : 'border-white/15 bg-white/5 text-zinc-300 hover:border-amber-400/50 hover:text-amber-200'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Field Clue</span>
            </button>
          )}
          {cookiesEnabled && (
            <button
              type="button"
              onClick={() => setStats(toggleFavoriteGame(game.id))}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Unpin favorite game' : 'Pin favorite game'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                  : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Star
                className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden md:inline">{isFavorite ? 'Pinned' : 'Pin'}</span>
            </button>
          )}
          <a
            href={game.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors ${game.buttonClasses}`}
          >
            <span>Pop Out to Full Tab</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close game window"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Dismissible Field Clue Strip (sits above iframe so gameplay controls & touch targets are never obstructed) */}
      {linkedEngine && clueOpen && (
        <div
          role="region"
          aria-label={`Field clue for ${linkedEngine.label}`}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-400/35 bg-[#1B150D] px-4 py-2.5 text-xs text-amber-100 sm:px-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-amber-400/40 bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
              {linkedEngine.label} · Field Clue
            </span>
            <span className="leading-relaxed text-amber-50">{linkedEngine.fieldClue}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {onOpenThreeDoors && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenThreeDoors();
                }}
                className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500 hover:text-zinc-950 transition-colors cursor-pointer"
              >
                Open Three Doors Gate
              </button>
            )}
            <button
              type="button"
              onClick={() => setClueOpen(false)}
              aria-label="Dismiss field clue"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="relative flex-1 bg-[#090A0D]">
        <iframe
          src={game.playUrl}
          title={game.title}
          className="h-full w-full border-0"
          allow="fullscreen; autoplay; gamepad"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0E1015] px-4 py-2.5 text-xs text-zinc-400 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          {cookiesEnabled && (
            <div className="flex flex-wrap items-center gap-2">
              <Trophy className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              {editingBest ? (
                <form onSubmit={handleSaveBest} className="inline-flex items-center gap-1.5">
                  <input
                    type="text"
                    maxLength={36}
                    value={bestInput}
                    onChange={(e) => setBestInput(e.target.value)}
                    placeholder="Score or turn record..."
                    aria-label="Save personal best score"
                    className="w-40 rounded border border-amber-400/50 bg-[#151822] px-2 py-1 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="rounded bg-amber-500 px-2.5 py-1 text-xs font-bold text-zinc-950 hover:bg-amber-400 cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingBest(false)}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <span className="text-zinc-300">
                    Best:{' '}
                    <strong className="font-mono text-amber-200">
                      {personalBest || 'Not logged'}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setBestInput(personalBest || '');
                      setEditingBest(true);
                    }}
                    className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
                  >
                    {personalBest ? 'Update Best' : '+ Log Best'}
                  </button>
                  {savedBestToast && (
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Saved to browser</span>
                    </span>
                  )}
                </>
              )}
            </div>
          )}
          <span className="hidden text-zinc-500 lg:inline">·</span>
          <span className="hidden lg:inline">
            If your browser restricts embedded frames, click &ldquo;Pop Out to Full Tab&rdquo; to play directly at {game.domainLabel}.
          </span>
        </div>
        <span className="font-mono text-zinc-500">ESC to return</span>
      </div>
    </div>
  );
};

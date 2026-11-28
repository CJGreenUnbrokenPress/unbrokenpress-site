import React, { useEffect, useState } from 'react';
import { ExternalLink, Gamepad2, X } from 'lucide-react';
import { UnbrokenGame } from '../data/gamesData';

interface GameLaunchModalProps {
  game: UnbrokenGame | null;
  onClose: () => void;
}

export const GameLaunchModal: React.FC<GameLaunchModalProps> = ({ game, onClose }) => {
  const [thumbFailed, setThumbFailed] = useState(false);

  useEffect(() => {
    setThumbFailed(false);
  }, [game?.id]);

  useEffect(() => {
    if (!game) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [game, onClose]);

  if (!game) return null;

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
            <p className="text-xs text-emerald-400">
              Unbroken Interactive · {game.category}
            </p>
            <h2 className="truncate font-display text-base font-semibold text-white sm:text-lg">
              {game.title}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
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

      <div className="relative flex-1 bg-[#090A0D]">
        <iframe
          src={game.playUrl}
          title={game.title}
          className="h-full w-full border-0"
          allow="fullscreen; autoplay; gamepad"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0E1015] px-4 py-2.5 text-xs text-zinc-400 sm:px-6">
        <span>
          If your browser restricts embedded frames, click &ldquo;Pop Out to Full Tab&rdquo; above to play directly at {game.domainLabel}.
        </span>
        <span className="font-mono text-zinc-500">ESC to return</span>
      </div>
    </div>
  );
};

/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import {
  ExternalLink,
  Headphones,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  X,
} from 'lucide-react';
import { formatAudioTime, useAudioPreview } from '../context/AudioPreviewContext';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { renderTextWithEcHartLinks } from './EcHartLink';

interface FloatingAudioMiniPlayerProps {
  onOpenBook?: (bookId: string) => void;
}

export const FloatingAudioMiniPlayer: React.FC<FloatingAudioMiniPlayerProps> = ({
  onOpenBook,
}) => {
  const {
    activeSample,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    playbackRate,
    miniPlayerDismissed,
    toggleSample,
    seek,
    skipBy,
    cyclePlaybackRate,
    dismissMiniPlayer,
  } = useAudioPreview();

  if (!activeSample || miniPlayerDismissed) return null;

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const totalDisplay = duration > 0 ? formatAudioTime(duration) : activeSample.durationHint || '--:--';
  const coverSrc = resolveAssetUrl(activeSample.coverUrl);

  return (
    <aside
      aria-label="Audiobook preview mini-player"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-amber-500/35 bg-[#0C0E14]/96 text-zinc-100 shadow-[0_-10px_32px_rgba(0,0,0,0.65)] backdrop-blur-md"
    >
      {/* Slim Interactive Progress Edge */}
      <div className="relative h-1 w-full bg-zinc-800">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-[#F5C451] transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration > 0 ? duration : 100}
          step={0.5}
          value={duration > 0 ? currentTime : 0}
          onChange={(e) => seek(Number(e.target.value))}
          disabled={duration <= 0}
          aria-label="Seek audiobook preview"
          aria-valuetext={`${formatAudioTime(currentTime)} of ${totalDisplay}`}
          className="absolute -top-2 inset-x-0 h-5 w-full cursor-pointer opacity-0"
        />
      </div>

      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-3 py-2.5 sm:px-6">
        {/* Track Identity */}
        <div className="flex min-w-0 items-center gap-3">
          {coverSrc ? (
            <img
              src={coverSrc}
              alt={activeSample.bookTitle || activeSample.title}
              className="hidden h-10 w-7 shrink-0 rounded border border-amber-400/35 object-cover sm:block"
            />
          ) : (
            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-amber-400/35 bg-amber-500/12 text-amber-300 sm:flex">
              <Headphones className="h-4 w-4" aria-hidden="true" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate font-display text-xs font-semibold text-white sm:text-sm">
                {activeSample.title}
              </p>
              {isPlaying && (
                <span className="hidden items-end gap-0.5 h-3 sm:inline-flex" aria-hidden="true">
                  <span className="w-0.5 h-2 bg-amber-400 rounded-full motion-safe:animate-pulse" />
                  <span className="w-0.5 h-3 bg-[#F5C451] rounded-full motion-safe:animate-pulse" />
                  <span className="w-0.5 h-1.5 bg-amber-400 rounded-full motion-safe:animate-pulse" />
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] tabular-nums text-zinc-400">
              <span className="text-amber-300">
                {formatAudioTime(currentTime)} / {totalDisplay}
              </span>
              {activeSample.narrator && (
                <span className="hidden truncate sm:inline">
                  · Narrated by {renderTextWithEcHartLinks(activeSample.narrator)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Transport & Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => skipBy(-15)}
            aria-label="Rewind 15 seconds"
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer sm:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => toggleSample(activeSample)}
            aria-label={isPlaying ? 'Pause audiobook preview' : 'Play audiobook preview'}
            className="inline-flex h-9 min-w-[40px] items-center justify-center gap-1.5 rounded-md bg-[#F5C451] px-3 text-xs font-bold text-[#060709] hover:bg-[#F7CF6B] cursor-pointer"
          >
            {isBuffering ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => skipBy(15)}
            aria-label="Skip forward 15 seconds"
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer sm:inline-flex"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={cyclePlaybackRate}
            aria-label={`Playback speed ${playbackRate}x`}
            className="inline-flex h-9 min-w-[40px] items-center justify-center rounded-md border border-white/12 bg-white/[0.04] px-2 font-mono text-[11px] font-semibold tabular-nums text-amber-200 hover:border-amber-400/50 cursor-pointer"
          >
            {playbackRate}×
          </button>

          {activeSample.bookId && onOpenBook && (
            <button
              type="button"
              onClick={() => onOpenBook(activeSample.bookId!)}
              className="hidden h-9 items-center rounded-md border border-white/15 bg-white/5 px-2.5 text-[11px] font-semibold text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer md:inline-flex"
            >
              Look Inside
            </button>
          )}

          {activeSample.externalUrl && (
            <a
              href={activeSample.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1 rounded-md border border-amber-400/45 bg-amber-500/12 px-2.5 text-[11px] font-semibold text-[#F5C451] hover:bg-amber-500/22 sm:inline-flex"
            >
              <span>Audible</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={dismissMiniPlayer}
            aria-label="Close audio mini-player"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/12 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
};

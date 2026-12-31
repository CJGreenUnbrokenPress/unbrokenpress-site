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
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AudioSampleMeta,
  formatAudioTime,
  useAudioPreview,
} from '../context/AudioPreviewContext';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { renderTextWithEcHartLinks } from './EcHartLink';

export type { AudioSampleMeta };

interface AudioSamplePlayerProps {
  sample: AudioSampleMeta;
  variant?: 'featured' | 'embedded';
  onInspectBook?: () => void;
  inspectLabel?: string;
  linkNarrator?: boolean;
  className?: string;
}

export const AudioSamplePlayer: React.FC<AudioSamplePlayerProps> = ({
  sample,
  variant = 'embedded',
  onInspectBook,
  inspectLabel = 'Open Book Details',
  linkNarrator = true,
  className = '',
}) => {
  const {
    activeSample,
    isPlaying: ctxIsPlaying,
    isBuffering: ctxIsBuffering,
    currentTime: ctxCurrentTime,
    duration: ctxDuration,
    playbackRate,
    isMuted,
    volume,
    errorMessage: ctxError,
    toggleSample,
    seek,
    skipBy,
    cyclePlaybackRate,
    toggleMute,
    setVolume,
  } = useAudioPreview();

  const resolvedSrc = resolveAssetUrl(sample.url) || sample.url;
  const activeSrc = activeSample ? resolveAssetUrl(activeSample.url) || activeSample.url : '';
  const isCurrentTrack = activeSrc === resolvedSrc;

  const isPlaying = isCurrentTrack && ctxIsPlaying;
  const isBuffering = isCurrentTrack && ctxIsBuffering;
  const currentTime = isCurrentTrack ? ctxCurrentTime : 0;
  const duration = isCurrentTrack ? ctxDuration : 0;
  const errorMessage = isCurrentTrack ? ctxError : null;

  const resolvedCover = resolveAssetUrl(sample.coverUrl);
  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const totalDisplay = duration > 0 ? formatAudioTime(duration) : sample.durationHint || '--:--';
  const isFeatured = variant === 'featured';

  return (
    <div
      className={`rounded-xl border border-amber-500/30 bg-gradient-to-br from-[#161922] via-[#101319] to-[#0B0D12] text-zinc-100 shadow-lg ${
        isFeatured ? 'p-5 sm:p-6' : 'p-4 sm:p-5'
      } ${className}`}
      aria-label={`Audiobook preview player: ${sample.title}`}
    >
      {/* Top Metadata Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5 min-w-0">
          {isFeatured && resolvedCover ? (
            <div className="hidden sm:block h-20 w-14 shrink-0 overflow-hidden rounded border border-amber-400/35 bg-[#0A0C10]">
              <img
                src={resolvedCover}
                alt={sample.bookTitle || sample.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/12 text-amber-300">
              <Headphones className="h-5 w-5" aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                {sample.chapterLabel || 'Unabridged Audio Preview'}
              </span>
              {sample.narrator && (
                <>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-xs text-zinc-300">
                    Narrated by{' '}
                    {linkNarrator
                      ? renderTextWithEcHartLinks(sample.narrator)
                      : sample.narrator}
                  </span>
                </>
              )}
              {isPlaying && (
                <span
                  aria-live="polite"
                  className="inline-flex items-end gap-0.5 h-3 px-1.5"
                  title="Playing audio preview"
                >
                  <span className="w-0.5 h-2 bg-amber-400 rounded-full motion-safe:animate-pulse" />
                  <span className="w-0.5 h-3 bg-[#F5C451] rounded-full motion-safe:animate-pulse" />
                  <span className="w-0.5 h-1.5 bg-amber-400 rounded-full motion-safe:animate-pulse" />
                </span>
              )}
            </div>

            <h3
              className={`mt-1 font-display font-semibold text-white ${
                isFeatured ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {sample.title}
            </h3>

            {sample.note && (
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {linkNarrator ? renderTextWithEcHartLinks(sample.note) : sample.note}
              </p>
            )}
          </div>
        </div>

        {/* External & Book Action Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onInspectBook && (
            <button
              type="button"
              onClick={onInspectBook}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap hover:border-amber-400/50 hover:text-amber-200 transition-colors cursor-pointer"
            >
              <span>{inspectLabel}</span>
            </button>
          )}
          {sample.externalUrl && (
            <a
              href={sample.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/12 px-3 py-2 text-xs font-semibold text-[#F5C451] whitespace-nowrap hover:bg-amber-500/22 transition-colors"
            >
              <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{sample.externalLabel || 'Full Audiobook on Audible'}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Transport & Scrubber Bar */}
      <div className="mt-4 rounded-lg border border-white/10 bg-[#0A0C10]/90 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          {/* Primary Playback Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => isCurrentTrack && skipBy(-15)}
              disabled={!isCurrentTrack}
              aria-label="Rewind 15 seconds"
              title="Rewind 15 seconds"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-white/[0.03] text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-amber-400 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">-15s</span>
            </button>

            <button
              type="button"
              onClick={() => toggleSample(sample)}
              aria-label={isPlaying ? 'Pause audiobook preview' : 'Play audiobook preview'}
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 text-xs font-bold text-[#060709] hover:bg-[#F7CF6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451] transition-colors cursor-pointer"
            >
              {isBuffering ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : isPlaying ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              )}
              <span>{isBuffering ? 'Loading' : isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => isCurrentTrack && skipBy(15)}
              disabled={!isCurrentTrack}
              aria-label="Skip forward 15 seconds"
              title="Forward 15 seconds"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-white/[0.03] text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-amber-400 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">+15s</span>
            </button>
          </div>

          {/* Interactive Timeline Scrubber */}
          <div className="flex-1 min-w-0">
            <div className="relative flex items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-zinc-800"
              >
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-[#F5C451] transition-[width] duration-100"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 100}
                step={0.5}
                value={duration > 0 ? currentTime : 0}
                onChange={(e) => seek(Number(e.target.value))}
                disabled={!isCurrentTrack || duration <= 0}
                aria-label="Seek audiobook preview"
                aria-valuetext={`${formatAudioTime(currentTime)} of ${totalDisplay}`}
                className="relative z-10 h-6 w-full cursor-pointer appearance-none bg-transparent accent-[#F5C451] disabled:cursor-not-allowed"
              />
            </div>

            <div className="mt-0.5 flex items-center justify-between font-mono text-[11px] tabular-nums text-zinc-400">
              <span className="text-zinc-200">{formatAudioTime(currentTime)}</span>
              <span className="hidden sm:inline text-[10px] text-zinc-500">
                Keep listening while browsing · ±15s Skip
              </span>
              <span>{totalDisplay}</span>
            </div>
          </div>

          {/* Speed & Volume Controls */}
          <div className="flex items-center justify-between gap-2 sm:justify-end shrink-0 border-t border-white/8 pt-2.5 sm:border-t-0 sm:pt-0">
            <button
              type="button"
              onClick={cyclePlaybackRate}
              aria-label={`Playback speed ${playbackRate}x. Click to change speed.`}
              title="Change playback speed"
              className="inline-flex h-9 min-w-[46px] items-center justify-center rounded-md border border-white/12 bg-white/[0.04] px-2.5 font-mono text-xs font-semibold tabular-nums text-amber-200 hover:border-amber-400/50 hover:bg-amber-500/12 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors cursor-pointer"
            >
              {playbackRate}×
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] text-zinc-300 hover:border-amber-400/50 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Audio volume"
                className="w-16 sm:w-20 cursor-pointer accent-[#F5C451]"
              />
            </div>
          </div>
        </div>

        {errorMessage && (
          <p role="alert" className="mt-2.5 text-xs text-rose-300">
            {errorMessage}
          </p>
        )}

        {sample.isbn && (
          <p className="mt-2.5 border-t border-white/8 pt-2 font-mono text-[10px] tabular-nums text-zinc-500">
            Audiobook ISBN {sample.isbn} · Plays smoothly while you explore the rest of the catalog.
          </p>
        )}
      </div>
    </div>
  );
};

/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

export interface AudioSampleMeta {
  url: string;
  title: string;
  chapterLabel?: string;
  bookTitle?: string;
  bookId?: string;
  narrator?: string;
  durationHint?: string;
  note?: string;
  isbn?: string;
  coverUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const PLAYBACK_RATES = [1, 1.25, 1.5, 2] as const;
export type PlaybackRate = (typeof PLAYBACK_RATES)[number];

interface AudioPreviewContextValue {
  activeSample: AudioSampleMeta | null;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  playbackRate: PlaybackRate;
  isMuted: boolean;
  volume: number;
  errorMessage: string | null;
  miniPlayerDismissed: boolean;
  isMiniPlayerVisible: boolean;
  playSample: (sample: AudioSampleMeta) => Promise<void>;
  toggleSample: (sample: AudioSampleMeta) => Promise<void>;
  pause: () => void;
  seek: (seconds: number) => void;
  skipBy: (deltaSeconds: number) => void;
  cyclePlaybackRate: () => void;
  toggleMute: () => void;
  setVolume: (vol: number) => void;
  dismissMiniPlayer: () => void;
}

const AudioPreviewContext = createContext<AudioPreviewContextValue | null>(null);

export const AudioPreviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [activeSample, setActiveSample] = useState<AudioSampleMeta | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [miniPlayerDismissed, setMiniPlayerDismissed] = useState(true);

  const activeUrl = activeSample ? resolveAssetUrl(activeSample.url) || activeSample.url : '';
  const isMiniPlayerVisible = Boolean(activeSample && !miniPlayerDismissed);

  useEffect(() => {
    if (isMiniPlayerVisible) {
      document.body.dataset.audioMiniOpen = 'true';
    } else {
      delete document.body.dataset.audioMiniOpen;
    }
    return () => {
      delete document.body.dataset.audioMiniOpen;
    };
  }, [isMiniPlayerVisible]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
    audio.volume = volume;
  }, [isMuted, volume]);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setErrorMessage(null);
    setMiniPlayerDismissed(false);
    try {
      setIsBuffering(true);
      await audio.play();
      setIsPlaying(true);
      setIsBuffering(false);
    } catch {
      setIsPlaying(false);
      setIsBuffering(false);
      setErrorMessage('Audio playback was blocked or interrupted. Press Play to retry.');
    }
  }, []);

  const playSample = useCallback(
    async (sample: AudioSampleMeta) => {
      const audio = audioRef.current;
      if (!audio) return;
      const nextUrl = resolveAssetUrl(sample.url) || sample.url;
      setErrorMessage(null);
      setMiniPlayerDismissed(false);

      if (activeUrl !== nextUrl) {
        setActiveSample(sample);
        setCurrentTime(0);
        setDuration(0);
        audio.src = nextUrl;
        audio.load();
        audio.playbackRate = playbackRate;
        audio.muted = isMuted;
        audio.volume = volume;
      } else {
        setActiveSample(sample);
      }

      await startPlayback();
    },
    [activeUrl, isMuted, playbackRate, startPlayback, volume]
  );

  const toggleSample = useCallback(
    async (sample: AudioSampleMeta) => {
      const audio = audioRef.current;
      if (!audio) return;
      const nextUrl = resolveAssetUrl(sample.url) || sample.url;

      if (activeUrl === nextUrl && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
        setIsBuffering(false);
        return;
      }

      await playSample(sample);
    },
    [activeUrl, playSample]
  );

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
    setIsBuffering(false);
  }, []);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    const clamped = Math.max(0, Math.min(audio.duration || seconds, seconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const skipBy = useCallback(
    (deltaSeconds: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const maxTime = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
      const next = Math.max(0, Math.min(maxTime || Infinity, audio.currentTime + deltaSeconds));
      audio.currentTime = next;
      setCurrentTime(next);
    },
    [duration]
  );

  const cyclePlaybackRate = useCallback(() => {
    setPlaybackRate((prev) => {
      const idx = PLAYBACK_RATES.indexOf(prev);
      return PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
    });
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      if (prev && volume === 0) {
        setVolumeState(0.8);
      }
      return !prev;
    });
  }, [volume]);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (clamped > 0) setIsMuted(false);
  }, []);

  const dismissMiniPlayer = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    setIsPlaying(false);
    setIsBuffering(false);
    setMiniPlayerDismissed(true);
  }, []);

  // Allow standalone wings (e.g. /ducks) to pause audio cleanly
  useEffect(() => {
    const handleForcePause = () => {
      dismissMiniPlayer();
    };
    window.addEventListener('unbroken:pause-audio', handleForcePause);
    return () => window.removeEventListener('unbroken:pause-audio', handleForcePause);
  }, [dismissMiniPlayer]);

  // OS lock-screen, headset, and car stereo controls via MediaSession API
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !activeSample) {
      return;
    }
    const ms = navigator.mediaSession;
    const artworkSrc = resolveAssetUrl(activeSample.coverUrl);
    try {
      ms.metadata = new MediaMetadata({
        title: activeSample.title,
        artist: activeSample.narrator
          ? `CJ Green · Narrated by ${activeSample.narrator}`
          : 'CJ Green · Unbroken Press',
        album: activeSample.bookTitle || 'Unbroken Press Audiobook Preview',
        artwork: artworkSrc
          ? [{ src: artworkSrc, sizes: '512x512', type: 'image/jpeg' }]
          : [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
      });
      ms.playbackState = isPlaying ? 'playing' : 'paused';
      ms.setActionHandler('play', () => {
        void startPlayback();
      });
      ms.setActionHandler('pause', () => pause());
      ms.setActionHandler('seekbackward', (details) => {
        skipBy(-(details.seekOffset || 15));
      });
      ms.setActionHandler('seekforward', (details) => {
        skipBy(details.seekOffset || 15);
      });
      ms.setActionHandler('seekto', (details) => {
        if (typeof details.seekTime === 'number') seek(details.seekTime);
      });
    } catch {
      // Ignore MediaSession errors on older browsers
    }
  }, [activeSample, isPlaying, pause, seek, skipBy, startPlayback]);

  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !('mediaSession' in navigator) ||
      typeof navigator.mediaSession.setPositionState !== 'function' ||
      !activeSample ||
      !Number.isFinite(duration) ||
      duration <= 0
    ) {
      return;
    }
    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate,
        position: Math.min(currentTime, duration),
      });
    } catch {
      // Ignore position state sync errors
    }
  }, [activeSample, currentTime, duration, playbackRate]);

  return (
    <AudioPreviewContext.Provider
      value={{
        activeSample,
        isPlaying,
        isBuffering,
        currentTime,
        duration,
        playbackRate,
        isMuted,
        volume,
        errorMessage,
        miniPlayerDismissed,
        isMiniPlayerVisible,
        playSample,
        toggleSample,
        pause,
        seek,
        skipBy,
        cyclePlaybackRate,
        toggleMute,
        setVolume,
        dismissMiniPlayer,
      }}
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onPlaying={() => {
          setIsPlaying(true);
          setIsBuffering(false);
        }}
        onPause={() => {
          setIsPlaying(false);
          setIsBuffering(false);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setIsBuffering(false);
        }}
        onError={() => {
          setIsPlaying(false);
          setIsBuffering(false);
          setErrorMessage('Unable to load the audio preview right now. Please try again.');
        }}
      />
      {children}
    </AudioPreviewContext.Provider>
  );
};

export function useAudioPreview(): AudioPreviewContextValue {
  const ctx = useContext(AudioPreviewContext);
  if (!ctx) {
    throw new Error('useAudioPreview must be used within an AudioPreviewProvider');
  }
  return ctx;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

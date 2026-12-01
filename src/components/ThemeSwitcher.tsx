/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Flame,
  Moon,
  Palette,
  Smile,
  Snowflake,
  Sparkles,
  Sun,
  Wind,
  Zap,
} from 'lucide-react';
import { ColorMode, isChristmasDefaultWindow } from '../utils/cookies';

interface ThemeOption {
  id: ColorMode;
  label: string;
  shortLabel: string;
  description: string;
  swatchStyle: React.CSSProperties;
}

const IS_CHRISTMAS_DEFAULT = isChristmasDefaultWindow();

const CHRISTMAS_OPTION: ThemeOption = {
  id: 'christmas',
  label: 'Christmas Mode',
  shortLabel: 'Christmas',
  description: IS_CHRISTMAS_DEFAULT
    ? 'Holiday default — evergreen pine, string lights, snowfall & bells'
    : 'Evergreen pine, twinkling string lights, snowfall & bells',
  swatchStyle: {
    background: 'linear-gradient(135deg, #0D3B26 32%, #DC2626 66%, #FACC15 100%)',
  },
};

const UNBROKEN_OPTION: ThemeOption = {
  id: 'unbroken',
  label: 'Unbroken Mode',
  shortLabel: 'Unbroken',
  description: IS_CHRISTMAS_DEFAULT
    ? 'Underground mine, cave sounds, lamp & pickaxe'
    : 'Default underground mine, cave sounds, lamp & pickaxe',
  swatchStyle: {
    background: 'linear-gradient(135deg, #0D0F12 45%, #78502A 72%, #F5B841 100%)',
  },
};

export const COLOR_MODE_OPTIONS: ThemeOption[] = [
  ...(IS_CHRISTMAS_DEFAULT ? [CHRISTMAS_OPTION, UNBROKEN_OPTION] : [UNBROKEN_OPTION]),
  {
    id: 'dark',
    label: 'Obsidian Dark',
    shortLabel: 'Dark',
    description: 'Classic dark forge obsidian & burnished gold',
    swatchStyle: {
      background: 'linear-gradient(135deg, #0C0D10 52%, #E5A13B 52%)',
    },
  },
  {
    id: 'light',
    label: 'Archivist Light',
    shortLabel: 'Light',
    description: 'Crisp warm paper canvas & deep editorial ink',
    swatchStyle: {
      background: 'linear-gradient(135deg, #F8F6F1 52%, #0F1E3A 52%)',
    },
  },
  {
    id: 'synthwave',
    label: 'Synthwave Neon',
    shortLabel: 'Synthwave',
    description: 'Midnight indigo, electric cyan & arcade magenta',
    swatchStyle: {
      background: 'linear-gradient(135deg, #0B0D2B 35%, #00F0FF 68%, #FF2E93 100%)',
    },
  },
  {
    id: 'psychedelic',
    label: 'Psychedelic',
    shortLabel: 'Psychedelic',
    description: 'Shifting rainbow prism & liquid chromatic aura',
    swatchStyle: {
      background:
        'conic-gradient(from 0deg, #FF0080, #FFAE00, #39FF14, #00F0FF, #9D00FF, #FF0080)',
    },
  },
  {
    id: 'silly',
    label: 'Silly Mode',
    shortLabel: 'Silly',
    description: 'Squeaky rubber duck toys, bouncy cards & silly pops',
    swatchStyle: {
      background: 'linear-gradient(135deg, #FACC15 45%, #FB7185 45%, #38BDF8 100%)',
    },
  },
  {
    id: 'dust',
    label: 'Desert Dust',
    shortLabel: 'Dust',
    description: 'Phoenix breeze, sand-shifted words & piling dunes',
    swatchStyle: {
      background: 'linear-gradient(135deg, #2A1910 35%, #D98A43 70%, #F7D394 100%)',
    },
  },
  ...(!IS_CHRISTMAS_DEFAULT ? [CHRISTMAS_OPTION] : []),
];

function ModeIcon({ mode, className = 'h-3.5 w-3.5' }: { mode: ColorMode; className?: string }) {
  switch (mode) {
    case 'light':
      return <Sun className={className} aria-hidden="true" />;
    case 'synthwave':
      return <Zap className={className} aria-hidden="true" />;
    case 'psychedelic':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'silly':
      return <Smile className={className} aria-hidden="true" />;
    case 'dust':
      return <Wind className={className} aria-hidden="true" />;
    case 'christmas':
      return <Snowflake className={className} aria-hidden="true" />;
    case 'unbroken':
      return <Flame className={className} aria-hidden="true" />;
    default:
      return <Moon className={className} aria-hidden="true" />;
  }
}

interface ThemeSwitcherProps {
  colorMode: ColorMode;
  onChange: (mode: ColorMode) => void;
  isLightHeader: boolean;
  variant?: 'dropdown' | 'grid';
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  colorMode,
  onChange,
  isLightHeader,
  variant = 'dropdown',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeOption =
    COLOR_MODE_OPTIONS.find((opt) => opt.id === colorMode) || COLOR_MODE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  if (variant === 'grid') {
    return (
      <div className="space-y-2">
        <p
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            isLightHeader ? 'text-slate-600' : 'text-zinc-400'
          }`}
        >
          <Palette className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Color &amp; Fun Modes</span>
        </p>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Color Mode">
          {COLOR_MODE_OPTIONS.map((opt) => {
            const selected = opt.id === colorMode;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange(opt.id)}
                className={`flex min-h-[44px] items-center gap-2.5 rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  selected
                    ? isLightHeader
                      ? 'border-emerald-600 bg-emerald-50 text-[#0F1E3A]'
                      : 'border-amber-400 bg-amber-500/20 text-white'
                    : isLightHeader
                      ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      : 'border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10'
                }`}
              >
                <span
                  className="h-4 w-4 shrink-0 rounded-full border border-white/30 shadow-sm"
                  style={opt.swatchStyle}
                  aria-hidden="true"
                />
                <span className="truncate">{opt.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Color mode: ${activeOption.label}. Switch color mode`}
        className={`inline-flex h-9 items-center gap-2 rounded-md border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
          colorMode === 'christmas'
            ? 'border-red-400/65 bg-[#0C261A] text-amber-100 hover:border-amber-300 hover:text-white'
            : colorMode === 'unbroken'
              ? 'border-amber-400/65 bg-[#141518] text-amber-200 hover:border-amber-300 hover:text-white'
              : colorMode === 'psychedelic'
                ? 'border-fuchsia-400/70 bg-fuchsia-950/60 text-white hover:border-cyan-300'
                : colorMode === 'synthwave'
                  ? 'border-cyan-400/50 bg-[#101436] text-cyan-100 hover:border-fuchsia-400 hover:text-white'
                  : colorMode === 'silly'
                    ? 'border-slate-950 bg-yellow-300 text-slate-950 font-bold hover:bg-yellow-200'
                    : colorMode === 'dust'
                      ? 'border-amber-400/60 bg-[#2C1A0F] text-amber-100 hover:border-amber-300 hover:text-white'
                      : isLightHeader
                        ? 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                        : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50 hover:text-white'
        }`}
      >
        <span
          className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/35"
          style={activeOption.swatchStyle}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{activeOption.shortLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Choose website color mode"
          className={`absolute right-0 mt-2 w-80 overflow-hidden rounded-lg border shadow-2xl z-50 ${
            isLightHeader
              ? 'border-slate-200 bg-white text-slate-900'
              : colorMode === 'christmas'
                ? 'border-red-400/50 bg-[#071811] text-amber-50'
                : colorMode === 'unbroken'
                  ? 'border-amber-500/45 bg-[#101215] text-amber-50'
                  : colorMode === 'synthwave'
                    ? 'border-cyan-400/45 bg-[#0D102A] text-cyan-50'
                    : colorMode === 'psychedelic'
                      ? 'border-fuchsia-400/60 bg-[#140726] text-white'
                      : colorMode === 'silly'
                        ? 'border-2 border-yellow-300 bg-[#182747] text-yellow-50'
                        : colorMode === 'dust'
                          ? 'border-amber-400/45 bg-[#23150C] text-amber-50'
                          : 'border-white/15 bg-[#12151E] text-zinc-100'
          }`}
        >
          <div
            className={`flex items-center justify-between border-b px-3.5 py-2.5 text-[11px] font-semibold ${
              isLightHeader
                ? 'border-slate-200 text-slate-500'
                : 'border-white/10 text-zinc-400'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Color &amp; Fun Modes</span>
            </span>
            <span>8 Modes</span>
          </div>

          <div className="p-1.5 space-y-1">
            {COLOR_MODE_OPTIONS.map((opt) => {
              const selected = opt.id === colorMode;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(opt.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition-colors cursor-pointer ${
                    selected
                      ? isLightHeader
                        ? 'bg-emerald-50 text-[#0F1E3A]'
                        : 'bg-white/12 text-white'
                      : isLightHeader
                        ? 'text-slate-700 hover:bg-slate-100'
                        : 'text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/25 shadow-sm"
                    style={opt.swatchStyle}
                    aria-hidden="true"
                  >
                    <ModeIcon
                      mode={opt.id}
                      className={`h-3.5 w-3.5 ${
                        opt.id === 'light' || opt.id === 'silly'
                          ? 'text-slate-950 drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]'
                          : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'
                      }`}
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold leading-tight">{opt.label}</p>
                    <p
                      className={`mt-0.5 truncate text-[11px] ${
                        isLightHeader ? 'text-slate-500' : 'text-zinc-400'
                      }`}
                    >
                      {opt.description}
                    </p>
                  </div>
                  {selected && (
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        isLightHeader ? 'text-emerald-600' : 'text-amber-400'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

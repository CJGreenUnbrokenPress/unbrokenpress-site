/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { ColorMode } from '../utils/cookies';
import { BrandMark } from './BrandMark';
import { ThemeSwitcher } from './ThemeSwitcher';
import { SanctumTripleKeyArchCrest } from './ForgeIcons';
import { LanguageFilterMode, useLanguageFilter } from '../context/LanguageFilterContext';

interface TopNavProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  onOpenSearch: () => void;
  onOpenSanctum?: () => void;
  isLightTheme: boolean;
  colorMode: ColorMode;
  onChangeColorMode: (mode: ColorMode) => void;
}

interface NavItem {
  id: ViewId;
  labelKey:
    | 'home'
    | 'fiction'
    | 'nonfiction'
    | 'learning'
    | 'games'
    | 'vault'
    | 'speaking'
    | 'comics'
    | 'featuredNarrator'
    | 'authorGuidance'
    | 'about';
  hasVaultBadge?: boolean;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', labelKey: 'home' },
  { id: 'fiction', labelKey: 'fiction' },
  { id: 'nonfiction', labelKey: 'nonfiction' },
  { id: 'learning', labelKey: 'learning' },
  { id: 'games', labelKey: 'games' },
  { id: 'vault', labelKey: 'vault', hasVaultBadge: true },
];

const MORE_WING_ITEMS: NavItem[] = [
  { id: 'narrator-ec-hart', labelKey: 'featuredNarrator' },
  { id: 'speaking', labelKey: 'speaking' },
  { id: 'comics', labelKey: 'comics' },
  { id: 'author-guidance', labelKey: 'authorGuidance' },
  { id: 'about', labelKey: 'about' },
];

const ALL_NAV_ITEMS: NavItem[] = [
  { id: 'home', labelKey: 'home' },
  { id: 'fiction', labelKey: 'fiction' },
  { id: 'nonfiction', labelKey: 'nonfiction' },
  { id: 'learning', labelKey: 'learning' },
  { id: 'narrator-ec-hart', labelKey: 'featuredNarrator' },
  { id: 'speaking', labelKey: 'speaking' },
  { id: 'comics', labelKey: 'comics' },
  { id: 'games', labelKey: 'games' },
  { id: 'author-guidance', labelKey: 'authorGuidance' },
  { id: 'vault', labelKey: 'vault', hasVaultBadge: true },
  { id: 'about', labelKey: 'about' },
];

function getNavHref(id: ViewId): string {
  if (id === 'home') return '/';
  if (id === 'narrator-ec-hart') return '/narrator/ec-hart';
  return `/${id}`;
}

const LANGUAGE_OPTIONS: {
  id: LanguageFilterMode;
  shortLabel: string;
  fullLabel: string;
  title: string;
}[] = [
  { id: 'all', shortLabel: 'All', fullLabel: 'All Languages', title: 'All Languages (EN · ES · DE · FR)' },
  { id: 'en', shortLabel: 'EN', fullLabel: 'English', title: 'English Only' },
  { id: 'es', shortLabel: 'ES', fullLabel: 'Español', title: 'Solo Español' },
  { id: 'de', shortLabel: 'DE', fullLabel: 'Deutsch', title: 'Nur Deutsch' },
  { id: 'fr', shortLabel: 'FR', fullLabel: 'Français', title: 'Français uniquement' },
];

function isViewMatch(itemId: ViewId, activeView: ViewId): boolean {
  return (
    activeView === itemId ||
    (itemId === 'fiction' && (activeView === 'gilded-ledger' || activeView === 'port-eylisia')) ||
    (itemId === 'comics' && activeView === 'clanker-coloring') ||
    (itemId === 'author-guidance' && activeView === 'partners') ||
    (itemId === 'vault' &&
      (activeView === 'chamber-heart' ||
        activeView === 'chamber-hand' ||
        activeView === 'chamber-brain'))
  );
}

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onNavigate,
  onOpenSearch,
  onOpenSanctum,
  isLightTheme,
  colorMode,
  onChangeColorMode,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { languageFilter, setLanguageFilter, uiCopy, amazonDomain, currency } = useLanguageFilter();

  const isMoreActive = MORE_WING_ITEMS.some((item) => isViewMatch(item.id, activeView));

  useEffect(() => {
    if (!moreOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleSelect = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const handleOpenSanctum = () => {
    setMobileOpen(false);
    setMoreOpen(false);
    onOpenSanctum?.();
  };

  const headerThemeClass =
    colorMode === 'christmas'
      ? 'bg-[#081A12]/96 border-red-500/45 text-amber-50 backdrop-blur-md'
      : colorMode === 'unbroken'
        ? 'bg-[#0C0D10]/96 border-amber-500/35 text-amber-50 backdrop-blur-md'
        : colorMode === 'silly'
          ? 'bg-[#182747]/95 border-yellow-300/75 text-yellow-50 backdrop-blur-md'
          : colorMode === 'dust'
            ? 'bg-[#20140C]/95 border-amber-400/40 text-amber-50 backdrop-blur-md'
            : colorMode === 'psychedelic'
              ? 'bg-[#140626]/92 psychedelic-bar-glow border-fuchsia-400/45 text-white backdrop-blur-md'
              : colorMode === 'synthwave'
                ? 'bg-[#080A20]/95 border-cyan-400/35 text-cyan-50 backdrop-blur-md'
                : isLightTheme
                  ? 'bg-white/95 border-slate-200 text-slate-900 backdrop-blur-md'
                  : 'bg-[#0C0D10]/95 border-white/10 text-zinc-100 backdrop-blur-md';

  const brandAccentColor =
    colorMode === 'christmas'
      ? '#F5C451'
      : colorMode === 'unbroken'
        ? '#F5B841'
        : colorMode === 'silly'
          ? '#FACC15'
          : colorMode === 'dust'
            ? '#E8A855'
            : colorMode === 'psychedelic'
              ? '#F472B6'
              : colorMode === 'synthwave'
                ? '#22D3EE'
                : isLightTheme
                  ? '#047857'
                  : '#E5A13B';

  const langGroupShellClass =
    colorMode === 'christmas'
      ? 'border-red-400/50 bg-[#0D271B]'
      : colorMode === 'unbroken'
        ? 'border-amber-500/40 bg-[#15171C]'
        : colorMode === 'silly'
          ? 'border-yellow-300/70 bg-yellow-300/15'
          : colorMode === 'dust'
            ? 'border-amber-400/45 bg-[#2A1B10]'
            : colorMode === 'psychedelic'
              ? 'border-cyan-300/50 bg-white/10'
              : colorMode === 'synthwave'
                ? 'border-cyan-400/40 bg-[#101436]'
                : isLightTheme
                  ? 'border-slate-300 bg-slate-100/90'
                  : 'border-white/15 bg-white/5';

  const getLangPillClass = (mode: LanguageFilterMode, isActive: boolean) => {
    if (!isActive) {
      return isLightTheme
        ? 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
        : 'text-zinc-300 hover:bg-white/10 hover:text-white';
    }
    if (isLightTheme) {
      return mode === 'es'
        ? 'bg-emerald-700 text-white shadow-xs'
        : mode === 'de'
          ? 'bg-sky-700 text-white shadow-xs'
          : mode === 'fr'
            ? 'bg-indigo-700 text-white shadow-xs'
            : 'bg-[#0F1E3A] text-white shadow-xs';
    }
    return mode === 'es'
      ? 'bg-emerald-400 text-zinc-950 font-bold shadow-xs'
      : mode === 'de'
        ? 'bg-sky-400 text-zinc-950 font-bold shadow-xs'
        : mode === 'fr'
          ? 'bg-indigo-400 text-zinc-950 font-bold shadow-xs'
          : 'bg-amber-400 text-zinc-950 font-bold shadow-xs';
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${headerThemeClass}`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            handleSelect('home');
          }}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
        >
          <BrandMark
            className="h-8 w-8 shrink-0"
            accentColor={brandAccentColor}
            isLightTheme={isLightTheme}
          />
          <span
            className={`font-display text-base font-semibold tracking-tight sm:text-lg ${
              isLightTheme ? 'text-[#0F1E3A]' : 'text-zinc-50'
            }`}
          >
            Unbroken Press
          </span>
        </a>

        {/* Zone 2: Clean single-line desktop navigation (6 primary + More Wings dropdown) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-4"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = isViewMatch(item.id, activeView);
            const label = uiCopy.nav[item.labelKey];
            return (
              <a
                key={item.id}
                href={item.id === 'home' ? '/' : `/${item.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1.5 py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${
                  isLightTheme
                    ? isActive
                      ? 'text-[#0F1E3A]'
                      : 'text-slate-600 hover:text-[#0F1E3A]'
                    : isActive
                      ? 'text-amber-400'
                      : 'text-zinc-300 hover:text-white'
                }`}
              >
                <span>{label}</span>
                {item.hasVaultBadge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wide ${
                      isLightTheme
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300/70'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/35'
                    }`}
                  >
                    {uiCopy.nav.vaultBadge}
                  </span>
                )}
                {isActive && (
                  <span
                    className={`absolute inset-x-0 -bottom-[21px] h-0.5 ${
                      isLightTheme ? 'bg-[#047857]' : 'bg-amber-400'
                    }`}
                  />
                )}
              </a>
            );
          })}

          {/* More Wings Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`relative inline-flex items-center gap-1 py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${
                isLightTheme
                  ? isMoreActive || moreOpen
                    ? 'text-[#0F1E3A]'
                    : 'text-slate-600 hover:text-[#0F1E3A]'
                  : isMoreActive || moreOpen
                    ? 'text-amber-400'
                    : 'text-zinc-300 hover:text-white'
              }`}
            >
              <span>{uiCopy.nav.moreWings}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {isMoreActive && (
                <span
                  className={`absolute inset-x-0 -bottom-[21px] h-0.5 ${
                    isLightTheme ? 'bg-[#047857]' : 'bg-amber-400'
                  }`}
                />
              )}
            </button>

            {moreOpen && (
              <div
                role="menu"
                aria-label={uiCopy.nav.moreWings}
                className={`absolute right-0 mt-3 w-60 rounded-lg border p-1.5 shadow-2xl ${
                  isLightTheme
                    ? 'border-slate-200 bg-white text-slate-900'
                    : 'border-amber-400/25 bg-[#12141B] text-zinc-100'
                }`}
              >
                {MORE_WING_ITEMS.map((item) => {
                  const isActive = isViewMatch(item.id, activeView);
                  const label = uiCopy.nav[item.labelKey];
                  return (
                    <a
                      key={item.id}
                      role="menuitem"
                      href={getNavHref(item.id)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                          return;
                        e.preventDefault();
                        handleSelect(item.id);
                      }}
                      className={`flex items-center justify-between rounded-md px-3 py-2.5 text-xs font-medium transition-colors ${
                        isLightTheme
                          ? isActive
                            ? 'bg-emerald-50 text-[#047857] font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                          : isActive
                            ? 'bg-amber-500/15 text-amber-300 font-semibold'
                            : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{label}</span>
                      {isActive && <span className="text-[10px] opacity-80">{uiCopy.nav.active}</span>}
                    </a>
                  );
                })}

                {onOpenSanctum && (
                  <>
                    <div
                      className={`my-1.5 border-t ${
                        isLightTheme ? 'border-slate-200' : 'border-white/10'
                      }`}
                    />
                    <a
                      role="menuitem"
                      href="#sanctum"
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                          return;
                        e.preventDefault();
                        handleOpenSanctum();
                      }}
                      title={uiCopy.nav.sanctum}
                      className={`sanctum-trigger-btn flex items-center gap-2 rounded-md px-3 py-2.5 text-xs font-semibold transition-colors ${
                        isLightTheme
                          ? 'text-amber-800 hover:bg-amber-50'
                          : 'text-amber-300 hover:bg-amber-500/15'
                      }`}
                    >
                      <SanctumTripleKeyArchCrest className="h-4 w-4 shrink-0" />
                      <span>{uiCopy.nav.sanctum}</span>
                    </a>
                  </>
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: 4-Way Language Selector + Theme Switcher + Search + Mobile Drawer Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compact 4-Way Language Selector (All | EN | ES | DE) */}
          <div
            role="group"
            aria-label={`${uiCopy.langSelectorLabel} (${amazonDomain} · ${currency})`}
            title={`${uiCopy.langSelectorLabel} · ${amazonDomain} (${currency})`}
            className={`inline-flex h-9 items-center gap-0.5 rounded-md border p-0.5 text-[11px] font-semibold ${langGroupShellClass}`}
          >
            <Globe
              className={`ml-1.5 mr-0.5 hidden h-3.5 w-3.5 shrink-0 sm:inline-block ${
                isLightTheme ? 'text-slate-500' : 'text-amber-300/80'
              }`}
              aria-hidden="true"
            />
            {LANGUAGE_OPTIONS.map((opt) => {
              const isActive = languageFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguageFilter(opt.id)}
                  aria-pressed={isActive}
                  title={opt.title}
                  className={`inline-flex h-7 items-center justify-center rounded-[4px] px-1.5 sm:px-2 text-[11px] leading-none whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${getLangPillClass(
                    opt.id,
                    isActive
                  )}`}
                >
                  {opt.id === 'all' ? uiCopy.langAllShort : opt.shortLabel}
                </button>
              );
            })}
          </div>

          <ThemeSwitcher
            colorMode={colorMode}
            onChange={onChangeColorMode}
            isLightHeader={isLightTheme}
          />

          <button
            type="button"
            onClick={onOpenSearch}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-2.5 sm:px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
              colorMode === 'christmas'
                ? 'border-red-400/50 bg-[#0D271B] text-amber-100 hover:border-amber-300 hover:text-white'
                : colorMode === 'unbroken'
                  ? 'border-amber-500/40 bg-[#15171C] text-amber-100 hover:border-amber-300 hover:text-white'
                  : colorMode === 'silly'
                    ? 'border-yellow-300/70 bg-yellow-300/15 text-yellow-100 hover:border-rose-300 hover:bg-yellow-300/25'
                    : colorMode === 'dust'
                      ? 'border-amber-400/45 bg-[#2A1B10] text-amber-100 hover:border-amber-300 hover:text-white'
                      : colorMode === 'psychedelic'
                        ? 'border-cyan-300/50 bg-white/10 text-white hover:border-fuchsia-300'
                        : colorMode === 'synthwave'
                          ? 'border-cyan-400/40 bg-[#101436] text-cyan-100 hover:border-fuchsia-400 hover:text-white'
                          : isLightTheme
                            ? 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                            : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50 hover:text-white'
            }`}
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{uiCopy.nav.search}</span>
            <kbd
              className={`hidden xl:inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none opacity-80 ${
                isLightTheme
                  ? 'border-slate-300 bg-white text-slate-600'
                  : 'border-white/15 bg-black/25 text-zinc-300'
              }`}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border lg:hidden cursor-pointer ${
              isLightTheme
                ? 'border-slate-300 text-slate-800 hover:bg-slate-100'
                : 'border-white/15 text-zinc-200 hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu (All 11 Wings Preserved) */}
      {mobileOpen && (
        <div
          className={`border-t lg:hidden ${
            isLightTheme
              ? 'border-slate-200 bg-white text-slate-900'
              : 'border-white/10 bg-[#12141A] text-zinc-100'
          }`}
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-[1240px] px-4 py-4">
            <ul className="grid grid-cols-1 gap-1">
              {ALL_NAV_ITEMS.map((item) => {
                const isActive = isViewMatch(item.id, activeView);
                const label = uiCopy.nav[item.labelKey];
                return (
                  <li key={item.id}>
                    <a
                      href={getNavHref(item.id)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                          return;
                        e.preventDefault();
                        handleSelect(item.id);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isLightTheme
                          ? isActive
                            ? 'bg-emerald-50 text-[#047857]'
                            : 'text-slate-700 hover:bg-slate-50'
                          : isActive
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'text-zinc-200 hover:bg-white/5'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span>{label}</span>
                        {item.hasVaultBadge && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wide ${
                              isLightTheme
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300/70'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-400/35'
                            }`}
                          >
                            {uiCopy.nav.vaultBadge}
                          </span>
                        )}
                      </span>
                      {isActive && <span className="text-xs">{uiCopy.nav.current}</span>}
                    </a>
                  </li>
                );
              })}
              {onOpenSanctum && (
                <li>
                  <a
                    href="#sanctum"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                        return;
                      e.preventDefault();
                      handleOpenSanctum();
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isLightTheme
                        ? 'text-amber-900 hover:bg-amber-50'
                        : 'text-amber-300 hover:bg-amber-500/10'
                    }`}
                  >
                    <span className="sanctum-trigger-btn inline-flex items-center gap-2">
                      <SanctumTripleKeyArchCrest className="h-4 w-4" />
                      <span>{uiCopy.nav.sanctum}</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>

            <div
              className={`mt-4 border-t pt-4 ${
                isLightTheme ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <p
                className={`mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${
                  isLightTheme ? 'text-slate-500' : 'text-zinc-400'
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {uiCopy.langSelectorLabel} · {amazonDomain} ({currency})
                </span>
              </p>
              <div
                role="group"
                aria-label={uiCopy.langSelectorLabel}
                className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const isActive = languageFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setLanguageFilter(opt.id);
                        setMobileOpen(false);
                      }}
                      aria-pressed={isActive}
                      className={`min-h-[40px] rounded-md border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? opt.id === 'es'
                            ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                            : opt.id === 'de'
                              ? 'border-sky-400 bg-sky-400 text-zinc-950'
                              : opt.id === 'fr'
                                ? 'border-indigo-400 bg-indigo-400 text-zinc-950'
                                : isLightTheme
                                  ? 'border-[#0F1E3A] bg-[#0F1E3A] text-white'
                                  : 'border-amber-400 bg-amber-400 text-zinc-950'
                          : isLightTheme
                            ? 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50'
                      }`}
                    >
                      {opt.id === 'all' ? uiCopy.langAllFull : opt.fullLabel}
                    </button>
                  );
                })}
              </div>

              <ThemeSwitcher
                colorMode={colorMode}
                onChange={(mode) => {
                  onChangeColorMode(mode);
                  setMobileOpen(false);
                }}
                isLightHeader={isLightTheme}
                variant="grid"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

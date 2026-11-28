import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { BrandMark } from './BrandMark';

interface TopNavProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  onOpenSearch: () => void;
  isLightTheme: boolean;
}

const NAV_ITEMS: { id: ViewId; label: string; badge?: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'fiction', label: 'Fiction' },
  { id: 'nonfiction', label: 'Non-Fiction' },
  { id: 'learning', label: 'Learning' },
  { id: 'speaking', label: 'Speaking & Keynotes' },
  { id: 'comics', label: 'Comics' },
  { id: 'games', label: 'Games' },
  { id: 'author-guidance', label: 'For Fellow Authors' },
  { id: 'vault', label: 'Free Vault', badge: 'FREE' },
  { id: 'about', label: 'About' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onNavigate,
  onOpenSearch,
  isLightTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        isLightTheme
          ? 'bg-white/95 border-slate-200 text-slate-900 backdrop-blur-md'
          : 'bg-[#0C0D10]/95 border-white/10 text-zinc-100 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
        >
          <BrandMark
            className="h-8 w-8 shrink-0"
            accentColor={isLightTheme ? '#047857' : '#E5A13B'}
            isLightTheme={isLightTheme}
          />
          <span
            className={`font-display text-lg font-semibold tracking-tight ${
              isLightTheme ? 'text-[#0F1E3A]' : 'text-zinc-50'
            }`}
          >
            Unbroken Press
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.id ||
              (item.id === 'fiction' && activeView === 'gilded-ledger') ||
              (item.id === 'nonfiction' && activeView === 'clanker-coloring') ||
              (item.id === 'author-guidance' && activeView === 'partners');
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1 py-1 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${
                  isLightTheme
                    ? isActive
                      ? 'text-[#0F1E3A]'
                      : 'text-slate-600 hover:text-[#0F1E3A]'
                    : isActive
                      ? 'text-amber-400'
                      : 'text-zinc-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wide ${
                      isLightTheme
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300/70'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/35'
                    }`}
                  >
                    {item.badge}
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
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
              isLightTheme
                ? 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50 hover:text-white'
            }`}
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Search Catalog</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border xl:hidden cursor-pointer ${
              isLightTheme
                ? 'border-slate-300 text-slate-800 hover:bg-slate-100'
                : 'border-white/15 text-zinc-200 hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          className={`border-t xl:hidden ${
            isLightTheme
              ? 'border-slate-200 bg-white text-slate-900'
              : 'border-white/10 bg-[#12141A] text-zinc-100'
          }`}
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-[1240px] px-4 py-4">
            <ul className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeView === item.id ||
                  (item.id === 'fiction' && activeView === 'gilded-ledger') ||
                  (item.id === 'nonfiction' && activeView === 'clanker-coloring') ||
                  (item.id === 'author-guidance' && activeView === 'partners');
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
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
                        <span>{item.label}</span>
                        {item.badge && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wide ${
                              isLightTheme
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300/70'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-400/35'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </span>
                      {isActive && <span className="text-xs">Current</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};

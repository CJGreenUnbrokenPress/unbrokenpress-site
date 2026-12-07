/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { Lock, ShoppingBag, Unlock } from 'lucide-react';
import { DUCK_ORIGIN_DISPLAY } from '../data/duckHouseData';

export type DuckCollectorDestination = 'shelf' | 'board' | 'pond';

interface DuckCollectorHeaderProps {
  activeDestination: DuckCollectorDestination;
  onSelectDestination: (dest: DuckCollectorDestination) => void;
  shelfCount: number;
  boardCount: number;
  pondCount: number;
  basketCount: number;
  onOpenCheckout: () => void;
  onOpenBoothManager: () => void;
  isHostUnlocked?: boolean;
}

export const DuckCollectorHeader: React.FC<DuckCollectorHeaderProps> = ({
  activeDestination,
  onSelectDestination,
  shelfCount,
  boardCount,
  pondCount,
  basketCount,
  onOpenCheckout,
  onOpenBoothManager,
  isHostUnlocked = false,
}) => {
  const destinations: {
    id: DuckCollectorDestination;
    href: string;
    emoji: string;
    label: string;
    subtitle: string;
    count: number;
    activeClass: string;
    idleClass: string;
    countActiveClass: string;
    countIdleClass: string;
  }[] = [
    {
      id: 'shelf',
      href: '/ducks',
      emoji: '🛍️',
      label: "Sandra's Trading Post",
      subtitle: 'Verified ducks · Ships from Phoenix, AZ 85032',
      count: shelfCount,
      activeClass:
        'border-[#0E4B52] bg-[#0E4B52] text-white shadow-[0_6px_18px_rgba(14,75,82,0.18)]',
      idleClass:
        'border-[#DFD5BE] bg-white text-[#143036] hover:border-[#0E4B52]/60 hover:bg-[#FAF6EE]',
      countActiveClass: 'bg-white/15 text-[#FCD475]',
      countIdleClass: 'bg-[#0E4B52]/10 text-[#0E4B52]',
    },
    {
      id: 'board',
      href: '/ducks?tab=board',
      emoji: '📌',
      label: 'Neighborly Trading Board',
      subtitle: 'Unverified collector finds · Deal Sheet',
      count: boardCount,
      activeClass:
        'border-[#B45309] bg-[#B45309] text-white shadow-[0_6px_18px_rgba(180,83,9,0.2)]',
      idleClass:
        'border-[#E7CFA0] bg-[#FFFBF2] text-[#4E2E06] hover:border-[#B45309]/70 hover:bg-[#FFF5DF]',
      countActiveClass: 'bg-white/15 text-[#FEF08A]',
      countIdleClass: 'bg-amber-200/75 text-[#78350F]',
    },
    {
      id: 'pond',
      href: '/ducks/pond/',
      emoji: '🌸',
      label: 'The Duck Pond Showcase',
      subtitle: 'Share duck families & happy little waddles',
      count: pondCount,
      activeClass:
        'border-[#0F766E] bg-gradient-to-r from-[#0F766E] to-[#115E59] text-white shadow-[0_6px_18px_rgba(15,118,110,0.22)]',
      idleClass:
        'border-[#C4DDD3] bg-[#F2F9F6] text-[#14403A] hover:border-[#0F766E]/70 hover:bg-[#E4F4EE]',
      countActiveClass: 'bg-white/15 text-[#FDE68A]',
      countIdleClass: 'bg-[#0F766E]/12 text-[#0F766E]',
    },
  ];

  return (
    <header className="relative overflow-hidden border-b border-[#DFD5BE] bg-gradient-to-b from-[#0E4B52] via-[#125A61] to-[#186B6E] text-white">
      {/* Warm sunlit marigold & reed-sage lakeside glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-56 w-56 rounded-full bg-[#FCD475]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-8 h-48 w-48 rounded-full bg-[#9FD5BE]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 pt-5 pb-4 sm:px-6 lg:px-8">
        {/* Top Row: Lakeside Signboard Title + Basket & Post Manager Actions */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#FDE68A]">
              <span>{DUCK_ORIGIN_DISPLAY}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#D5EFE5]">Kind Collector Community</span>
            </div>
            <h1 className="mt-1 font-display text-[clamp(1.7rem,3.2vw,2.55rem)] font-bold leading-[1.08] tracking-[-0.015em] text-white text-balance">
              Sandra&rsquo;s Duck Pond &amp; Trading Post
            </h1>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#E7F4EF] sm:text-sm">
              Welcome to the Pond — Cute Local Duck Rescues, Neighborly Finds &amp; Happy Little
              Waddles!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCheckout}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F4A91E] px-4 py-2 text-sm font-bold text-[#143036] shadow-sm transition-colors hover:bg-[#E59912] cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Basket ({basketCount}) · Checkout</span>
            </button>

            <button
              type="button"
              onClick={onOpenBoothManager}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isHostUnlocked
                  ? 'border-[#FDE68A]/70 bg-[#F4A91E]/25 text-[#FEF9C3] hover:bg-[#F4A91E]/35'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {isHostUnlocked ? (
                <Unlock className="h-3.5 w-3.5 text-[#FDE68A] shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-[#FCD475] shrink-0" aria-hidden="true" />
              )}
              <span>
                {isHostUnlocked ? 'Host Caretaking Active' : "Sandra's Post Manager"}
              </span>
            </button>
          </div>
        </div>

        {/* Unified 3-Destination Collector Switcher */}
        <nav
          aria-label="Sandra's Duck Pond and Trading Post navigation"
          className="mt-4 rounded-2xl border border-white/20 bg-[#FAF6EE]/95 p-2 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {destinations.map((dest) => {
              const isActive = activeDestination === dest.id;
              return (
                <a
                  key={dest.id}
                  href={dest.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectDestination(dest.id);
                  }}
                  className={`flex min-h-[54px] items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    isActive ? dest.activeClass : dest.idleClass
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-lg leading-none shrink-0" aria-hidden="true">
                      {dest.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold leading-snug">
                        {dest.label}
                      </p>
                      <p
                        className={`truncate text-[11px] leading-tight ${
                          isActive ? 'text-white/85' : 'text-[#5A7175]'
                        }`}
                      >
                        {dest.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                      isActive ? dest.countActiveClass : dest.countIdleClass
                    }`}
                  >
                    {dest.count}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
};

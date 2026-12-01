/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  LockOpen,
  Sparkles,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import {
  getHuntEngineMeta,
  HUNT_STATE_EVENT,
  HuntEngineId,
  loadUnlockedDoors,
  UNBROKEN_HUNT_ENGINES,
  UnlockedDoorsState,
} from '../data/unbrokenHuntConfig';
import { ThreeDoorsHuntSection } from '../components/ThreeDoorsHuntSection';
import { SanctumMiniEngineBadgeIcon } from '../components/ForgeIcons';

interface ChamberViewProps {
  engineId: HuntEngineId;
  onNavigate: (view: ViewId) => void;
}

const ENGINE_HERO_ICONS: Record<HuntEngineId, React.ReactNode> = {
  heart: <SanctumMiniEngineBadgeIcon engine="heart" className="h-6 w-6" />,
  hand: <SanctumMiniEngineBadgeIcon engine="hand" className="h-6 w-6" />,
  brain: <SanctumMiniEngineBadgeIcon engine="brain" className="h-6 w-6" />,
};

export const ChamberView: React.FC<ChamberViewProps> = ({ engineId, onNavigate }) => {
  const [doorsState, setDoorsState] = useState<UnlockedDoorsState>(() => loadUnlockedDoors());
  const engine = getHuntEngineMeta(engineId);
  const isUnlocked = doorsState[engineId];
  const unlockedCount = [doorsState.heart, doorsState.hand, doorsState.brain].filter(Boolean).length;
  const allThreeUnlocked = unlockedCount === 3;

  useEffect(() => {
    const syncDoors = () => setDoorsState(loadUnlockedDoors());
    window.addEventListener(HUNT_STATE_EVENT, syncDoors);
    window.addEventListener('storage', syncDoors);
    return () => {
      window.removeEventListener(HUNT_STATE_EVENT, syncDoors);
      window.removeEventListener('storage', syncDoors);
    };
  }, []);

  return (
    <div className="bg-[#0C0D10] text-zinc-100">
      <section className="border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('vault')}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Reader Vault</span>
            </button>

            <span
              data-door-status={engineId}
              data-unlocked={isUnlocked ? 'true' : 'false'}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 font-mono text-xs font-bold tracking-wider ${
                isUnlocked
                  ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-400/35 bg-amber-500/10 text-amber-300'
              }`}
            >
              {isUnlocked ? (
                <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isUnlocked ? 'UNLOCKED' : 'LOCKED'}</span>
            </span>
          </div>

          {!isUnlocked ? (
            <div className="mt-10 space-y-8">
              <div className="rounded-xl border border-amber-500/30 bg-[#13161E] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0B0D12]">
                    {ENGINE_HERO_ICONS[engineId]}
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider uppercase text-amber-300">
                      {engine.label} · Sealed Chamber
                    </p>
                    <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {engine.chamberTitle}
                    </h1>
                  </div>
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300">
                  This chamber is currently sealed. {engine.lockedHint} Enter the matching key
                  phrase below to unlock {engine.label}.
                </p>
              </div>

              <ThreeDoorsHuntSection
                onNavigate={onNavigate}
                defaultEngine={engineId}
                compact
              />
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              {/* Unlocked Chamber Hero */}
              <div
                className={`rounded-xl border-2 bg-gradient-to-br from-[#1C1610] via-[#13161E] to-[#0D1017] p-7 sm:p-10 ${engine.accentBorder} ${engine.accentGlow}`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-[#0B0D12]">
                    {ENGINE_HERO_ICONS[engineId]}
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-emerald-300">
                      {engine.label} · Seal Broken
                    </p>
                    <p className="text-xs text-zinc-400">{engine.locationLabel}</p>
                  </div>
                </div>

                <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                  {engine.chamberTitle}
                </h1>

                <p className="mt-3 font-display text-lg italic text-amber-300">
                  {engine.creedLine}
                </p>

                <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-200">
                  {engine.unlockedSummary}
                </p>

                <div className="mt-7 rounded-lg border border-white/10 bg-[#0B0D12]/90 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-300">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Chamber Archive Dispatch</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Your browser has permanently recorded the seal for{' '}
                    <strong className="text-white">{engine.label}</strong>. Return to the Reader
                    Vault anytime to claim prequel chapters, or continue the hunt to break all
                    three World Engine seals.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('vault')}
                      className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-400 cursor-pointer"
                    >
                      <span>Open Free Reader Vault</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction')}
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-white cursor-pointer"
                    >
                      <span>Explore The Unbroken Mark</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Three Doors Progress Bar */}
              <div className="rounded-xl border border-white/10 bg-[#13161E] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold text-white">
                    World Engine Alignment ({unlockedCount} of 3 Unlocked)
                  </h2>
                  {allThreeUnlocked && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>All Three World Engines Unified</span>
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {UNBROKEN_HUNT_ENGINES.map((item) => {
                    const unlocked = doorsState[item.id];
                    const isCurrent = item.id === engineId;
                    const targetView = `chamber-${item.id}` as ViewId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate(targetView)}
                        className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                          isCurrent
                            ? 'border-amber-400/60 bg-amber-500/10'
                            : 'border-white/10 bg-[#0B0D12] hover:border-white/25'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-white">{item.label}</p>
                          <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                            {unlocked ? 'UNLOCKED' : 'LOCKED'}
                          </p>
                        </div>
                        {unlocked ? (
                          <LockOpen className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Lock className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

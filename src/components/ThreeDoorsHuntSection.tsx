/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LockOpen,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import {
  SanctumArchKeystoneEmblem,
  SanctumDoorVeins,
  SanctumEngineIcon,
  SanctumTripleKeyArchCrest,
} from './ForgeIcons';
import {
  HUNT_STATE_EVENT,
  HuntEngineId,
  loadUnlockedDoors,
  resolveInternalChamberView,
  UNBROKEN_HUNT_CONFIG,
  UNBROKEN_HUNT_ENGINES,
  UnlockedDoorsState,
  verifyUnbrokenPhrase,
} from '../data/unbrokenHuntConfig';

interface ThreeDoorsHuntSectionProps {
  onNavigate?: (view: ViewId) => void;
  defaultEngine?: HuntEngineId | 'auto';
  initialFeedback?: string;
  compact?: boolean;
}

const DOOR_STYLE_META: Record<
  HuntEngineId,
  {
    doorClass: string;
    accentText: string;
    medallionRing: string;
    unlockedPill: string;
  }
> = {
  heart: {
    doorClass: 'engine-heart sanctum-door-heart',
    accentText: 'text-[#FB7185]',
    medallionRing:
      'border-[#FB7185]/75 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.32),rgba(17,8,12,0.96))] shadow-[0_0_20px_rgba(225,29,72,0.32)]',
    unlockedPill: 'border-[#FB7185]/60 bg-[#E11D48]/20 text-rose-100',
  },
  hand: {
    doorClass: 'engine-hands sanctum-door-hand',
    accentText: 'text-[#FBBF24]',
    medallionRing:
      'border-[#FBBF24]/75 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.34),rgba(18,12,6,0.96))] shadow-[0_0_20px_rgba(217,119,6,0.34)]',
    unlockedPill: 'border-[#FBBF24]/65 bg-[#D97706]/22 text-amber-100',
  },
  brain: {
    doorClass: 'engine-brain sanctum-door-brain',
    accentText: 'text-[#22D3EE]',
    medallionRing:
      'border-[#22D3EE]/75 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.34),rgba(6,16,28,0.96))] shadow-[0_0_20px_rgba(2,132,199,0.36)]',
    unlockedPill: 'border-[#22D3EE]/65 bg-[#0284C7]/24 text-cyan-100',
  },
};

export const ThreeDoorsHuntSection: React.FC<ThreeDoorsHuntSectionProps> = ({
  onNavigate,
  defaultEngine = 'auto',
  initialFeedback = '',
  compact = false,
}) => {
  const [doorsState, setDoorsState] = useState<UnlockedDoorsState>(() => loadUnlockedDoors());
  const [selectedEngine, setSelectedEngine] = useState<HuntEngineId | 'auto'>(defaultEngine);
  const [phraseInput, setPhraseInput] = useState('');
  const [feedback, setFeedback] = useState(initialFeedback);
  const [isSuccess, setIsSuccess] = useState(false);
  const [matchedUrl, setMatchedUrl] = useState<string | null>(null);
  const [revealedClues, setRevealedClues] = useState<Record<HuntEngineId, boolean>>({
    heart: false,
    hand: false,
    brain: false,
  });

  useEffect(() => {
    setSelectedEngine(defaultEngine);
  }, [defaultEngine]);

  useEffect(() => {
    if (initialFeedback) {
      setFeedback(initialFeedback);
      setIsSuccess(false);
    }
  }, [initialFeedback]);

  useEffect(() => {
    const syncDoors = () => setDoorsState(loadUnlockedDoors());
    window.addEventListener(HUNT_STATE_EVENT, syncDoors);
    window.addEventListener('storage', syncDoors);
    return () => {
      window.removeEventListener(HUNT_STATE_EVENT, syncDoors);
      window.removeEventListener('storage', syncDoors);
    };
  }, []);

  const unlockedCount = [doorsState.heart, doorsState.hand, doorsState.brain].filter(Boolean).length;

  const toggleClue = (id: HuntEngineId) => {
    setRevealedClues((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenDestination = (
    e: React.MouseEvent<HTMLAnchorElement>,
    destinationUrl: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const internalView = resolveInternalChamberView(destinationUrl);
    if (internalView && onNavigate) {
      e.preventDefault();
      onNavigate(internalView);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const chosenEngine: HuntEngineId | null =
      selectedEngine !== 'auto' ? selectedEngine : null;
    const result = verifyUnbrokenPhrase(phraseInput, chosenEngine);

    if (result.valid && result.engine && result.url) {
      setDoorsState(result.unlockedState || loadUnlockedDoors());
      setFeedback(`Key accepted for ${result.engine.toUpperCase()}.`);
      setIsSuccess(true);
      setMatchedUrl(result.url);
    } else {
      setFeedback(
        'That phrase did not match. Check spacing and spelling and try again.'
      );
      setIsSuccess(false);
      setMatchedUrl(null);
    }
  };

  const enterLinkHref = matchedUrl
    ? resolveInternalChamberView(matchedUrl)
      ? `/${resolveInternalChamberView(matchedUrl)}`
      : matchedUrl
    : '#';

  return (
    <section
      id="unbroken-key-portal"
      aria-label="Unbroken Press Key Phrase Entry"
      className={compact ? '' : 'scroll-mt-24 border-b border-white/10 py-14 sm:py-16'}
    >
      <div className={compact ? '' : 'mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8'}>
        <div className="rounded-xl border border-amber-500/35 bg-gradient-to-br from-[#1A1510] via-[#13161E] to-[#0E1017] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.45)] sm:p-8">
          {/* Header Row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-amber-300">
                <SanctumTripleKeyArchCrest className="h-4 w-4" />
                <span>The Unbroken Hunt · Three World Engines</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Enter a Key Phrase
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
                Verify a secret key phrase for{' '}
                <strong className="font-semibold text-[#FB7185]">Engine I • Heart</strong>,{' '}
                <strong className="font-semibold text-[#FBBF24]">Engine II • Hand</strong>, or{' '}
                <strong className="font-semibold text-[#22D3EE]">Engine III • Brain</strong> to
                unseal its door and reveal the chamber route.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-md border border-white/10 bg-[#0B0D12] px-3.5 py-2 font-mono text-xs text-zinc-300 sm:self-auto">
              <span className="text-zinc-400">DOORS UNLOCKED:</span>
              <span className="font-bold text-amber-300 tabular-nums">
                {unlockedCount} / 3
              </span>
            </div>
          </div>

          {/* Three Arched Obsidian Stone Door Status Cards */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {UNBROKEN_HUNT_ENGINES.map((engine) => {
              const unlocked = doorsState[engine.id];
              const clueVisible = revealedClues[engine.id];
              const destUrl = UNBROKEN_HUNT_CONFIG.destinations[engine.id];
              const internalChamber = resolveInternalChamberView(destUrl);
              const href = internalChamber ? `/${internalChamber}` : destUrl;
              const styleMeta = DOOR_STYLE_META[engine.id];

              return (
                <article
                  key={engine.id}
                  className={`sanctum-engine-door sanctum-vault-door group/door relative flex flex-col justify-between overflow-hidden ${
                    styleMeta.doorClass
                  } ${unlocked ? 'sanctum-door-unlocked' : ''}`}
                >
                  <SanctumDoorVeins engine={engine.id} unlocked={unlocked} />

                  <div className="relative z-10 w-full flex-1">
                    <div className="flex flex-col items-center text-center">
                      <div className="mt-1">
                        <SanctumArchKeystoneEmblem engine={engine.id} unlocked={unlocked} />
                      </div>

                      <span
                        className={`mt-1.5 text-xs font-semibold tracking-wide ${styleMeta.accentText}`}
                      >
                        {engine.label}
                      </span>

                      <div
                        className={`mt-3 flex h-24 w-24 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover/door:scale-[1.04] ${styleMeta.medallionRing}`}
                        aria-hidden="true"
                      >
                        <SanctumEngineIcon engine={engine.id} className={styleMeta.accentText} />
                      </div>

                      <span
                        data-door-status={engine.id}
                        data-unlocked={unlocked ? 'true' : 'false'}
                        className={`mt-3 inline-flex items-center gap-1 rounded border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                          unlocked
                            ? styleMeta.unlockedPill
                            : 'border-white/15 bg-[#07090E]/85 text-zinc-400'
                        }`}
                      >
                        {unlocked ? 'UNLOCKED' : 'LOCKED'}
                      </span>
                    </div>

                    <p className="mt-3 text-center text-xs leading-relaxed text-zinc-300">
                      {unlocked ? engine.locationLabel : engine.lockedHint}
                    </p>

                    {clueVisible && (
                      <div className="mt-3 rounded-md border border-amber-400/30 bg-amber-500/10 p-2.5 text-xs leading-relaxed text-amber-100">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Field Clue · {engine.gameDomain}
                        </span>
                        <span className="mt-1 block">{engine.fieldClue}</span>
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    {unlocked ? (
                      <a
                        href={href}
                        onClick={(e) => handleOpenDestination(e, destUrl)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 transition-colors hover:text-amber-200"
                      >
                        <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter {engine.shortName} Chamber</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedEngine(engine.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-amber-300 cursor-pointer"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Select {engine.shortName} Door</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleClue(engine.id)}
                      aria-expanded={clueVisible}
                      className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
                    >
                      {clueVisible ? (
                        <>
                          <EyeOff className="h-3 w-3" aria-hidden="true" />
                          <span>Hide Clue</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3 w-3" aria-hidden="true" />
                          <span>Reveal Clue</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Key Phrase Verification Form */}
          <form
            id="unbroken-phrase-form"
            onSubmit={handleSubmit}
            className="mt-6 rounded-lg border border-white/10 bg-[#0B0D12] p-5"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-4">
                <label
                  htmlFor="unbroken-engine-select"
                  className="block text-[11px] font-semibold tracking-wider uppercase text-zinc-400"
                >
                  Engine
                </label>
                <select
                  id="unbroken-engine-select"
                  value={selectedEngine}
                  onChange={(e) =>
                    setSelectedEngine(e.target.value as HuntEngineId | 'auto')
                  }
                  className="mt-1.5 w-full rounded-md border border-white/15 bg-[#13161E] px-3.5 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                >
                  <option value="auto">Auto-Detect Engine</option>
                  <option value="heart">Engine I • Heart</option>
                  <option value="hand">Engine II • Hand</option>
                  <option value="brain">Engine III • Brain</option>
                </select>
              </div>

              <div className="md:col-span-5">
                <label
                  htmlFor="unbroken-phrase-input"
                  className="block text-[11px] font-semibold tracking-wider uppercase text-zinc-400"
                >
                  Exact Key Phrase
                </label>
                <input
                  id="unbroken-phrase-input"
                  type="text"
                  value={phraseInput}
                  onChange={(e) => setPhraseInput(e.target.value)}
                  placeholder="Enter your phrase..."
                  autoComplete="off"
                  required
                  className="mt-1.5 w-full rounded-md border border-white/15 bg-[#13161E] px-4 py-3 font-mono text-sm text-white placeholder:font-sans placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex items-end md:col-span-3">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-bold text-zinc-950 whitespace-nowrap transition-colors hover:bg-amber-400 cursor-pointer"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Verify Phrase</span>
                </button>
              </div>
            </div>

            {/* Live Feedback & Revealed Destination Route */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p
                id="unbroken-phrase-feedback"
                role="status"
                aria-live="polite"
                className={`text-xs font-medium ${
                  feedback
                    ? isSuccess
                      ? 'text-emerald-300'
                      : 'text-rose-400'
                    : 'text-zinc-500'
                }`}
              >
                {feedback}
              </p>

              <a
                id="unbroken-enter-link"
                href={enterLinkHref}
                onClick={(e) => {
                  if (matchedUrl) {
                    handleOpenDestination(e, matchedUrl);
                  } else {
                    e.preventDefault();
                  }
                }}
                style={{ display: matchedUrl ? 'inline-flex' : 'none' }}
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-emerald-400 px-4 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap transition-colors hover:bg-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Enter Unlocked Route →</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

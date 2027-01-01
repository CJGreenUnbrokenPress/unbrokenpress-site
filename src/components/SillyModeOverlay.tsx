import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import {
  playCartoonBoing,
  playRandomSillySound,
  playRubberDuckSqueak,
  playSillyHonk,
} from '../utils/sillyAudio';

interface ReactionPop {
  id: number;
  x: number;
  y: number;
  text: string;
  colorClass: string;
  tilt: number;
}

const CLICK_REACTIONS = [
  { text: 'SQUEAK!', colorClass: 'bg-yellow-300 text-slate-950 border-slate-950' },
  { text: 'QUACK!', colorClass: 'bg-amber-400 text-slate-950 border-slate-950' },
  { text: 'BOING!', colorClass: 'bg-cyan-300 text-slate-950 border-slate-950' },
  { text: 'HONK!', colorClass: 'bg-rose-400 text-slate-950 border-slate-950' },
  { text: 'CLANK!', colorClass: 'bg-lime-300 text-slate-950 border-slate-950' },
  { text: 'WHEEE!', colorClass: 'bg-fuchsia-300 text-slate-950 border-slate-950' },
  { text: 'BONK!', colorClass: 'bg-orange-300 text-slate-950 border-slate-950' },
  { text: '*WIGGLE*', colorClass: 'bg-sky-300 text-slate-950 border-slate-950' },
];

const DUCK_QUIPS = [
  'SQUEAK! The science workshop approves!',
  'QUACK! Don’t blame the clanker—squeeze the duck!',
  'HONK! Holding the ceiling with tiny wings!',
  'BOING! +100 Certified Silly Points!',
  '*happy rubber duck noises*',
  'SQUEAK! Watch out for the lunchtime prize cart!',
  'QUACK! Science works better with goggles on!',
  'BONK! That sounded extra squeaky!',
];

interface SillyModeOverlayProps {
  active: boolean;
  onExitSilly: () => void;
}

export const SillyModeOverlay: React.FC<SillyModeOverlayProps> = ({
  active,
  onExitSilly,
}) => {
  const [muted, setMuted] = useState(false);
  const [pops, setPops] = useState<ReactionPop[]>([]);
  const [squished, setSquished] = useState(false);
  const [squeakCount, setSqueakCount] = useState(0);
  const [duckQuip, setDuckQuip] = useState<string>('Squeeze me for a squeak!');
  const [showQuip, setShowQuip] = useState(true);

  const nextIdRef = useRef(1);
  const quipTimerRef = useRef<number | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const spawnPop = useCallback((x: number, y: number, forcedText?: string) => {
    const pick = CLICK_REACTIONS[Math.floor(Math.random() * CLICK_REACTIONS.length)];
    const id = nextIdRef.current++;
    const tilt = Math.round((Math.random() - 0.5) * 22);

    const clampedX = Math.max(48, Math.min(window.innerWidth - 48, x));
    const clampedY = Math.max(48, Math.min(window.innerHeight - 48, y));

    setPops((prev) => [
      ...prev.slice(-10),
      {
        id,
        x: clampedX,
        y: clampedY,
        text: forcedText || pick.text,
        colorClass: pick.colorClass,
        tilt,
      },
    ]);

    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 900);
  }, []);

  // Trigger silly squeaks and floating reaction pops on interactive clicks
  useEffect(() => {
    if (!active) {
      setPops([]);
      return;
    }

    // Welcome squeak when entering Silly Mode!
    if (!mutedRef.current) {
      playRubberDuckSqueak();
    }
    setDuckQuip('SQUEAK! Silly Mode activated!');
    setShowQuip(true);

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Skip clicks on the duck buddy controls themselves (handled separately)
      if (target.closest('[data-silly-buddy="true"]')) return;

      const interactive = target.closest('button, a, article, [role="tab"], input, select');
      if (!interactive) return;

      if (!mutedRef.current) {
        const sound = playRandomSillySound();
        const label =
          sound === 'squeak'
            ? 'SQUEAK!'
            : sound === 'boing'
              ? 'BOING!'
              : sound === 'honk'
                ? 'HONK!'
                : 'POP!';
        spawnPop(e.clientX, e.clientY, Math.random() < 0.5 ? label : undefined);
      } else {
        spawnPop(e.clientX, e.clientY);
      }
    };

    document.addEventListener('click', handleGlobalClick, true);
    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, [active, spawnPop]);

  if (!active) return null;

  const handleSqueezeDuck = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSquished(true);
    window.setTimeout(() => setSquished(false), 210);

    const nextCount = squeakCount + 1;
    setSqueakCount(nextCount);

    if (!muted) {
      if (nextCount % 5 === 0) {
        playSillyHonk();
      } else if (nextCount % 3 === 0) {
        playCartoonBoing();
      } else {
        playRubberDuckSqueak();
      }
    }

    const rect = e.currentTarget.getBoundingClientRect();
    spawnPop(
      rect.left + rect.width / 2 + (Math.random() - 0.5) * 32,
      rect.top - 6,
      nextCount % 5 === 0 ? 'MEGA HONK!' : 'SQUEAK!'
    );

    const quip = DUCK_QUIPS[nextCount % DUCK_QUIPS.length];
    setDuckQuip(quip);
    setShowQuip(true);
    if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    quipTimerRef.current = window.setTimeout(() => setShowQuip(false), 3400);
  };

  return (
    <>
      {/* Floating Click Reaction Pops (pointer-events-none so nothing is ever blocked) */}
      <div
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        aria-hidden="true"
      >
        {pops.map((pop) => (
          <span
            key={pop.id}
            style={{
              left: `${pop.x}px`,
              top: `${pop.y}px`,
              ['--silly-tilt' as string]: `${pop.tilt}deg`,
            }}
            className={`silly-reaction-pop fixed -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 px-2.5 py-1 font-display text-xs font-extrabold tracking-wide shadow-[0_4px_0_rgba(15,23,42,0.9)] ${pop.colorClass}`}
          >
            {pop.text}
          </span>
        ))}
      </div>

      {/* Floating Workshop Squeaky Rubber Duck Toy Buddy */}
      <div
        data-silly-buddy="true"
        className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5"
      >
        {showQuip && (
          <div className="max-w-[230px] rounded-xl border-2 border-slate-950 bg-yellow-300 px-3 py-2 text-xs font-bold leading-snug text-slate-950 shadow-[0_4px_0_#0f172a]">
            {duckQuip}
          </div>
        )}

        <div className="flex items-center gap-1.5 rounded-full border-2 border-slate-950 bg-[#1B2845] p-1.5 shadow-[0_6px_0_#0f172a]">
          <button
            type="button"
            onClick={handleSqueezeDuck}
            aria-label="Squeeze the workshop rubber duck squeaky toy"
            title="Squeeze me!"
            className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-950 bg-yellow-300 transition-transform duration-150 hover:scale-105 cursor-pointer ${
              squished ? 'scale-x-125 scale-y-75' : 'scale-100'
            }`}
          >
            {/* Cute Custom SVG Workshop Goggle Rubber Duck */}
            <svg
              viewBox="0 0 48 48"
              className="h-9 w-9"
              fill="none"
              aria-hidden="true"
            >
              {/* Body */}
              <path
                d="M10 31C10 24.5 16 22 24 22C32 22 38 24.5 38 31C38 36.5 33 40 24 40C15 40 10 36.5 10 31Z"
                fill="#FACC15"
                stroke="#0F172A"
                strokeWidth="2.4"
              />
              {/* Wing */}
              <path
                d="M17 29C21 28 26 29.5 27 33C23 35.5 17.5 34.5 16 31.5"
                fill="#FDE047"
                stroke="#0F172A"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Head */}
              <circle
                cx="26"
                cy="16.5"
                r="9.5"
                fill="#FACC15"
                stroke="#0F172A"
                strokeWidth="2.4"
              />
              {/* Science Goggles Band */}
              <path d="M17 13.5H35" stroke="#0F172A" strokeWidth="2.5" />
              {/* Goggle Lenses */}
              <circle cx="22.5" cy="13.5" r="3.4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
              <circle cx="30" cy="13.5" r="3.4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
              {/* Happy Sparkle Eyes */}
              <circle cx="23" cy="13.5" r="1.1" fill="#0F172A" />
              <circle cx="30.5" cy="13.5" r="1.1" fill="#0F172A" />
              {/* Orange Bill */}
              <path
                d="M34.5 17.5C38.5 17 41.5 18.5 41.5 20.5C41.5 22.3 38 23.2 34 22.5Z"
                fill="#FB923C"
                stroke="#0F172A"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            {squeakCount > 0 && (
              <span className="absolute -left-1.5 -top-1.5 rounded-full border-2 border-slate-950 bg-rose-400 px-1.5 py-0.5 font-mono text-[10px] font-black leading-none text-slate-950 tabular-nums">
                {squeakCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute squeaky toy sounds' : 'Mute squeaky toy sounds'}
            title={muted ? 'Unmute squeaks' : 'Mute squeaks'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-yellow-200 hover:bg-white/20 hover:text-white cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onExitSilly}
            aria-label="Exit Silly Mode"
            title="Exit Silly Mode"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-rose-500/80 text-white hover:bg-rose-400 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
};

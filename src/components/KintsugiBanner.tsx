/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import act1FractureImg from '../assets/images/kintsugi_act1_fracture_1795855976980.jpg';
import act2HandsImg from '../assets/images/kintsugi_act2_hands_1795855978101.jpg';
import act3GoldSeamImg from '../assets/images/kintsugi_act3_gold_seam_1795855979872.jpg';
import act4UnbrokenImg from '../assets/images/kintsugi_act4_unbroken_1795855979834.jpg';

const ACT_DURATION_SEC = 6.0; // Slower, deeply dramatic 6s per act (24s full meditative cycle)
const TOTAL_ACTS = 4;
const LOOP_DURATION_SEC = ACT_DURATION_SEC * TOTAL_ACTS; // 24.0s
const DISSOLVE_SEC = 2.0; // Velvety 2-second filmic cross-dissolve between acts
const REDUCED_MOTION_REST_TIME = 20.6; // Act IV: restored bowl resting calmly in gold light

interface CinematicAct {
  index: number;
  label: string;
  title: string;
  src: string;
  alt: string;
  objectPosition: string;
  startScale: number;
  endScale: number;
  startX: number;
  endX: number;
  startY: number;
  endY: number;
}

const CINEMATIC_ACTS: CinematicAct[] = [
  {
    index: 0,
    label: 'ACT I · THE FRACTURE',
    title: 'Fracture',
    src: act1FractureImg,
    alt: 'Shattered dark stoneware ceramic bowl resting on wet obsidian slate in dramatic chiaroscuro light',
    objectPosition: 'center 52%',
    startScale: 1.07,
    endScale: 1.01,
    startX: -0.6,
    endX: 0.4,
    startY: -0.8,
    endY: 0.4,
  },
  {
    index: 1,
    label: 'ACT II · HONEST HANDS',
    title: 'Reassembly',
    src: act2HandsImg,
    alt: 'Weathered working artisan hands gently fitting broken stoneware shards back into alignment on dark slate',
    objectPosition: 'center 46%',
    startScale: 1.01,
    endScale: 1.075,
    startX: 0.5,
    endX: -0.4,
    startY: 0.5,
    endY: -0.4,
  },
  {
    index: 2,
    label: 'ACT III · 24K GOLD LACQUER',
    title: 'Molten Gold',
    src: act3GoldSeamImg,
    alt: 'Monochrome artisan hands steadying the stoneware bowl while a brush paints glowing 24-karat gold into the cracks',
    objectPosition: 'center 44%',
    startScale: 1.07,
    endScale: 1.01,
    startX: -0.5,
    endX: 0.5,
    startY: -0.4,
    endY: 0.4,
  },
  {
    index: 3,
    label: 'ACT IV · REPAIRED WITH GOLD',
    title: 'Unbroken',
    src: act4UnbrokenImg,
    alt: 'Restored charcoal stoneware tea bowl glowing with authentic hammered 24-karat gold Kintsugi veins on dark slate',
    objectPosition: 'center 50%',
    startScale: 1.0,
    endScale: 1.06,
    startX: 0.0,
    endX: 0.0,
    startY: 0.6,
    endY: -0.6,
  },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

/**
 * Computes smooth cross-dissolve opacity for act `idx` at loop time `t` (0..24s),
 * wrapping seamlessly from Act IV back into Act I.
 */
function getActOpacity(idx: number, t: number): number {
  const start = idx * ACT_DURATION_SEC;
  const end = start + ACT_DURATION_SEC;
  const halfDissolve = DISSOLVE_SEC / 2;

  // Distance inside the circular [0, LOOP_DURATION_SEC) timeline
  const distFromStart = ((t - start) % LOOP_DURATION_SEC + LOOP_DURATION_SEC) % LOOP_DURATION_SEC;

  // Fade in across [start - halfDissolve, start + halfDissolve]
  const distBeforeStart =
    ((start - t) % LOOP_DURATION_SEC + LOOP_DURATION_SEC) % LOOP_DURATION_SEC;
  if (distBeforeStart <= halfDissolve) {
    return smoothstep((halfDissolve - distBeforeStart) / DISSOLVE_SEC);
  }
  if (distFromStart <= halfDissolve) {
    return smoothstep((halfDissolve + distFromStart) / DISSOLVE_SEC);
  }

  // Fully visible middle of the act
  if (t >= start + halfDissolve && t <= end - halfDissolve) {
    return 1;
  }

  // Fade out across [end - halfDissolve, end + halfDissolve]
  const distToEnd = ((end - t) % LOOP_DURATION_SEC + LOOP_DURATION_SEC) % LOOP_DURATION_SEC;
  if (distToEnd <= halfDissolve) {
    return smoothstep((halfDissolve + distToEnd) / DISSOLVE_SEC);
  }
  const distPastEnd = ((t - end) % LOOP_DURATION_SEC + LOOP_DURATION_SEC) % LOOP_DURATION_SEC;
  if (distPastEnd <= halfDissolve) {
    return smoothstep((halfDissolve - distPastEnd) / DISSOLVE_SEC);
  }

  return 0;
}

/**
 * Computes subtle Ken Burns camera progress (0..1) across an act's active lifespan
 */
function getActCameraProgress(idx: number, t: number): number {
  const start = idx * ACT_DURATION_SEC - DISSOLVE_SEC / 2;
  const span = ACT_DURATION_SEC + DISSOLVE_SEC;
  const elapsed = ((t - start) % LOOP_DURATION_SEC + LOOP_DURATION_SEC) % LOOP_DURATION_SEC;
  return clamp01(elapsed / span);
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  kind: 'mote' | 'spark' | 'filament';
}

interface BurstEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  bornAt: number;
  life: number;
}

function createGoldMotes(count: number): DustMote[] {
  const motes: DustMote[] = [];
  for (let i = 0; i < count; i += 1) {
    // Deterministic pseudo-random distribution for consistent serene aesthetics
    const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const f1 = seed - Math.floor(seed);
    const seed2 = Math.sin(i * 39.346 + 11.135) * 24634.6345;
    const f2 = seed2 - Math.floor(seed2);
    const seed3 = Math.sin(i * 73.156 + 52.891) * 19531.1234;
    const f3 = seed3 - Math.floor(seed3);

    const kind: DustMote['kind'] =
      i % 6 === 0 ? 'spark' : i % 5 === 0 ? 'filament' : 'mote';

    motes.push({
      x: 0.16 + f1 * 0.68,
      y: f2,
      r: kind === 'spark' ? 1.4 + f3 * 1.9 : 0.9 + f3 * 2.1,
      speedY: kind === 'filament' ? 0.02 + f1 * 0.022 : 0.012 + f1 * 0.018,
      driftX: (f2 - 0.5) * 0.016,
      phase: f3 * Math.PI * 2,
      alpha: kind === 'spark' ? 0.42 + f1 * 0.48 : 0.25 + f1 * 0.55,
      kind,
    });
  }
  return motes;
}

const GOLD_DUST_MOTES = createGoldMotes(48);

export const KintsugiBanner: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<BurstEmber[]>([]);

  // Default directly to the built-in 4-act fine-art photographic Kintsugi sequence
  // until an exported /videos/kintsugi-loop.mp4 asset is committed (prevents 404 console errors).
  const [useProceduralFallback, setUseProceduralFallback] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeSec, setTimeSec] = useState<number>(0);

  // Detect prefers-reduced-motion on mount
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = (reduced: boolean) => {
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIsPaused(true);
        setTimeSec(REDUCED_MOTION_REST_TIME);
      }
    };
    apply(mq.matches);
    const listener = (e: MediaQueryListEvent) => apply(e.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', listener);
      return () => mq.removeEventListener('change', listener);
    }
    if (typeof mq.addListener === 'function') {
      mq.addListener(listener);
      return () => mq.removeListener(listener);
    }
    return undefined;
  }, []);

  // Control optional Adobe MP4 video playback when present
  useEffect(() => {
    if (!videoReady || useProceduralFallback || !videoRef.current) return;
    if (isPaused) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {
        // Autoplay restriction handled gracefully
      });
    }
  }, [isPaused, useProceduralFallback, videoReady]);

  // Smooth 60fps 24-second meditative cinema clock
  useEffect(() => {
    if (videoReady || isPaused) return;

    let rafId = 0;
    let lastTs: number | null = null;

    const tick = (ts: number) => {
      if (lastTs !== null) {
        const dt = Math.min(0.1, (ts - lastTs) / 1000);
        setTimeSec((prev) => (prev + dt) % LOOP_DURATION_SEC);
      }
      lastTs = ts;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [videoReady, isPaused]);

  // Gold aura intensity awakens smoothly during Act III (12s–18s) and glows through Act IV (18s–24s)
  const goldAtmosphere =
    timeSec < 11.2
      ? 0
      : timeSec < 14.5
        ? smoothstep((timeSec - 11.2) / 3.3)
        : timeSec < 22.4
          ? 1
          : 1 - smoothstep((timeSec - 22.4) / 1.6);

  // Render dual-layer 24k gold-leaf dust bokeh, calligraphic diamond micro-sparks & scrubber ember bursts
  useEffect(() => {
    if (videoReady) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Subtle ambient ember whisper even in Acts I & II (0.16 floor), blooming to full 24k radiance in Acts III & IV
    const effectiveAtmosphere = Math.max(0.16, goldAtmosphere);

    for (const mote of GOLD_DUST_MOTES) {
      const yFrac = ((mote.y - timeSec * mote.speedY) % 1 + 1) % 1;
      const xFrac =
        mote.x + Math.sin(timeSec * 0.45 + mote.phase) * 0.018 + mote.driftX * (1 - yFrac);
      const px = xFrac * width;
      const py = yFrac * height;

      // Soft vertical fade near top & bottom borders
      const edgeFade = Math.sin(yFrac * Math.PI);
      const twinkle = 0.62 + 0.38 * Math.sin(timeSec * 1.35 + mote.phase);
      const alpha = mote.alpha * edgeFade * twinkle * effectiveAtmosphere * 0.88;

      if (alpha <= 0.012) continue;

      if (mote.kind === 'spark' && goldAtmosphere > 0.15) {
        // Calligraphic 4-point gold diamond glint
        const arm = mote.r * 3.1;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(timeSec * 0.4 + mote.phase) * 0.4);
        const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, arm * 1.45);
        halo.addColorStop(0, `rgba(254, 249, 195, ${alpha})`);
        halo.addColorStop(0.5, `rgba(245, 158, 11, ${alpha * 0.48})`);
        halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, arm * 1.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 251, 235, ${Math.min(1, alpha * 1.15)})`;
        ctx.beginPath();
        ctx.moveTo(0, -arm);
        ctx.quadraticCurveTo(0.45, -0.45, arm, 0);
        ctx.quadraticCurveTo(0.45, 0.45, 0, arm);
        ctx.quadraticCurveTo(-0.45, 0.45, -arm, 0);
        ctx.quadraticCurveTo(-0.45, -0.45, 0, -arm);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (mote.kind === 'filament') {
        // Rising fine molten-gold filament streak
        const len = 7 + mote.r * 3.5;
        const streakGrad = ctx.createLinearGradient(px, py, px, py + len);
        streakGrad.addColorStop(0, `rgba(254, 240, 138, ${alpha * 0.9})`);
        streakGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = 1.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - mote.driftX * 18, py + len);
        ctx.stroke();
      } else {
        const grad = ctx.createRadialGradient(px, py, 0, px, py, mote.r * 3.2);
        grad.addColorStop(0, `rgba(254, 240, 138, ${alpha})`);
        grad.addColorStop(0.45, `rgba(245, 158, 11, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, mote.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Render any active interactive act-scrubber gold ember bursts
    if (burstRef.current.length > 0) {
      const nowMs = performance.now();
      const alive: BurstEmber[] = [];
      for (const b of burstRef.current) {
        const ageSec = (nowMs - b.bornAt) / 1000;
        if (ageSec >= b.life) continue;
        alive.push(b);
        const progress = ageSec / b.life;
        const fade = (1 - progress) * (1 - progress);
        const bx = b.x * width + b.vx * ageSec;
        const by = b.y * height + b.vy * ageSec + 18 * ageSec * ageSec;
        const radius = b.r * (1 - progress * 0.35);

        const bGrad = ctx.createRadialGradient(bx, by, 0, bx, by, radius * 3.2);
        bGrad.addColorStop(0, `rgba(254, 249, 195, ${fade * 0.95})`);
        bGrad.addColorStop(0.5, `rgba(245, 184, 65, ${fade * 0.55})`);
        bGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(bx, by, radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      burstRef.current = alive;
    }
  }, [timeSec, goldAtmosphere, videoReady]);

  const activeActIndex = Math.min(
    TOTAL_ACTS - 1,
    Math.floor(timeSec / ACT_DURATION_SEC)
  );
  const activeAct = CINEMATIC_ACTS[activeActIndex];

  // Slow meditative caption reveal during Act IV (18.2s -> 23.0s)
  let captionOpacity = 0;
  if (timeSec >= 18.0 && timeSec < 19.6) {
    captionOpacity = smoothstep((timeSec - 18.0) / 1.6);
  } else if (timeSec >= 19.6 && timeSec < 22.5) {
    captionOpacity = 1;
  } else if (timeSec >= 22.5 && timeSec < 23.8) {
    captionOpacity = 1 - smoothstep((timeSec - 22.5) / 1.3);
  }

  const handleTogglePlay = () => {
    setIsPaused((prev) => {
      const nextPaused = !prev;
      if (nextPaused && prefersReducedMotion) {
        setTimeSec(REDUCED_MOTION_REST_TIME);
      }
      return nextPaused;
    });
  };

  const handleJumpToAct = (actIdx: number) => {
    // Jump cleanly to the calm center of the chosen act
    setTimeSec(actIdx * ACT_DURATION_SEC + 1.2);
    if (!prefersReducedMotion) {
      const nowMs = performance.now();
      const burst: BurstEmber[] = [];
      for (let i = 0; i < 16; i += 1) {
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.25;
        const speed = 36 + Math.random() * 68;
        burst.push({
          x: 0.5 + (Math.random() - 0.5) * 0.14,
          y: 0.54 + (Math.random() - 0.5) * 0.1,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 22,
          r: 1.5 + Math.random() * 1.8,
          bornAt: nowMs,
          life: 0.75 + Math.random() * 0.45,
        });
      }
      burstRef.current = [...burstRef.current.slice(-24), ...burst];
    }
  };

  return (
    <section
      aria-label="Unbroken Press Kintsugi Philosophy Film Sequence"
      className="relative h-[260px] w-full overflow-hidden border-y border-zinc-800 bg-[#09090b] sm:h-[320px] lg:h-[380px]"
    >
      {/* PRIMARY MODE: Optional Exported Adobe After Effects MP4 */}
      {!useProceduralFallback && (
        <video
          ref={videoRef}
          src="/videos/kintsugi-loop.mp4"
          autoPlay={!prefersReducedMotion}
          loop
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
          onError={() => {
            setVideoReady(false);
            setUseProceduralFallback(true);
          }}
          className={`h-full w-full object-cover ${videoReady ? 'block' : 'hidden'}`}
        />
      )}

      {/* BUILT-IN FINE-ART PHOTOREALISTIC CINEMATIC KINTSUGI SEQUENCE */}
      {!videoReady && (
        <div className="relative h-full w-full select-none bg-[#09090b]">
          {/* Centered Cinematic Widescreen Stage so 16:9 fine-art photography sits majestically on ultra-wide monitors */}
          <div className="relative mx-auto h-full w-full max-w-[1160px] overflow-hidden">
            {CINEMATIC_ACTS.map((act) => {
              const opacity = getActOpacity(act.index, timeSec);
              if (opacity <= 0.004) return null;

              const progress = getActCameraProgress(act.index, timeSec);
              const scale = act.startScale + (act.endScale - act.startScale) * progress;
              const tx = act.startX + (act.endX - act.startX) * progress;
              const ty = act.startY + (act.endY - act.startY) * progress;

              return (
                <img
                  key={act.index}
                  src={act.src}
                  alt={act.alt}
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
                  style={{
                    opacity,
                    objectPosition: act.objectPosition,
                    transform: `translate3d(${tx}%, ${ty}%, 0) scale(${scale})`,
                  }}
                />
              );
            })}

            {/* Seamless Left & Right Obsidian Studio Edge Blend into Full-Bleed #09090b */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'linear-gradient(90deg, #09090b 0%, rgba(9,9,11,0.72) 8%, rgba(9,9,11,0) 24%, rgba(9,9,11,0) 76%, rgba(9,9,11,0.72) 92%, #09090b 100%)',
              }}
            />

            {/* Subtle Top & Bottom Film Vignette for Caption Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'linear-gradient(180deg, rgba(9,9,11,0.62) 0%, rgba(9,9,11,0) 24%, rgba(9,9,11,0) 64%, rgba(9,9,11,0.88) 100%)',
              }}
            />
          </div>

          {/* Warm Subtle 24k Gold Light Bloom During Acts III & IV */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-700"
            style={{
              opacity: goldAtmosphere * 0.28,
              background:
                'radial-gradient(ellipse 42% 58% at 50% 52%, rgba(245, 158, 11, 0.32), rgba(245, 158, 11, 0.06) 55%, rgba(9, 9, 11, 0) 80%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Floating 24k Gold-Leaf Dust Motes Canvas (Acts III & IV) */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          />

          {/* Subtle Comic-Book Halftone Vignettes at Far Outer Left & Right Edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 bg-halftone-dark opacity-55 sm:w-40 lg:w-56"
            style={{
              maskImage: 'linear-gradient(to right, rgba(0,0,0,1), rgba(0,0,0,0))',
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1), rgba(0,0,0,0))',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 bg-halftone-dark opacity-55 sm:w-40 lg:w-56"
            style={{
              maskImage: 'linear-gradient(to left, rgba(0,0,0,1), rgba(0,0,0,0))',
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1), rgba(0,0,0,0))',
            }}
          />

          {/* Crisp 1px Fine-Art Panel Border + Corner Art-Deco Gold Brackets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 z-20 border border-white/10 sm:inset-3.5"
          >
            <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-amber-400/60" />
            <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-amber-400/60" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-amber-400/60" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-amber-400/60" />
          </div>

          {/* Subtle Top-Left Editorial Act Stamp */}
          <div className="pointer-events-none absolute left-5 top-4 z-30 hidden sm:block">
            <span className="inline-flex items-center gap-2 rounded-sm border border-amber-400/20 bg-zinc-950/65 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-amber-200/90 backdrop-blur-sm drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.85)]" />
              <span>{activeAct.label}</span>
            </span>
          </div>

          {/* ACT IV Meditative Caption Reveal */}
          <div
            className="pointer-events-none absolute inset-x-6 bottom-12 z-30 flex justify-center sm:bottom-7"
            style={{ opacity: captionOpacity }}
          >
            <p className="max-w-3xl text-center font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-amber-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-xs lg:text-sm">
              &ldquo;UNBROKEN DOESN&rsquo;T MEAN NEVER BROKEN — IT MEANS REPAIRED WITH GOLD.&rdquo;
            </p>
          </div>

          {/* Discreet Bottom-Left Interactive 4-Act Film Scrubber (44px ergonomic hitboxes) */}
          <div
            className="absolute bottom-1 left-2.5 z-30 flex items-center sm:bottom-2 sm:left-4"
            role="group"
            aria-label="Kintsugi film acts"
          >
            {CINEMATIC_ACTS.map((act) => {
              const isCurrent = act.index === activeActIndex;
              return (
                <button
                  key={act.index}
                  type="button"
                  onClick={() => handleJumpToAct(act.index)}
                  aria-label={`Jump to ${act.label}`}
                  title={act.label}
                  className="group flex min-h-[44px] min-w-[26px] items-center justify-center px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-7 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)]'
                        : 'w-2.5 bg-zinc-500/80 group-hover:w-4 group-hover:bg-amber-200/85'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Subtle Golden Progress Filament along the bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/5"
          >
            <div
              className="h-full bg-gradient-to-r from-amber-600/70 via-amber-400 to-yellow-200 shadow-[0_0_8px_rgba(245,158,11,0.7)]"
              style={{ width: `${(timeSec / LOOP_DURATION_SEC) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Discreet Bottom-Right Accessibility Pause / Play Pill Button */}
      <button
        type="button"
        onClick={handleTogglePlay}
        aria-pressed={isPaused}
        aria-label={isPaused ? 'Play Kintsugi banner animation' : 'Pause Kintsugi banner animation'}
        className="forge-cta-ghost absolute bottom-3 right-3 z-30 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/85 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-wider uppercase text-zinc-200 backdrop-blur-md hover:border-amber-400/60 hover:text-amber-200 cursor-pointer sm:bottom-4 sm:right-5"
      >
        {isPaused ? (
          <>
            <Play className="h-3 w-3 text-amber-400" aria-hidden="true" />
            <span>Play</span>
          </>
        ) : (
          <>
            <Pause className="h-3 w-3 text-amber-400" aria-hidden="true" />
            <span>Pause</span>
          </>
        )}
      </button>
    </section>
  );
};

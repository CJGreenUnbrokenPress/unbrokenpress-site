/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Flame, Volume2, VolumeX, X } from 'lucide-react';
import {
  CaveSoundKind,
  playCaveSound,
  startCaveAmbience,
  stopCaveAmbience,
} from '../utils/caveAudio';

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

interface WaterDropVisual {
  x: number;
  y: number;
  vy: number;
  splashRadius: number;
  splashed: boolean;
  alpha: number;
}

interface SparkVisual {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface BatVisual {
  x: number;
  y: number;
  vx: number;
  vy: number;
  flapPhase: number;
  scale: number;
  life: number;
}

interface LampPassState {
  active: boolean;
  startTime: number;
  duration: number;
  direction: 1 | -1; // 1 = left-to-right, -1 = right-to-left
  yNorm: number; // Restricted to bottom one-third corridor band (0.79..0.88)
  wanderPhase: number;
}

interface CreepyEyesState {
  active: boolean;
  startTime: number;
  duration: number;
  corner: 0 | 1 | 2 | 3; // 0: top-left, 1: top-right, 2: bottom-left, 3: bottom-right
}

interface UnbrokenMineOverlayProps {
  active: boolean;
  onExitUnbroken: () => void;
}

// Keep cave bats genuinely rare (1-in-10 encounters) so drips & pickaxe work set the calm mine cadence
const SOUND_CYCLE: CaveSoundKind[] = [
  'drip',
  'pickaxe',
  'drip',
  'pickaxe',
  'drip',
  'pickaxe',
  'drip',
  'pickaxe',
  'drip',
  'bat',
];

const SOUND_LABELS: Record<CaveSoundKind, string> = {
  drip: 'Water dripping',
  pickaxe: 'Pickaxe in shaft',
  bat: 'Bat echolocation',
};

export const UnbrokenMineOverlay: React.FC<UnbrokenMineOverlayProps> = ({
  active,
  onExitUnbroken,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [statusLabel, setStatusLabel] = useState<string>('Deep Mine Shaft');

  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const lampPassRef = useRef<LampPassState>({
    active: false,
    startTime: 0,
    duration: 7400,
    direction: 1,
    yNorm: 0.83,
    wanderPhase: 0,
  });

  const dropsRef = useRef<WaterDropVisual[]>([]);
  const sparksRef = useRef<SparkVisual[]>([]);
  const batsRef = useRef<BatVisual[]>([]);
  const creepyEyesRef = useRef<CreepyEyesState>({
    active: false,
    startTime: 0,
    duration: 2150,
    corner: 0,
  });

  const triggerLampPass = useCallback((customDirection?: 1 | -1) => {
    const dir: 1 | -1 = customDirection ?? (Math.random() < 0.5 ? 1 : -1);
    lampPassRef.current = {
      active: true,
      startTime: performance.now(),
      duration: 6800 + Math.random() * 2400, // Slow, deliberate underground walk
      direction: dir,
      yNorm: 0.79 + Math.random() * 0.09, // Lower third of the viewport
      wanderPhase: Math.random() * Math.PI * 2,
    };
    setStatusLabel('Miner lamp passing…');
  }, []);

  const spawnVisualForSound = useCallback((kind: CaveSoundKind) => {
    if (typeof window === 'undefined') return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (kind === 'drip') {
      dropsRef.current.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: 0,
        vy: 5.5 + Math.random() * 2.5,
        splashRadius: 2,
        splashed: false,
        alpha: 0.85,
      });
    } else if (kind === 'pickaxe') {
      const fromLeft = Math.random() < 0.5;
      const originX = fromLeft ? 18 + Math.random() * 70 : w - 18 - Math.random() * 70;
      const originY = h * (0.28 + Math.random() * 0.44);
      const count = 9 + Math.floor(Math.random() * 6);
      for (let i = 0; i < count; i++) {
        const angle = fromLeft
          ? -0.9 + Math.random() * 1.8
          : Math.PI - 0.9 + Math.random() * 1.8;
        const speed = 2.4 + Math.random() * 4.5;
        sparksRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          life: 0,
          maxLife: 24 + Math.random() * 20,
        });
      }
    } else if (kind === 'bat') {
      // Spawn at most one lone distant bat so the mine stays atmospheric rather than busy
      if (batsRef.current.length > 0) return;
      const fromLeft = Math.random() < 0.5;
      batsRef.current.push({
        x: fromLeft ? -34 : w + 34,
        y: 68 + Math.random() * Math.min(150, h * 0.2),
        vx: (fromLeft ? 1 : -1) * (3.8 + Math.random() * 1.4),
        vy: (Math.random() - 0.5) * 0.55,
        flapPhase: Math.random() * Math.PI * 2,
        scale: 0.68 + Math.random() * 0.28,
        life: 0,
      });
    }
  }, []);

  // Manage underground audio & passing lamp sequentially with a 3–6 second quiet gap between effects
  useEffect(() => {
    if (!active) {
      stopCaveAmbience();
      return;
    }

    if (!muted) {
      startCaveAmbience();
    } else {
      stopCaveAmbience();
    }

    let cycleIndex = 0;
    let soundsSinceLamp = 0;
    let nextEffectTimer: number | null = null;
    let statusResetTimer: number | null = null;

    const SOUND_EFFECT_DURATION_MS: Record<CaveSoundKind, number> = {
      drip: 1450,
      pickaxe: 1700,
      bat: 2100,
    };

    const randomQuietGapMs = () => 3000 + Math.random() * 3000;

    const scheduleIdleStatus = (afterMs: number) => {
      if (statusResetTimer) window.clearTimeout(statusResetTimer);
      statusResetTimer = window.setTimeout(() => {
        setStatusLabel('Deep Mine Shaft');
      }, afterMs);
    };

    const runNextEffect = () => {
      // Every 3rd effect, sweep a passing miner's headlamp instead of overlapping with a sound
      const shouldPassLamp = soundsSinceLamp >= 3;

      if (shouldPassLamp) {
        soundsSinceLamp = 0;
        triggerLampPass();
        const lampDuration = lampPassRef.current.duration;
        scheduleIdleStatus(lampDuration);
        nextEffectTimer = window.setTimeout(
          runNextEffect,
          lampDuration + randomQuietGapMs()
        );
        return;
      }

      // Rotate cleanly across water drip, pickaxe, and bat squeak
      const kind = SOUND_CYCLE[cycleIndex % SOUND_CYCLE.length];
      cycleIndex += 1;
      soundsSinceLamp += 1;

      setStatusLabel(SOUND_LABELS[kind]);
      spawnVisualForSound(kind);
      if (!mutedRef.current) {
        playCaveSound(kind);
      }

      const effectDuration = SOUND_EFFECT_DURATION_MS[kind];
      scheduleIdleStatus(effectDuration);
      nextEffectTimer = window.setTimeout(
        runNextEffect,
        effectDuration + randomQuietGapMs()
      );
    };

    // Ease into the cavern with a calm initial pause before the first effect populates
    setStatusLabel('Deep Mine Shaft');
    nextEffectTimer = window.setTimeout(runNextEffect, 2500 + Math.random() * 1500);

    // If user entered via saved cookie before interaction, resume WebAudio on first click/key
    const unlockOnGesture = () => {
      if (!mutedRef.current) {
        startCaveAmbience();
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });

    return () => {
      if (nextEffectTimer) window.clearTimeout(nextEffectTimer);
      if (statusResetTimer) window.clearTimeout(statusResetTimer);
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      stopCaveAmbience();
    };
  }, [active, muted, spawnVisualForSound, triggerLampPass]);

  // Canvas loop: underground cavern vignette, passing miner headlamp flash, dust motes, drips, sparks & bats
  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const moteCount = width < 768 ? 38 : 72;
    const motes: DustMote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.25,
      r: 0.9 + Math.random() * 1.9,
      alpha: 0.12 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawCavernVignette = (flicker: number) => {
      // Deep stone tunnel shadows framing the edges while keeping page content crisp
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.28,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(0.68, 'rgba(6, 7, 10, 0.22)');
      vig.addColorStop(1, `rgba(2, 3, 5, ${(0.64 + flicker * 0.04).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      // Subtle warm distant mine-wall lantern glow at top-left timber support
      const wallLantern = ctx.createRadialGradient(
        width * 0.06,
        height * 0.16,
        8,
        width * 0.06,
        height * 0.16,
        Math.min(width * 0.4, 340)
      );
      wallLantern.addColorStop(0, `rgba(245, 176, 65, ${(0.08 + flicker * 0.035).toFixed(3)})`);
      wallLantern.addColorStop(1, 'rgba(245, 176, 65, 0)');
      ctx.fillStyle = wallLantern;
      ctx.fillRect(0, 0, width, height);
    };

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      drawCavernVignette(0);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now / 1000;
      const flicker = Math.sin(elapsed * 5.2) * 0.4 + Math.sin(elapsed * 11.7) * 0.25;

      ctx.clearRect(0, 0, width, height);
      drawCavernVignette(flicker);

      // Passing Miner Headlamp — restricted to the bottom one-third of the screen,
      // slowly walking while wandering between illuminating the back wall and briefly flashing at the viewer
      let lampX = -9999;
      let lampY = -9999;
      let lampStrength = 0;

      const pass = lampPassRef.current;
      if (pass.active) {
        const progress = (now - pass.startTime) / pass.duration;
        if (progress >= 1) {
          pass.active = false;
        } else {
          const bandTop = height * (2 / 3);
          const bandHeight = height - bandTop;
          const travel = pass.direction === 1 ? progress : 1 - progress;

          // Slow deliberate footsteps + subtle vertical wander inside the lower third
          const footstepBob = Math.abs(Math.sin(progress * Math.PI * 14)) * 11;
          const wanderY = Math.sin(progress * Math.PI * 4.4 + pass.wanderPhase) * 12;
          lampX = -width * 0.14 + travel * (width * 1.28);
          lampY = Math.max(
            bandTop + bandHeight * 0.28,
            Math.min(height - 26, height * pass.yNorm - footstepBob + wanderY)
          );

          const envelope = Math.sin(progress * Math.PI);

          // Alternate gaze between looking back at the cavern wall and briefly flashing toward the user
          const glanceCenters = [0.27, 0.56, 0.8];
          let userFlash = 0;
          for (let g = 0; g < glanceCenters.length; g++) {
            const peak = Math.exp(-Math.pow((progress - glanceCenters[g]) / 0.042, 2));
            if (peak > userFlash) userFlash = peak;
          }
          userFlash *= envelope;

          // Wandering head-turn wave for back-wall sweeping light when not looking directly at the viewer
          const headSweep = Math.sin(progress * Math.PI * 5.6 + pass.wanderPhase);
          const wallGaze = envelope * (1 - userFlash * 0.55);
          lampStrength = Math.min(1.25, wallGaze * 0.72 + userFlash * 0.95);

          ctx.save();
          // Strictly confine all lamp light to the bottom one-third of the viewport
          ctx.beginPath();
          ctx.rect(0, bandTop, width, bandHeight);
          ctx.clip();
          ctx.globalCompositeOperation = 'screen';

          // 1. Wandering Back-Wall Wash (shifts ahead/behind the walker as they inspect the tunnel wall)
          const wallTargetX =
            lampX + pass.direction * (95 + headSweep * 125) + headSweep * 40;
          const wallTargetY = Math.max(
            bandTop + bandHeight * 0.34,
            Math.min(height - 14, lampY + Math.cos(progress * Math.PI * 6.2 + pass.wanderPhase) * 26)
          );
          const wallRadius = Math.min(bandHeight * 0.92, Math.max(150, width * 0.26));

          const wallGrad = ctx.createRadialGradient(
            wallTargetX,
            wallTargetY,
            12,
            wallTargetX,
            wallTargetY,
            wallRadius
          );
          wallGrad.addColorStop(0, `rgba(255, 212, 128, ${(0.24 * wallGaze).toFixed(3)})`);
          wallGrad.addColorStop(0.45, `rgba(224, 146, 54, ${(0.13 * wallGaze).toFixed(3)})`);
          wallGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = wallGrad;
          ctx.fillRect(0, bandTop, width, bandHeight);

          // Wandering directional beam cone along the lower stone wall
          const coneSpan = Math.min(width * 0.36, 360) * (0.72 + Math.abs(headSweep) * 0.35);
          const coneDir = headSweep < -0.35 ? -pass.direction : pass.direction;
          const coneEndX = lampX + coneDir * coneSpan;
          const coneTiltY = headSweep * (bandHeight * 0.22);
          const coneGrad = ctx.createLinearGradient(lampX, lampY, coneEndX, wallTargetY);
          coneGrad.addColorStop(0, `rgba(255, 232, 168, ${(0.18 * wallGaze).toFixed(3)})`);
          coneGrad.addColorStop(0.65, `rgba(240, 170, 68, ${(0.07 * wallGaze).toFixed(3)})`);
          coneGrad.addColorStop(1, 'rgba(240, 170, 68, 0)');

          ctx.beginPath();
          ctx.moveTo(lampX, lampY - 8);
          ctx.lineTo(
            coneEndX,
            Math.max(bandTop + 14, lampY - bandHeight * 0.34 + coneTiltY)
          );
          ctx.lineTo(
            coneEndX,
            Math.min(height, lampY + bandHeight * 0.42 + coneTiltY)
          );
          ctx.lineTo(lampX, lampY + 8);
          ctx.closePath();
          ctx.fillStyle = coneGrad;
          ctx.fill();

          // Soft ambient lantern pool right around the slowly walking miner
          const walkerRadius = Math.min(bandHeight * 0.72, 175);
          const walkerGrad = ctx.createRadialGradient(
            lampX,
            lampY,
            4,
            lampX,
            lampY,
            walkerRadius
          );
          walkerGrad.addColorStop(0, `rgba(255, 238, 190, ${(0.24 * envelope).toFixed(3)})`);
          walkerGrad.addColorStop(0.45, `rgba(232, 160, 66, ${(0.11 * envelope).toFixed(3)})`);
          walkerGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = walkerGrad;
          ctx.fillRect(0, bandTop, width, bandHeight);

          // 2. Brief Bright "Looking at the User" Flash & Lens Flare Glint
          if (userFlash > 0.05) {
            const flashRadius = Math.min(bandHeight * 0.88, 235) * (0.6 + userFlash * 0.45);
            const flashGrad = ctx.createRadialGradient(
              lampX,
              lampY,
              2,
              lampX,
              lampY,
              flashRadius
            );
            flashGrad.addColorStop(0, `rgba(255, 252, 235, ${(0.58 * userFlash).toFixed(3)})`);
            flashGrad.addColorStop(0.24, `rgba(255, 224, 146, ${(0.32 * userFlash).toFixed(3)})`);
            flashGrad.addColorStop(0.65, `rgba(228, 148, 52, ${(0.11 * userFlash).toFixed(3)})`);
            flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = flashGrad;
            ctx.fillRect(0, bandTop, width, bandHeight);

            const streakW = Math.min(width * 0.34, 380) * userFlash;
            const flareGrad = ctx.createLinearGradient(
              lampX - streakW,
              lampY,
              lampX + streakW,
              lampY
            );
            flareGrad.addColorStop(0, 'rgba(255, 240, 186, 0)');
            flareGrad.addColorStop(0.5, `rgba(255, 250, 228, ${(0.55 * userFlash).toFixed(3)})`);
            flareGrad.addColorStop(1, 'rgba(255, 240, 186, 0)');
            ctx.fillStyle = flareGrad;
            ctx.fillRect(lampX - streakW, lampY - 2.5, streakW * 2, 5);
          }

          ctx.restore();
        }
      }

      // Floating subterranean dust motes (catch warm gold light when the miner's lamp passes!)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx + Math.sin(elapsed * 0.9 + m.phase) * 0.14;
        m.y += m.vy;
        if (m.y < -8) {
          m.y = height + 8;
          m.x = Math.random() * width;
        }
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;

        let glowBoost = 0;
        if (lampStrength > 0) {
          const dist = Math.hypot(m.x - lampX, m.y - lampY);
          const litRadius = Math.max(width, height) * 0.36;
          if (dist < litRadius) {
            glowBoost = (1 - dist / litRadius) * lampStrength * 0.65;
          }
        }

        const finalAlpha = Math.min(0.9, m.alpha + glowBoost);
        ctx.beginPath();
        ctx.fillStyle =
          glowBoost > 0.12
            ? `rgba(255, 226, 150, ${finalAlpha.toFixed(2)})`
            : `rgba(186, 176, 158, ${finalAlpha.toFixed(2)})`;
        ctx.arc(m.x, m.y, m.r + glowBoost * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Falling water droplets & bottom ripples
      const drops = dropsRef.current;
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        if (!d.splashed) {
          d.y += d.vy;
          d.vy += 0.22;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(165, 220, 245, ${d.alpha.toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.moveTo(d.x, d.y - 12);
          ctx.lineTo(d.x, d.y);
          ctx.stroke();

          if (d.y >= height - 18) {
            d.splashed = true;
            d.y = height - 16;
          }
        } else {
          d.splashRadius += 1.55;
          d.alpha -= 0.032;
          if (d.alpha <= 0) {
            drops.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.strokeStyle = `rgba(165, 220, 245, ${d.alpha.toFixed(2)})`;
          ctx.lineWidth = 1.2;
          ctx.ellipse(d.x, d.y, d.splashRadius, d.splashRadius * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Pickaxe strike iron sparks
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.16;
        const a = 1 - s.life / s.maxLife;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 198, 92, ${a.toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 1.8, s.y - s.vy * 1.8);
        ctx.stroke();
      }

      // Flitting cave bat silhouettes along the upper tunnel ceiling
      const bats = batsRef.current;
      for (let i = bats.length - 1; i >= 0; i--) {
        const b = bats[i];
        b.life += 1;
        b.x += b.vx;
        b.y += b.vy + Math.sin(elapsed * 14 + b.flapPhase) * 1.3;
        if (b.x < -90 || b.x > width + 90 || b.life > 300) {
          bats.splice(i, 1);
          continue;
        }
        const wingY = Math.sin(elapsed * 22 + b.flapPhase) * 6 * b.scale;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.strokeStyle = 'rgba(245, 196, 118, 0.42)';
        ctx.fillStyle = 'rgba(10, 11, 14, 0.88)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-7 * b.scale, -8 * b.scale + wingY, -15 * b.scale, wingY);
        ctx.quadraticCurveTo(-7 * b.scale, 3 * b.scale, 0, 2 * b.scale);
        ctx.quadraticCurveTo(7 * b.scale, 3 * b.scale, 15 * b.scale, wingY);
        ctx.quadraticCurveTo(7 * b.scale, -8 * b.scale + wingY, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Rare 1-in-5000 creepy eye blink peeking from just outside a shadowed screen corner
      const eyes = creepyEyesRef.current;
      if (!eyes.active && Math.random() < 1 / 5000) {
        eyes.active = true;
        eyes.startTime = now;
        eyes.duration = 2100 + Math.random() * 500;
        eyes.corner = Math.floor(Math.random() * 4) as 0 | 1 | 2 | 3;
      }

      if (eyes.active) {
        const ep = (now - eyes.startTime) / eyes.duration;
        if (ep >= 1) {
          eyes.active = false;
        } else {
          // Fade in -> stare -> quick creepy blink -> stare -> slip back into dark
          let visibility = 1;
          if (ep < 0.18) visibility = ep / 0.18;
          else if (ep > 0.8) visibility = (1 - ep) / 0.2;

          let lidOpen = 1;
          if (ep > 0.44 && ep < 0.56) {
            // Sharp blink shut and reopen
            const blinkT = (ep - 0.44) / 0.12;
            lidOpen = Math.abs(blinkT - 0.5) * 2;
          } else if (ep < 0.14) {
            lidOpen = ep / 0.14;
          } else if (ep > 0.86) {
            lidOpen = (1 - ep) / 0.14;
          }

          const isRight = eyes.corner === 1 || eyes.corner === 3;
          const isBottom = eyes.corner === 2 || eyes.corner === 3;
          // Peeking right from the dark edge of the corner
          const cx = isRight ? width - 26 : 26;
          const cy = isBottom ? height - 24 : 28;
          const tilt = isRight ? (isBottom ? 0.26 : -0.24) : isBottom ? -0.26 : 0.24;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(tilt);

          // Soft shadowy aura around the peering eyes
          const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 44);
          halo.addColorStop(0, `rgba(2, 3, 5, ${(0.88 * visibility).toFixed(3)})`);
          halo.addColorStop(1, 'rgba(2, 3, 5, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, 44, 0, Math.PI * 2);
          ctx.fill();

          const eyeOffsets = [-11, 11];
          const openH = Math.max(0.4, 5.2 * lidOpen);

          eyeOffsets.forEach((ox) => {
            // Eerie pale-amber glowing sclera/iris
            ctx.beginPath();
            ctx.moveTo(ox - 8.5, 0);
            ctx.quadraticCurveTo(ox, -openH * 1.45, ox + 8.5, 0);
            ctx.quadraticCurveTo(ox, openH * 1.45, ox - 8.5, 0);
            ctx.closePath();

            ctx.shadowColor = `rgba(253, 210, 110, ${(0.75 * visibility).toFixed(2)})`;
            ctx.shadowBlur = 10;
            ctx.fillStyle = `rgba(255, 226, 138, ${(0.88 * visibility).toFixed(2)})`;
            ctx.fill();

            // Narrow vertical dark pupil when eye is open
            if (lidOpen > 0.22) {
              ctx.shadowBlur = 0;
              ctx.beginPath();
              ctx.ellipse(
                ox + (isRight ? -1.4 : 1.4),
                0,
                1.5,
                Math.max(1.2, openH * 0.85),
                0,
                0,
                Math.PI * 2
              );
              ctx.fillStyle = `rgba(8, 6, 6, ${(0.95 * visibility).toFixed(2)})`;
              ctx.fill();
            }
          });

          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[45]"
      />

      {/* Compact Underground Mine Lamp & Cave Sound HUD */}
      <div
        data-unbroken-hud="true"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-[#121316]/95 px-2.5 py-1.5 text-xs text-amber-100 shadow-2xl backdrop-blur-md sm:bottom-5 sm:right-5"
      >
        <span className="inline-flex items-center gap-1.5 pl-1 font-mono text-[11px] font-semibold text-amber-300">
          <Flame className="h-3.5 w-3.5 text-amber-400 animate-pulse" aria-hidden="true" />
          <span className="max-w-[132px] truncate">{statusLabel}</span>
        </span>

        <button
          type="button"
          onClick={() => triggerLampPass()}
          className="rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500 hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap"
          title="Flash a passing miner's lamp across the tunnel"
        >
          Lamp
        </button>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute mine cave sounds' : 'Mute mine cave sounds'}
          title={muted ? 'Unmute cave sounds' : 'Mute cave sounds'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-amber-200 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={onExitUnbroken}
          aria-label="Exit Unbroken Mode"
          title="Exit Unbroken Mode"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-amber-200 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  );
};

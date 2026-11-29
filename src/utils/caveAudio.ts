// Synthesized underground working mine cave sounds via pure Web Audio API
// Cycles cleanly between bat echolocation/squeaks, pickaxe stone strikes, and hollow cavern water drips.

export type CaveSoundKind = 'bat' | 'pickaxe' | 'drip';

let caveAudioCtx: AudioContext | null = null;
let sharedReverbInput: GainNode | null = null;
let ambientNodes: { stop: () => void } | null = null;

function getCaveAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!caveAudioCtx) {
    caveAudioCtx = new AudioCtx();
    sharedReverbInput = buildCaveEchoBus(caveAudioCtx);
  }
  if (caveAudioCtx.state === 'suspended') {
    caveAudioCtx.resume().catch(() => {});
  }
  return caveAudioCtx;
}

/**
 * Lightweight stereo-ish feedback delay network that gives drips, pickaxes,
 * and bat squeaks a spacious subterranean stone-cavern echo.
 */
function buildCaveEchoBus(ctx: AudioContext): GainNode {
  const input = ctx.createGain();
  input.gain.value = 1;

  const dry = ctx.createGain();
  dry.gain.value = 0.85;
  input.connect(dry);
  dry.connect(ctx.destination);

  const tapTimes = [0.14, 0.29, 0.48];
  const tapGains = [0.34, 0.22, 0.13];

  tapTimes.forEach((time, idx) => {
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = time;

    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 2400 - idx * 550;

    const wet = ctx.createGain();
    wet.gain.value = tapGains[idx];

    const feedback = ctx.createGain();
    feedback.gain.value = 0.26;

    input.connect(delay);
    delay.connect(damp);
    damp.connect(wet);
    wet.connect(ctx.destination);

    damp.connect(feedback);
    feedback.connect(delay);
  });

  return input;
}

function getCaveDestination(ctx: AudioContext): AudioNode {
  if (!sharedReverbInput) {
    sharedReverbInput = buildCaveEchoBus(ctx);
  }
  return sharedReverbInput;
}

/** Very gentle low subterranean airflow hum so the mine feels alive when unmuted. */
export function startCaveAmbience(): void {
  const ctx = getCaveAudioContext();
  if (!ctx || ambientNodes) return;

  try {
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
    }

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 155;
    filter.Q.value = 0.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.2);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    ambientNodes = {
      stop: () => {
        try {
          const now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          window.setTimeout(() => {
            try {
              src.stop();
              src.disconnect();
            } catch {
              // Ignore already stopped
            }
          }, 280);
        } catch {
          // Ignore teardown errors
        }
      },
    };
  } catch {
    // Ignore autoplay errors until first gesture
  }
}

export function stopCaveAmbience(): void {
  if (ambientNodes) {
    ambientNodes.stop();
    ambientNodes = null;
  }
}

/** 1. Bat echolocation clicking & high-pitched cavern squeaking */
export function playBatSqueak(): void {
  const ctx = getCaveAudioContext();
  if (!ctx) return;
  const dest = getCaveDestination(ctx);
  const now = ctx.currentTime;

  // Rapid echolocation click burst (4–6 tiny high-frequency ticks)
  const clickCount = 4 + Math.floor(Math.random() * 3);
  for (let i = 0; i < clickCount; i++) {
    const start = now + i * (0.032 + Math.random() * 0.022);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const hp = ctx.createBiquadFilter();

    osc.type = 'triangle';
    const baseFreq = 3400 + Math.random() * 2100;
    osc.frequency.setValueAtTime(baseFreq, start);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, start + 0.018);

    hp.type = 'bandpass';
    hp.frequency.value = baseFreq;
    hp.Q.value = 3.5;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.085, start + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.022);

    osc.connect(hp);
    hp.connect(gain);
    gain.connect(dest);

    osc.start(start);
    osc.stop(start + 0.026);
  }

  // Darting bat squeak chirps right after the clicks
  const chirpCount = Math.random() < 0.55 ? 2 : 1;
  for (let c = 0; c < chirpCount; c++) {
    const start = now + 0.16 + c * 0.14;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const peak = 5200 + Math.random() * 1400;
    osc.frequency.setValueAtTime(peak * 0.85, start);
    osc.frequency.exponentialRampToValueAtTime(peak * 1.15, start + 0.035);
    osc.frequency.exponentialRampToValueAtTime(peak * 0.58, start + 0.105);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.075, start + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.115);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(start);
    osc.stop(start + 0.125);
  }
}

/** 2. Miner's pickaxe chopping rock (metallic clink + stone chip + cave echo) */
export function playPickaxeStrike(): void {
  const ctx = getCaveAudioContext();
  if (!ctx) return;
  const dest = getCaveDestination(ctx);
  const now = ctx.currentTime;

  // 1 or 2 rhythmic miner swings ("clink!... clank!")
  const strikes = Math.random() < 0.65 ? 2 : 1;

  for (let s = 0; s < strikes; s++) {
    const t = now + s * (0.46 + Math.random() * 0.14);
    const pitchJitter = 0.92 + Math.random() * 0.18;

    // Metallic pick-head ring (three inharmonic partials)
    const partials = [
      { freq: 1980 * pitchJitter, amp: 0.095, dur: 0.24 },
      { freq: 3290 * pitchJitter, amp: 0.07, dur: 0.16 },
      { freq: 4720 * pitchJitter, amp: 0.045, dur: 0.11 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(p.freq, t);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.96, t + p.dur);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(p.amp, t + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(t);
      osc.stop(t + p.dur + 0.02);
    });

    // Low rock-wall impact thud
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(165 * pitchJitter, t);
    thudOsc.frequency.exponentialRampToValueAtTime(52, t + 0.09);

    thudGain.gain.setValueAtTime(0.0001, t);
    thudGain.gain.linearRampToValueAtTime(0.16, t + 0.004);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);

    thudOsc.connect(thudGain);
    thudGain.connect(dest);
    thudOsc.start(t);
    thudOsc.stop(t + 0.12);

    // Crisp stone-chipping noise transient
    const noiseLen = Math.floor(ctx.sampleRate * 0.07);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.018));
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2600 * pitchJitter;
    bp.Q.value = 1.4;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.14, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

    noiseSrc.connect(bp);
    bp.connect(noiseGain);
    noiseGain.connect(dest);

    noiseSrc.start(t);
    noiseSrc.stop(t + 0.075);
  }
}

/** 3. Hollow echoing cavern water drip into an underground pool */
export function playWaterDrip(): void {
  const ctx = getCaveAudioContext();
  if (!ctx) return;
  const dest = getCaveDestination(ctx);
  const now = ctx.currentTime;

  const drops = Math.random() < 0.45 ? 2 : 1;

  for (let d = 0; d < drops; d++) {
    const t = now + d * (0.28 + Math.random() * 0.24);
    const startFreq = 720 + Math.random() * 340 + d * 180;
    const endFreq = startFreq * (2.15 + Math.random() * 0.35);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.058);

    const peakVol = d === 0 ? 0.14 : 0.08;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peakVol, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(t);
    osc.stop(t + 0.11);
  }
}

export function playCaveSound(kind: CaveSoundKind): void {
  if (kind === 'bat') {
    playBatSqueak();
  } else if (kind === 'pickaxe') {
    playPickaxeStrike();
  } else {
    playWaterDrip();
  }
}

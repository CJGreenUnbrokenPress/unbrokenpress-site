// ============================================================================
// SYNTHESIZED SQUEAKY TOY & CARTOON SOUND EFFECTS (PURE WEB AUDIO API)
// Zero external audio files — works offline and on GitHub Pages instantly.
// ============================================================================

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }

  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }

  return sharedAudioCtx;
}

/** Classic rubber duck double-chirp squeak */
export function playRubberDuckSqueak(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(980, now);
  osc.frequency.exponentialRampToValueAtTime(1820, now + 0.065);
  osc.frequency.exponentialRampToValueAtTime(1180, now + 0.13);
  osc.frequency.exponentialRampToValueAtTime(1560, now + 0.18);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1550, now);
  filter.Q.setValueAtTime(2.6, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.05, now + 0.12);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.25);
}

/** Bouncy cartoon spring boing */
export function playCartoonBoing(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(175, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(340, now + 0.36);

  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(26, now);
  lfoGain.gain.setValueAtTime(55, now);

  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  lfo.start(now);
  osc.stop(now + 0.39);
  lfo.stop(now + 0.39);
}

/** Crisp bubble pop */
export function playSillyPop(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(290, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.075);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.1);
}

/** Cheeky rubber-duck / bike-horn honk */
export function playSillyHonk(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'sawtooth';
  osc1.frequency.setValueAtTime(310, now);
  osc2.frequency.setValueAtTime(465, now);
  osc1.frequency.linearRampToValueAtTime(275, now + 0.22);
  osc2.frequency.linearRampToValueAtTime(420, now + 0.22);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(900, now);
  filter.Q.setValueAtTime(3.2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.25);
  osc2.stop(now + 0.25);
}

export function playRandomSillySound(): 'squeak' | 'boing' | 'pop' | 'honk' {
  const roll = Math.random();
  if (roll < 0.45) {
    playRubberDuckSqueak();
    return 'squeak';
  }
  if (roll < 0.72) {
    playCartoonBoing();
    return 'boing';
  }
  if (roll < 0.88) {
    playSillyPop();
    return 'pop';
  }
  playSillyHonk();
  return 'honk';
}

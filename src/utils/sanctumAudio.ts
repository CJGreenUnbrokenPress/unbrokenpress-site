/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

/**
 * Procedural Web Audio antique music-box synthesis of Erik Satie's
 * Gymnopédie No. 1 (1888 — Public Domain) layered with quiet vintage vinyl crackle.
 * Strictly user-initiated (default muted) and cleanly disposed on mute/unmount.
 */

interface MeasureStep {
  bass: number; // Hz
  chord: number[]; // Hz
  melody?: number; // Beat 2 melody note (Hz)
  melodyBeat3?: number; // Optional Beat 3 melody note (Hz)
}

// Note frequencies (A4 = 440Hz, slightly warm antique music-box tuning)
const N = {
  D2: 73.42,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  F3: 185.0, // F#3
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  A4: 440.0,
  B4: 493.88,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
};

// Opening 16 measures of Gymnopédie No. 1 (3/4 Lent et douloureux)
const GYMNOPEDIE_MEASURES: MeasureStep[] = [
  // Intro (4 bars)
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4] },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4] },
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4] },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4] },
  // Melody phrase A
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4], melody: N.Fs5, melodyBeat3: N.A5 },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4], melody: N.G5, melodyBeat3: N.Fs5 },
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4], melody: N.Cs5, melodyBeat3: N.B4 },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4], melody: N.Cs5, melodyBeat3: N.D5 },
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4], melody: N.A4 },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4], melody: N.Fs4 },
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4] },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4] },
  // Melody phrase B
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4], melody: N.Fs5, melodyBeat3: N.A5 },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4], melody: N.G5, melodyBeat3: N.Fs5 },
  { bass: N.G2, chord: [N.B3, N.D4, N.Fs4], melody: N.Cs5, melodyBeat3: N.B4 },
  { bass: N.D2, chord: [N.A3, N.Cs4, N.Fs4], melody: N.Cs5, melodyBeat3: N.D5 },
];

export class SanctumMusicBoxEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private stepTimer: number | null = null;
  private measureIndex = 0;
  private beatIndex = 0;
  private running = false;

  public start(): void {
    if (this.running || typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.28, this.ctx.currentTime + 1.1);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    this.startVinylCrackle();
    this.running = true;
    this.measureIndex = 0;
    this.beatIndex = 0;

    // Gentle 3/4 waltz pulse (~74 BPM -> ~810ms per beat)
    const tick = () => {
      if (!this.running || !this.ctx || !this.masterGain) return;
      const measure = GYMNOPEDIE_MEASURES[this.measureIndex % GYMNOPEDIE_MEASURES.length];
      const now = this.ctx.currentTime + 0.03;

      if (this.beatIndex === 0) {
        // Beat 1: Soft low music-box comb bass tine
        this.pluckTine(measure.bass * 2, now, 2.2, 0.16, true);
      } else if (this.beatIndex === 1) {
        // Beat 2: Arpeggiated gentle parlor chord + main melody bell
        measure.chord.forEach((freq, idx) => {
          this.pluckTine(freq, now + idx * 0.028, 1.85, 0.085, false);
        });
        if (measure.melody) {
          this.pluckTine(measure.melody, now + 0.04, 2.35, 0.22, false);
        }
      } else {
        // Beat 3: Optional trailing melody note
        if (measure.melodyBeat3) {
          this.pluckTine(measure.melodyBeat3, now + 0.02, 2.0, 0.19, false);
        }
      }

      this.beatIndex += 1;
      if (this.beatIndex >= 3) {
        this.beatIndex = 0;
        this.measureIndex = (this.measureIndex + 1) % GYMNOPEDIE_MEASURES.length;
      }

      this.stepTimer = window.setTimeout(tick, 820);
    };

    tick();
  }

  private pluckTine(
    freq: number,
    startTime: number,
    decaySeconds: number,
    peakGain: number,
    isBass: boolean
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const oscFundamental = this.ctx.createOscillator();
    const oscBell = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const bellEnv = this.ctx.createGain();

    // Subtle vintage detune (+/- 1.5 cents) for haunting antique comb character
    const detune = (Math.random() - 0.5) * 3;
    oscFundamental.type = isBass ? 'triangle' : 'sine';
    oscFundamental.frequency.setValueAtTime(freq, startTime);
    oscFundamental.detune.setValueAtTime(detune, startTime);

    // Metallic crystalline tine overtone
    oscBell.type = 'sine';
    oscBell.frequency.setValueAtTime(freq * (isBass ? 2 : 2.998), startTime);
    oscBell.detune.setValueAtTime(-detune, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + decaySeconds);

    bellEnv.gain.setValueAtTime(0.0001, startTime);
    bellEnv.gain.linearRampToValueAtTime(peakGain * (isBass ? 0.18 : 0.28), startTime + 0.006);
    bellEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + decaySeconds * 0.42);

    oscFundamental.connect(env);
    oscBell.connect(bellEnv);
    env.connect(this.masterGain);
    bellEnv.connect(this.masterGain);

    oscFundamental.start(startTime);
    oscBell.start(startTime);
    oscFundamental.stop(startTime + decaySeconds + 0.05);
    oscBell.stop(startTime + decaySeconds * 0.5 + 0.05);
  }

  private startVinylCrackle(): void {
    if (!this.ctx || !this.masterGain) return;

    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    // Warm dust hiss + sparse gentle vinyl pops
    for (let i = 0; i < length; i++) {
      let sample = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.00038) {
        sample += (Math.random() * 2 - 1) * 0.34;
      }
      data[i] = sample;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1650, this.ctx.currentTime);
    bandpass.Q.setValueAtTime(0.7, this.ctx.currentTime);

    const crackleGain = this.ctx.createGain();
    crackleGain.gain.setValueAtTime(0.14, this.ctx.currentTime);

    source.connect(bandpass);
    bandpass.connect(crackleGain);
    crackleGain.connect(this.masterGain);
    source.start();

    this.vinylSource = source;
  }

  public stop(): void {
    this.running = false;
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.vinylSource) {
      try {
        this.vinylSource.stop();
        this.vinylSource.disconnect();
      } catch {
        // Ignore already-stopped source
      }
      this.vinylSource = null;
    }
    if (this.masterGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      } catch {
        // Ignore fade-out cleanup error
      }
      this.masterGain = null;
    }
  }

  public playForgeChord(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.03;

    // Warm gilded Kintsugi Dmaj9 harmonic chord (D3, A3, F#4, C#5, E5, A5)
    const notes = [146.83, 220.0, 369.99, 554.37, 659.25, 880.0];
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.24, now + 0.14);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(2400, now);
    lowpass.frequency.exponentialRampToValueAtTime(980, now + 2.8);

    chordGain.connect(lowpass);
    lowpass.connect(ctx.destination);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const noteEnv = ctx.createGain();

      const onset = now + idx * 0.055;
      osc.type = idx < 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, onset);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, onset);

      noteEnv.gain.setValueAtTime(0.0001, onset);
      noteEnv.gain.linearRampToValueAtTime(idx < 2 ? 0.22 : 0.14, onset + 0.05);
      noteEnv.gain.exponentialRampToValueAtTime(0.0001, onset + 2.7);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.04, onset);

      osc.connect(noteEnv);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteEnv);
      noteEnv.connect(chordGain);

      osc.start(onset);
      overtone.start(onset);
      osc.stop(onset + 2.85);
      overtone.stop(onset + 2.85);
    });
  }

  public playHandAnvilChord(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.03;

    // Resonant forged brass-and-anvil chord: warm A2/E3/A3/C#4/E4 brass + bright anvil ring partials
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.25, now + 0.04);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    const brassFilter = ctx.createBiquadFilter();
    brassFilter.type = 'lowpass';
    brassFilter.frequency.setValueAtTime(620, now);
    brassFilter.frequency.linearRampToValueAtTime(2150, now + 0.28);
    brassFilter.frequency.exponentialRampToValueAtTime(760, now + 3.0);

    master.connect(brassFilter);
    brassFilter.connect(ctx.destination);

    // 1. Metallic anvil strike shimmer (clean harmonic bell partials, non-harsh)
    const anvilPartials = [587.33, 1174.66, 1760.0, 2349.32];
    anvilPartials.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const peak = idx === 0 ? 0.2 : 0.1 / (idx + 0.6);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, now + (1.4 - idx * 0.2));
      osc.connect(env);
      env.connect(master);
      osc.start(now);
      osc.stop(now + 1.5);
    });

    // 2. Warm brass harmonic swell (A2, E3, A3, C#4, E4, B4)
    const brassNotes = [110.0, 164.81, 220.0, 277.18, 329.63, 493.88];
    brassNotes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const onset = now + 0.04 + idx * 0.045;
      osc.type = idx < 3 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, onset);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -2.5 : 2.5, onset);

      env.gain.setValueAtTime(0.0001, onset);
      env.gain.linearRampToValueAtTime(idx < 2 ? 0.13 : 0.1, onset + 0.18);
      env.gain.exponentialRampToValueAtTime(0.0001, onset + 2.85);

      osc.connect(env);
      env.connect(master);
      osc.start(onset);
      osc.stop(onset + 3.0);
    });
  }

  public playBrainSynapseChord(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.03;

    // Crystalline cobalt synapse arpeggio chord (E3, B3, F#4, G#4, B4, E5, F#5)
    const notes = [164.81, 246.94, 369.99, 415.3, 493.88, 659.25, 739.99];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.24, now + 0.08);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
    master.connect(ctx.destination);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const chime = ctx.createOscillator();
      const env = ctx.createGain();
      const onset = now + idx * 0.06;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, onset);
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(freq * 2, onset);

      env.gain.setValueAtTime(0.0001, onset);
      env.gain.linearRampToValueAtTime(idx < 2 ? 0.17 : 0.12, onset + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, onset + 2.6);

      const chimeGain = ctx.createGain();
      chimeGain.gain.setValueAtTime(0.18, onset);

      osc.connect(env);
      chime.connect(chimeGain);
      chimeGain.connect(env);
      env.connect(master);

      osc.start(onset);
      chime.start(onset);
      osc.stop(onset + 2.8);
      chime.stop(onset + 2.8);
    });
  }

  public playGrandTriadChord(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.04;

    // Grand Kintsugi Three-Engine Triad bloom (C3 -> G3 -> D4 -> E4 -> G4 -> B4 -> D5 -> G5)
    const notes = [130.81, 196.0, 293.66, 329.63, 392.0, 493.88, 587.33, 783.99];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.26, now + 0.25);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(1400, now);
    warmth.frequency.linearRampToValueAtTime(3200, now + 0.65);
    warmth.frequency.exponentialRampToValueAtTime(1100, now + 3.8);

    master.connect(warmth);
    warmth.connect(ctx.destination);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const onset = now + idx * 0.075;
      osc.type = idx < 3 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, onset);

      env.gain.setValueAtTime(0.0001, onset);
      env.gain.linearRampToValueAtTime(idx < 2 ? 0.2 : 0.13, onset + 0.09);
      env.gain.exponentialRampToValueAtTime(0.0001, onset + 3.4);

      osc.connect(env);
      env.connect(master);
      osc.start(onset);
      osc.stop(onset + 3.6);
    });
  }

  public playRotaryClick(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.005;

    // Tactile Bakelite detent thock (190Hz -> 78Hz) + crisp filtered brass click
    const thock = ctx.createOscillator();
    const thockGain = ctx.createGain();
    thock.type = 'triangle';
    thock.frequency.setValueAtTime(195, now);
    thock.frequency.exponentialRampToValueAtTime(76, now + 0.032);

    thockGain.gain.setValueAtTime(0.0001, now);
    thockGain.gain.linearRampToValueAtTime(0.11, now + 0.004);
    thockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    thock.connect(thockGain);
    thockGain.connect(ctx.destination);
    thock.start(now);
    thock.stop(now + 0.042);

    // Micro mechanical click transient
    const clickBufLen = Math.floor(ctx.sampleRate * 0.016);
    const clickBuf = ctx.createBuffer(1, clickBufLen, ctx.sampleRate);
    const data = clickBuf.getChannelData(0);
    for (let i = 0; i < clickBufLen; i += 1) {
      const env = Math.pow(1 - i / clickBufLen, 2.4);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = clickBuf;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(2100, now);
    band.Q.setValueAtTime(2.6, now);

    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.08, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    noise.connect(band);
    band.connect(clickGain);
    clickGain.connect(ctx.destination);
    noise.start(now);
  }

  public playRubberDuckSqueak(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.01;

    // Gentle, playful miniature rubber-duck chirp (warm formant-filtered sweep)
    const carrier = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const bandpass = ctx.createBiquadFilter();
    const env = ctx.createGain();
    const overtoneGain = ctx.createGain();

    carrier.type = 'triangle';
    overtone.type = 'sine';

    carrier.frequency.setValueAtTime(740, now);
    carrier.frequency.exponentialRampToValueAtTime(1260, now + 0.055);
    carrier.frequency.exponentialRampToValueAtTime(860, now + 0.145);

    overtone.frequency.setValueAtTime(1480, now);
    overtone.frequency.exponentialRampToValueAtTime(2520, now + 0.055);
    overtone.frequency.exponentialRampToValueAtTime(1720, now + 0.145);

    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1350, now);
    bandpass.Q.setValueAtTime(2.2, now);

    overtoneGain.gain.setValueAtTime(0.28, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.065, now + 0.085);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    carrier.connect(bandpass);
    overtone.connect(overtoneGain);
    overtoneGain.connect(bandpass);
    bandpass.connect(env);
    env.connect(ctx.destination);

    carrier.start(now);
    overtone.start(now);
    carrier.stop(now + 0.175);
    overtone.stop(now + 0.175);
  }

  public playSeerAcornDrop(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.01;

    // 1. Warm brass token clink into coin chute (two soft metallic partials)
    [1318.5, 1975.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const onset = now + idx * 0.045;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, onset);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, onset + 0.14);
      env.gain.setValueAtTime(0.0001, onset);
      env.gain.linearRampToValueAtTime(idx === 0 ? 0.095 : 0.075, onset + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, onset + 0.22);
      osc.connect(env);
      env.connect(ctx.destination);
      osc.start(onset);
      osc.stop(onset + 0.24);
    });

    // 2. Gentle clockwork brass escapement ticks (3 soft wooden/brass clicks)
    [0.14, 0.25, 0.36].forEach((delay) => {
      const tickOsc = ctx.createOscillator();
      const tickEnv = ctx.createGain();
      tickOsc.type = 'triangle';
      tickOsc.frequency.setValueAtTime(240, now + delay);
      tickOsc.frequency.exponentialRampToValueAtTime(95, now + delay + 0.032);
      tickEnv.gain.setValueAtTime(0.0001, now + delay);
      tickEnv.gain.linearRampToValueAtTime(0.07, now + delay + 0.004);
      tickEnv.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.04);
      tickOsc.connect(tickEnv);
      tickEnv.connect(ctx.destination);
      tickOsc.start(now + delay);
      tickOsc.stop(now + delay + 0.045);
    });
  }

  public playSeerGoldenChime(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime + 0.02;

    // Gentle 24k Kintsugi golden harmonic celesta chime (D4 -> A4 -> D5 -> F#5 -> A5 -> D6)
    const notes = [293.66, 440.0, 587.33, 739.99, 880.0, 1174.66];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.2, now + 0.08);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(2900, now);
    lowpass.frequency.exponentialRampToValueAtTime(1150, now + 3.0);

    master.connect(lowpass);
    lowpass.connect(ctx.destination);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const env = ctx.createGain();
      const onset = now + idx * 0.085;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, onset);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, onset);

      env.gain.setValueAtTime(0.0001, onset);
      env.gain.linearRampToValueAtTime(idx < 2 ? 0.16 : 0.12, onset + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, onset + 2.4);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.14, onset);

      osc.connect(env);
      overtone.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(master);

      osc.start(onset);
      overtone.start(onset);
      osc.stop(onset + 2.55);
      overtone.stop(onset + 2.55);
    });
  }

  public dispose(): void {
    this.stop();
    if (this.ctx && this.ctx.state !== 'closed') {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

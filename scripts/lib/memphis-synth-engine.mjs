import fs from 'node:fs';
import path from 'node:path';

export const SAMPLE_RATE = 44100;

/**
 * Deterministic PRNG (Mulberry32) so synth drums/noise renders are 100% reproducible.
 */
function createRng(seed = 19860815) {
  let a = seed >>> 0;
  return function next() {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Convert MIDI note number (e.g. 60 = C4) or note string (e.g. "C4", "Ab3", "F#2") to Hz.
 */
export function noteToFreq(note) {
  if (typeof note === 'number') {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  const match = /^([A-Ga-g])([#b]?)(-?\d+)$/.exec(note.trim());
  if (!match) {
    throw new Error(`Invalid note: ${note}`);
  }
  const baseMap = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let semitone = baseMap[match[1].toUpperCase()];
  if (match[2] === '#') semitone += 1;
  if (match[2] === 'b') semitone -= 1;
  const octave = parseInt(match[3], 10);
  const midi = (octave + 1) * 12 + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * PolyBLEP antialiasing correction for crisp analog saw & pulse waves without harsh high-end aliasing.
 */
function polyBlep(t, dt) {
  if (t < dt) {
    const x = t / dt;
    return x + x - x * x - 1.0;
  }
  if (t > 1.0 - dt) {
    const x = (t - 1.0) / dt;
    return x * x + x + x + 1.0;
  }
  return 0.0;
}

/**
 * Compute ADSR gain envelope at time `t` within a note of duration `dur` + `rel`.
 */
function adsr(t, dur, a, d, s, r) {
  if (t < 0 || t > dur + r) return 0;
  if (t <= dur) {
    if (t < a) return a > 0 ? t / a : 1;
    const dt = t - a;
    if (dt < d) return 1 - (1 - s) * (dt / d);
    return s;
  }
  const rt = t - dur;
  // Sustain level (or smoothed peak if note shorter than a+d)
  let releaseStart = s;
  if (dur < a) releaseStart = a > 0 ? dur / a : 1;
  else if (dur < a + d) releaseStart = 1 - (1 - s) * ((dur - a) / d);
  return r > 0 ? releaseStart * Math.max(0, 1 - rt / r) : 0;
}

/**
 * Stereo Song Mixer with 1980s Synth Voices, Drums, Delay & Reverb.
 */
export class MemphisTrack {
  constructor({
    bpm = 118,
    durationSec = null,
    bars = null,
    wrapLoop = false,
    seed = 1986
  } = {}) {
    this.sampleRate = SAMPLE_RATE;
    this.bpm = bpm;
    this.beatSec = 60 / bpm;
    this.barSec = this.beatSec * 4;
    this.wrapLoop = wrapLoop;
    this.rng = createRng(seed);

    const exactSec = bars !== null ? bars * this.barSec : (durationSec ?? 8);
    this.totalFrames = Math.max(1, Math.round(exactSec * this.sampleRate));
    this.durationSec = this.totalFrames / this.sampleRate;
    this.left = new Float32Array(this.totalFrames);
    this.right = new Float32Array(this.totalFrames);
    this.reverbSendL = new Float32Array(this.totalFrames);
    this.reverbSendR = new Float32Array(this.totalFrames);
  }

  /**
   * Convert beat index (0-based, where 4 beats = 1 bar) to seconds.
   */
  beat(b) {
    return b * this.beatSec;
  }

  /**
   * Mix a stereo sample pair into the track buffer at frame offset (with optional loop wrap).
   */
  _addFrame(idx, l, r, revSend = 0) {
    let i = idx;
    if (this.wrapLoop) {
      i = ((idx % this.totalFrames) + this.totalFrames) % this.totalFrames;
    } else if (idx < 0 || idx >= this.totalFrames) {
      return;
    }
    this.left[i] += l;
    this.right[i] += r;
    if (revSend > 0) {
      this.reverbSendL[i] += l * revSend;
      this.reverbSendR[i] += r * revSend;
    }
  }

  /**
   * Equal-power stereo panning helper. pan in [-1, +1].
   */
  _panGains(pan = 0) {
    const clamped = Math.max(-1, Math.min(1, pan));
    const angle = ((clamped + 1) * Math.PI) / 4;
    return [Math.cos(angle), Math.sin(angle)];
  }

  /**
   * Voice 1: Roland Juno-106 Polysynth Brass / Warm Pad
   */
  addJunoChord({
    startBeat,
    durBeats,
    notes,
    gain = 0.22,
    attack = 0.03,
    decay = 0.22,
    sustain = 0.72,
    release = 0.35,
    cutoffStart = 2800,
    cutoffEnd = 900,
    resonance = 0.28,
    detuneCents = 7,
    pan = 0,
    reverb = 0.32
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const totalSec = durSec + release + 0.05;
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round(totalSec * this.sampleRate);
    const voiceScale = gain / Math.sqrt(notes.length);
    const [pL, pR] = this._panGains(pan);

    for (const n of notes) {
      const baseFreq = noteToFreq(n);
      const ratio = Math.pow(2, detuneCents / 1200);
      const dt1 = (baseFreq * ratio) / this.sampleRate;
      const dt2 = (baseFreq / ratio) / this.sampleRate;
      let ph1 = this.rng();
      let ph2 = this.rng();
      let lp1 = 0;
      let bp1 = 0;
      let lp2 = 0;
      let bp2 = 0;

      for (let k = 0; k < frames; k++) {
        const t = k / this.sampleRate;
        const env = adsr(t, durSec, attack, decay, sustain, release);
        if (env <= 0.0001 && t > attack) continue;

        // Chorus slow drift
        const lfo = 1 + 0.002 * Math.sin(2 * Math.PI * 0.55 * t);
        const curDt1 = dt1 * lfo;
        const curDt2 = dt2 / lfo;

        ph1 = (ph1 + curDt1) % 1;
        ph2 = (ph2 + curDt2) % 1;
        const saw1 = 2 * ph1 - 1 - polyBlep(ph1, curDt1);
        const saw2 = 2 * ph2 - 1 - polyBlep(ph2, curDt2);

        // Filter envelope
        const filtEnv = Math.exp(-t / Math.max(0.06, decay * 1.4));
        const cutoff = Math.min(11000, cutoffEnd + (cutoffStart - cutoffEnd) * filtEnv);
        const f = Math.min(0.85, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));
        const q = 1 - resonance * 0.72;

        // SVF Left osc
        const hp1 = saw1 - lp1 - q * bp1;
        bp1 += f * hp1;
        lp1 += f * bp1;

        // SVF Right osc
        const hp2 = saw2 - lp2 - q * bp2;
        bp2 += f * hp2;
        lp2 += f * bp2;

        const sigL = (lp1 * 0.7 + lp2 * 0.3) * env * voiceScale * pL;
        const sigR = (lp2 * 0.7 + lp1 * 0.3) * env * voiceScale * pR;
        this._addFrame(startIdx + k, sigL, sigR, reverb);
      }
    }
  }

  /**
   * Voice 2: Analog SH-101 Punchy Bassline (Sub-Square + Filtered Saw)
   */
  addSynthBass({
    startBeat,
    durBeats,
    note,
    gain = 0.28,
    cutoffStart = 1650,
    cutoffEnd = 210,
    decay = 0.14,
    sustain = 0.22,
    release = 0.06,
    pitchSlideTo = null,
    reverb = 0.05
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round((durSec + release + 0.02) * this.sampleRate);
    const fStart = noteToFreq(note);
    const fEnd = pitchSlideTo ? noteToFreq(pitchSlideTo) : fStart;

    let phSaw = 0;
    let phSub = 0;
    let lp = 0;
    let bp = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = adsr(t, durSec, 0.004, decay, sustain, release);
      const slideFrac = Math.min(1, t / Math.max(0.05, durSec));
      const freq = fStart + (fEnd - fStart) * (slideFrac * slideFrac);
      const dtSaw = freq / this.sampleRate;
      const dtSub = (freq * 0.5) / this.sampleRate;

      phSaw = (phSaw + dtSaw) % 1;
      phSub = (phSub + dtSub) % 1;

      const saw = 2 * phSaw - 1 - polyBlep(phSaw, dtSaw);
      const sub = (phSub < 0.5 ? 1 : -1) - polyBlep(phSub, dtSub) + polyBlep((phSub + 0.5) % 1, dtSub);
      const raw = saw * 0.55 + sub * 0.45;

      const fEnv = Math.exp(-t / Math.max(0.03, decay * 0.85));
      const cutoff = cutoffEnd + (cutoffStart - cutoffEnd) * fEnv;
      const f = Math.min(0.85, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));
      const hp = raw - lp - 0.65 * bp;
      bp += f * hp;
      lp += f * bp;

      const out = lp * env * gain;
      this._addFrame(startIdx + k, out, out, reverb);
    }
  }

  /**
   * Voice 3: Yamaha DX7 FM Bell / Electric Piano Tine Voice
   */
  addFmBell({
    startBeat,
    durBeats,
    note,
    gain = 0.2,
    modRatio = 2.0,
    modIndex = 2.8,
    modDecay = 0.28,
    release = 0.35,
    attack = 0.004,
    pan = 0,
    reverb = 0.38
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round((durSec + release + 0.04) * this.sampleRate);
    const fc = noteToFreq(note);
    const fm = fc * modRatio;
    const [pL, pR] = this._panGains(pan);

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const ampEnv = adsr(t, durSec, attack, Math.max(0.08, durSec * 0.7), 0.35, release);
      const idx = modIndex * Math.exp(-t / Math.max(0.04, modDecay));
      // Subtle tine strike at 7x harmonic for first 35ms
      const tine = 0.35 * Math.exp(-t / 0.015) * Math.sin(2 * Math.PI * fc * 7 * t);
      const carrier = Math.sin(2 * Math.PI * fc * t + idx * Math.sin(2 * Math.PI * fm * t) + tine);
      const s = carrier * ampEnv * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, reverb);
    }
  }

  /**
   * Voice 4: Retro 1986 Arcade Square/Pulse Lead (Echoing SYNTH.86 FM)
   */
  addArcadeLead({
    startBeat,
    durBeats,
    note,
    gain = 0.16,
    duty = 0.28,
    cutoff = 3400,
    vibratoDepth = 0.004,
    pan = 0,
    reverb = 0.34
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const release = 0.12;
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round((durSec + release + 0.02) * this.sampleRate);
    const baseFreq = noteToFreq(note);
    const [pL, pR] = this._panGains(pan);

    let ph = 0;
    let lp = 0;
    let bp = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = adsr(t, durSec, 0.008, 0.12, 0.78, release);
      const vib = t > 0.08 ? 1 + vibratoDepth * Math.sin(2 * Math.PI * 5.6 * t) : 1;
      const dt = (baseFreq * vib) / this.sampleRate;
      ph = (ph + dt) % 1;

      let sq = ph < duty ? 1 : -1;
      sq += polyBlep(ph, dt);
      sq -= polyBlep((ph + (1 - duty)) % 1, dt);

      const f = Math.min(0.85, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));
      const hp = sq - lp - 0.75 * bp;
      bp += f * hp;
      lp += f * bp;

      const s = lp * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, reverb);
    }
  }

  /**
   * LinnDrum-style Kick Drum
   */
  addKick(startBeat, gain = 0.48) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.32 * this.sampleRate);
    let phase = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const freq = 46 + 135 * Math.exp(-t / 0.032);
      phase += (2 * Math.PI * freq) / this.sampleRate;
      const body = Math.sin(phase) * Math.exp(-t / 0.11);
      const click = (this.rng() * 2 - 1) * Math.exp(-t / 0.005) * 0.25;
      const out = Math.tanh((body + click) * 1.15) * gain;
      this._addFrame(startIdx + k, out, out, 0.02);
    }
  }

  /**
   * Authentic 1980s Gated-Reverb Snare Drum
   */
  addGatedSnare(startBeat, gain = 0.34, gateSec = 0.19) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const tailSec = gateSec + 0.035;
    const frames = Math.round(tailSec * this.sampleRate);
    let lpL = 0, bpL = 0;
    let lpR = 0, bpR = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const tone =
        (Math.sin(2 * Math.PI * (182 + 95 * Math.exp(-t / 0.025)) * t) +
          0.4 * Math.sin(2 * Math.PI * 315 * t)) *
        Math.exp(-t / 0.065);

      const nL = this.rng() * 2 - 1;
      const nR = this.rng() * 2 - 1;
      // Gated envelope: stays loud then drops sharply right after gateSec
      const gateEnv =
        t < gateSec
          ? Math.pow(Math.max(0.35, 1 - t / (gateSec * 2.2)), 0.7)
          : Math.max(0, 1 - (t - gateSec) / 0.035) * 0.55;

      // Band-pass shape noise (high-passed ~750 Hz, LPF ~5500 Hz)
      const f = 0.42;
      bpL += f * (nL - lpL - 0.65 * bpL);
      lpL += f * bpL;
      bpR += f * (nR - lpR - 0.65 * bpR);
      lpR += f * bpR;

      const sL = (tone * 0.55 + bpL * 0.62 * gateEnv) * gain;
      const sR = (tone * 0.55 + bpR * 0.62 * gateEnv) * gain;
      this._addFrame(startIdx + k, sL, sR, 0.24);
    }
  }

  /**
   * Analog Metallic Hi-Hat (Closed or Open)
   */
  addHat(startBeat, { open = false, gain = 0.12, pan = 0.18 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const decay = open ? 0.16 : 0.032;
    const frames = Math.round(decay * 3.5 * this.sampleRate);
    const [pL, pR] = this._panGains(pan);
    const freqs = [295, 442, 523, 768, 1020, 1340];
    let prev = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = Math.exp(-t / decay);
      let metal = 0;
      for (let m = 0; m < freqs.length; m++) {
        metal += (t * freqs[m]) % 1 < 0.5 ? 1 : -1;
      }
      const raw = metal / freqs.length + (this.rng() * 2 - 1) * 0.65;
      // Crisp simple 1st-order high-pass filter so hi-hat ticks cleanly
      const hp = raw - 0.85 * prev;
      prev = raw;
      const s = hp * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, open ? 0.18 : 0.06);
    }
  }

  /**
   * 1980s Simmons Hexagonal Electronic Tom Roll
   */
  addSimmonsTom(startBeat, { pitch = 'high', gain = 0.34, pan = 0 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.36 * this.sampleRate);
    const [pL, pR] = this._panGains(pan);
    const map = {
      high: [290, 115],
      mid: [215, 86],
      low: [155, 62]
    };
    const [f0, f1] = map[pitch] ?? map.mid;
    let phase = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const freq = f1 + (f0 - f1) * Math.exp(-t / 0.075);
      phase += (2 * Math.PI * freq) / this.sampleRate;
      const env = Math.exp(-t / 0.14);
      const punch = (this.rng() * 2 - 1) * Math.exp(-t / 0.008) * 0.2;
      const s = (Math.sin(phase) * 0.85 + Math.sin(phase * 1.5) * 0.15 + punch) * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, 0.25);
    }
  }

  /**
   * Crisp 1980s Rimshot / Cowbell Accent
   */
  addCowbell(startBeat, { gain = 0.14, pan = -0.22 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.24 * this.sampleRate);
    const [pL, pR] = this._panGains(pan);
    let lp = 0, bp = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = Math.exp(-t / 0.045) * 0.7 + Math.exp(-t / 0.14) * 0.3;
      const sq1 = (t * 545) % 1 < 0.5 ? 1 : -1;
      const sq2 = (t * 815) % 1 < 0.5 ? 1 : -1;
      const raw = (sq1 + sq2) * 0.5;
      bp += 0.2 * (raw - lp - 0.55 * bp);
      lp += 0.2 * bp;
      const s = bp * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, 0.18);
    }
  }

  /**
   * Neon Broadcast Whoosh / Resonant White-Noise Sweep
   */
  addSynthWhoosh({ startBeat, durBeats, gain = 0.22, upward = true }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = this.beat(durBeats);
    const frames = Math.round(durSec * this.sampleRate);
    let lpL = 0, bpL = 0, lpR = 0, bpR = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const prog = t / durSec;
      const env = Math.sin(Math.PI * prog);
      const sweep = upward ? Math.pow(prog, 1.4) : 1 - Math.pow(prog, 1.2);
      const cutoff = 260 + sweep * 4600;
      const f = Math.min(0.82, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));

      const nL = this.rng() * 2 - 1;
      const nR = this.rng() * 2 - 1;
      bpL += f * (nL - lpL - 0.28 * bpL);
      lpL += f * bpL;
      bpR += f * (nR - lpR - 0.28 * bpR);
      lpR += f * bpR;

      this._addFrame(startIdx + k, bpL * env * gain, bpR * env * gain, 0.35);
    }
  }

  /**
   * Beat-synced sidechain ducking envelope (1.0 when depth <= 0).
   */
  _sidechainGain(globalBeat, sidechainBeats = 1.0, sidechainDepth = 0) {
    if (!sidechainDepth || sidechainDepth <= 0 || !sidechainBeats) return 1;
    const phase = ((globalBeat % sidechainBeats) + sidechainBeats) % sidechainBeats;
    return 1 - sidechainDepth * Math.exp(-phase / 0.22);
  }

  /**
   * Voice 5: Modern 1980s Stereo Supersaw Pad with Kick Sidechain Pump & Rising/Falling Filter Sweep
   */
  addModernSupersawPad({
    startBeat,
    durBeats,
    notes,
    gain = 0.2,
    attack = 0.04,
    decay = 0.25,
    sustain = 0.8,
    release = 0.4,
    cutoffStart = 2800,
    cutoffEnd = 1200,
    resonance = 0.24,
    spreadCents = 15,
    sweepMode = 'exp',
    pan = 0,
    reverb = 0.38,
    sidechainBeats = 1.0,
    sidechainDepth = 0.48
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const totalSec = durSec + release + 0.05;
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round(totalSec * this.sampleRate);
    const detuneMultipliers = [-1, -0.45, 0, 0.45, 1];
    const oscPans = [-0.85, -0.45, 0, 0.45, 0.85];
    const voiceScale = gain / Math.sqrt(notes.length * 5);
    const q = 1 - resonance * 0.72;

    for (const n of notes) {
      const baseFreq = noteToFreq(n);
      for (let v = 0; v < 5; v++) {
        const dt = (baseFreq * Math.pow(2, (spreadCents * detuneMultipliers[v]) / 1200)) / this.sampleRate;
        const mixedPan = Math.max(-1, Math.min(1, pan * 0.4 + oscPans[v] * 0.6));
        const [pL, pR] = this._panGains(mixedPan);
        let ph = this.rng();
        let lp = 0;
        let bp = 0;

        for (let k = 0; k < frames; k++) {
          const t = k / this.sampleRate;
          const env = adsr(t, durSec, attack, decay, sustain, release);
          if (env <= 0.0001 && t > attack) continue;

          const lfo = 1 + 0.0018 * Math.sin(2 * Math.PI * (0.48 + v * 0.09) * t);
          const curDt = dt * lfo;
          ph = (ph + curDt) % 1;
          const saw = 2 * ph - 1 - polyBlep(ph, curDt);

          let cutoff;
          if (sweepMode === 'linear') {
            const frac = Math.min(1, t / Math.max(0.05, durSec));
            cutoff = Math.min(11000, cutoffStart + (cutoffEnd - cutoffStart) * frac);
          } else {
            const filtEnv = Math.exp(-t / Math.max(0.06, decay * 1.6));
            cutoff = Math.min(11000, cutoffEnd + (cutoffStart - cutoffEnd) * filtEnv);
          }
          const f = Math.min(0.85, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));

          const hp = saw - lp - q * bp;
          bp += f * hp;
          lp += f * bp;

          const sc = this._sidechainGain(startBeat + t / this.beatSec, sidechainBeats, sidechainDepth);
          const sig = lp * env * sc * voiceScale;
          this._addFrame(startIdx + k, sig * pL, sig * pR, reverb);
        }
      }
    }
  }

  /**
   * Voice 6: Modern 1980s Stereo Synthwave Pluck (Dual Detuned Saw + 2x Harmonic Shimmer)
   */
  addModernPluck({
    startBeat,
    durBeats = 0.5,
    note,
    gain = 0.18,
    cutoffStart = 4200,
    cutoffEnd = 360,
    decay = 0.09,
    release = 0.16,
    pan = 0,
    reverb = 0.34,
    sidechainBeats = 1.0,
    sidechainDepth = 0.25
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round((durSec + release + 0.03) * this.sampleRate);
    const baseFreq = noteToFreq(note);
    const ratio = Math.pow(2, 5 / 1200);
    const dt1 = (baseFreq * ratio) / this.sampleRate;
    const dt2 = (baseFreq / ratio) / this.sampleRate;
    const [pL, pR] = this._panGains(pan);

    let ph1 = this.rng() * 0.25;
    let ph2 = this.rng() * 0.25;
    let lp = 0;
    let bp = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = adsr(t, durSec, 0.003, decay, 0.28, release);
      ph1 = (ph1 + dt1) % 1;
      ph2 = (ph2 + dt2) % 1;
      const saw1 = 2 * ph1 - 1 - polyBlep(ph1, dt1);
      const saw2 = 2 * ph2 - 1 - polyBlep(ph2, dt2);
      const shimmer = Math.sin(2 * Math.PI * baseFreq * 2 * t) * 0.22 * Math.exp(-t / 0.04);
      const raw = (saw1 + saw2) * 0.45 + shimmer;

      const fEnv = Math.exp(-t / Math.max(0.03, decay));
      const cutoff = Math.min(11000, cutoffEnd + (cutoffStart - cutoffEnd) * fEnv);
      const f = Math.min(0.85, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));
      const hp = raw - lp - 0.62 * bp;
      bp += f * hp;
      lp += f * bp;

      const sc = this._sidechainGain(startBeat + t / this.beatSec, sidechainBeats, sidechainDepth);
      const s = lp * env * sc * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, reverb);
    }
  }

  /**
   * Voice 7: Modern Rolling Synthwave Sub-Bass (Pure Sub-Sine + Filtered Saw + Sidechain Duck)
   */
  addModernSubBass({
    startBeat,
    durBeats,
    note,
    gain = 0.28,
    cutoffStart = 1250,
    cutoffEnd = 180,
    decay = 0.12,
    sustain = 0.35,
    release = 0.05,
    reverb = 0.04,
    sidechainBeats = 1.0,
    sidechainDepth = 0.35
  }) {
    const startSec = this.beat(startBeat);
    const durSec = this.beat(durBeats);
    const startIdx = Math.round(startSec * this.sampleRate);
    const frames = Math.round((durSec + release + 0.02) * this.sampleRate);
    const freq = noteToFreq(note);
    const dtSaw = freq / this.sampleRate;
    const dtSub = (freq * 0.5) / this.sampleRate;

    let phSaw = 0;
    let phSub = 0;
    let lp = 0;
    let bp = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = adsr(t, durSec, 0.003, decay, sustain, release);
      phSaw = (phSaw + dtSaw) % 1;
      phSub = (phSub + dtSub) % 1;

      const saw = 2 * phSaw - 1 - polyBlep(phSaw, dtSaw);
      const subSine = Math.sin(2 * Math.PI * phSub);
      const raw = subSine * 0.48 + saw * 0.52;

      const fEnv = Math.exp(-t / Math.max(0.03, decay * 0.9));
      const cutoff = Math.min(11000, cutoffEnd + (cutoffStart - cutoffEnd) * fEnv);
      const f = Math.min(0.85, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));
      const hp = raw - lp - 0.65 * bp;
      bp += f * hp;
      lp += f * bp;

      const sc = this._sidechainGain(startBeat + t / this.beatSec, sidechainBeats, sidechainDepth);
      const out = lp * env * sc * gain;
      this._addFrame(startIdx + k, out, out, reverb);
    }
  }

  /**
   * Modern 1980s Synthwave Punch Kick (Fast Pitch Transient + Smooth Sub Tail)
   */
  addModernKick(startBeat, gain = 0.52) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.32 * this.sampleRate);
    let phase = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const freq = 42 + 130 * Math.exp(-t / 0.022);
      phase += (2 * Math.PI * freq) / this.sampleRate;
      const body = Math.sin(phase) * Math.exp(-t / 0.105);
      const click = (this.rng() * 2 - 1) * Math.exp(-t / 0.0035) * 0.28;
      const out = Math.tanh((body + click) * 1.18) * gain;
      this._addFrame(startIdx + k, out, out, 0.02);
    }
  }

  /**
   * Modern 1980s Layered Gated Snare + Wide Stereo 3-Tap Handclap
   */
  addModernClapSnare(startBeat, gain = 0.34, gateSec = 0.16) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const tailSec = gateSec + 0.05;
    const frames = Math.round(tailSec * this.sampleRate);
    let lpL = 0, bpL = 0;
    let lpR = 0, bpR = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const tone =
        (Math.sin(2 * Math.PI * (190 + 100 * Math.exp(-t / 0.02)) * t) +
          0.35 * Math.sin(2 * Math.PI * 330 * t)) *
        Math.exp(-t / 0.055);

      const tap1 = t >= 0 ? Math.exp(-t / 0.008) : 0;
      const tap2 = t >= 0.011 ? Math.exp(-(t - 0.011) / 0.008) : 0;
      const tap3 = t >= 0.023 ? Math.exp(-(t - 0.023) / 0.012) : 0;
      const clapBurstL = tap1 * 0.65 + tap2 * 0.85 + tap3 * 0.55;
      const clapBurstR = tap1 * 0.55 + tap2 * 0.65 + tap3 * 0.9;

      const nL = this.rng() * 2 - 1;
      const nR = this.rng() * 2 - 1;
      const gateEnv =
        t < gateSec
          ? Math.pow(Math.max(0.32, 1 - t / (gateSec * 2.1)), 0.68)
          : Math.max(0, 1 - (t - gateSec) / 0.05) * 0.5;

      const f = 0.45;
      bpL += f * (nL - lpL - 0.62 * bpL);
      lpL += f * bpL;
      bpR += f * (nR - lpR - 0.62 * bpR);
      lpR += f * bpR;

      const sL = (tone * 0.48 + bpL * (0.45 * gateEnv + 0.42 * clapBurstL)) * gain;
      const sR = (tone * 0.48 + bpR * (0.45 * gateEnv + 0.42 * clapBurstR)) * gain;
      this._addFrame(startIdx + k, sL, sR, 0.28);
    }
  }

  /**
   * Apply Stereo Ping-Pong Delay + Schroeder Reverb + Master Saturation/Normalization, and write WAV.
   */
  masterAndWriteWav(filePath, {
    targetPeak = 0.85,
    delayBeats = 0.375, // Dotted eighth ping-pong delay
    delayMix = 0.18,
    reverbMix = 0.24,
    fadeOutSec = 0.025
  } = {}) {
    const N = this.totalFrames;
    const outL = new Float32Array(this.left);
    const outR = new Float32Array(this.right);

    // 1. Tempo-synced Stereo Ping-Pong Delay with Warm LPF
    if (delayMix > 0) {
      const delayFrames = Math.max(1, Math.round(this.beat(delayBeats) * this.sampleRate));
      const dL = new Float32Array(delayFrames);
      const dR = new Float32Array(delayFrames);
      let dIdx = 0;
      let lpDelayL = 0;
      let lpDelayR = 0;
      const fb = 0.36;
      const delayPasses = this.wrapLoop ? 2 : 1;

      for (let p = 0; p < delayPasses; p++) {
        for (let i = 0; i < N; i++) {
          const tapL = dL[dIdx];
          const tapR = dR[dIdx];
          lpDelayL += 0.32 * (tapL - lpDelayL);
          lpDelayR += 0.32 * (tapR - lpDelayR);

          if (p === delayPasses - 1) {
            outL[i] += lpDelayL * delayMix;
            outR[i] += lpDelayR * delayMix;
          }

          // Cross-feed ping-pong
          dL[dIdx] = this.reverbSendL[i] + lpDelayR * fb;
          dR[dIdx] = this.reverbSendR[i] + lpDelayL * fb;
          dIdx = (dIdx + 1) % delayFrames;
        }
      }
    }

    // 2. Smooth Stereo Schroeder Hall Reverb (4 parallel LPF combs + 2 allpass diffusers per channel)
    if (reverbMix > 0) {
      const combSizesL = [1307, 1597, 1811, 2029];
      const combSizesR = [1373, 1657, 1877, 2111];
      const combsL = combSizesL.map((sz) => ({ buf: new Float32Array(sz), idx: 0, lp: 0, sz }));
      const combsR = combSizesR.map((sz) => ({ buf: new Float32Array(sz), idx: 0, lp: 0, sz }));
      const combFb = 0.76;
      const damp = 0.35;

      const apSizes = [225, 556];
      const apL = apSizes.map((sz) => ({ buf: new Float32Array(sz), idx: 0, sz }));
      const apR = apSizes.map((sz) => ({ buf: new Float32Array(sz + 23), idx: 0, sz: sz + 23 }));

      const revOutL = new Float32Array(N);
      const revOutR = new Float32Array(N);

      // Run a 1-pass wrap prefill for seamless loop tails if wrapLoop enabled
      const passes = this.wrapLoop ? 2 : 1;
      for (let p = 0; p < passes; p++) {
        for (let i = 0; i < N; i++) {
          const inL = this.reverbSendL[i];
          const inR = this.reverbSendR[i];
          let sumL = 0;
          let sumR = 0;

          for (let c = 0; c < 4; c++) {
            const cL = combsL[c];
            const yL = cL.buf[cL.idx];
            cL.lp = yL * (1 - damp) + cL.lp * damp;
            cL.buf[cL.idx] = inL + cL.lp * combFb;
            cL.idx = (cL.idx + 1) % cL.sz;
            sumL += yL;

            const cR = combsR[c];
            const yR = cR.buf[cR.idx];
            cR.lp = yR * (1 - damp) + cR.lp * damp;
            cR.buf[cR.idx] = inR + cR.lp * combFb;
            cR.idx = (cR.idx + 1) % cR.sz;
            sumR += yR;
          }

          sumL *= 0.25;
          sumR *= 0.25;

          for (let a = 0; a < 2; a++) {
            const aL = apL[a];
            const bufOutL = aL.buf[aL.idx];
            const vL = -sumL + bufOutL;
            aL.buf[aL.idx] = sumL + bufOutL * 0.5;
            aL.idx = (aL.idx + 1) % aL.sz;
            sumL = vL;

            const aR = apR[a];
            const bufOutR = aR.buf[aR.idx];
            const vR = -sumR + bufOutR;
            aR.buf[aR.idx] = sumR + bufOutR * 0.5;
            aR.idx = (aR.idx + 1) % aR.sz;
            sumR = vR;
          }

          if (p === passes - 1) {
            revOutL[i] = sumL;
            revOutR[i] = sumR;
          }
        }
      }

      for (let i = 0; i < N; i++) {
        outL[i] += revOutL[i] * reverbMix;
        outR[i] += revOutR[i] * reverbMix;
      }
    }

    // 3. Soft Analog Saturation + DC removal + Peak Normalization
    let peak = 0.00001;
    let meanL = 0;
    let meanR = 0;
    for (let i = 0; i < N; i++) {
      meanL += outL[i];
      meanR += outR[i];
    }
    meanL /= N;
    meanR /= N;

    for (let i = 0; i < N; i++) {
      outL[i] = Math.tanh((outL[i] - meanL) * 1.12);
      outR[i] = Math.tanh((outR[i] - meanR) * 1.12);
      const absL = Math.abs(outL[i]);
      const absR = Math.abs(outR[i]);
      if (absL > peak) peak = absL;
      if (absR > peak) peak = absR;
    }

    const scale = targetPeak / peak;
    for (let i = 0; i < N; i++) {
      outL[i] *= scale;
      outR[i] *= scale;
    }

    // 4. Clean start/end fades (only micro crossfade or explicit fadeOut for non-loop tracks, seam blend for loop tracks)
    if (!this.wrapLoop) {
      const fadeInFrames = Math.min(N, Math.round(0.01 * this.sampleRate));
      const fadeOutFrames = Math.min(N, Math.round(fadeOutSec * this.sampleRate));
      for (let i = 0; i < fadeInFrames; i++) {
        const g = i / fadeInFrames;
        outL[i] *= g;
        outR[i] *= g;
      }
      for (let i = 0; i < fadeOutFrames; i++) {
        const g = i / fadeOutFrames;
        const idx = N - 1 - i;
        outL[idx] *= g;
        outR[idx] *= g;
      }
    } else {
      const seamFrames = Math.min(128, Math.floor(N / 4));
      const diffL = outL[0] - outL[N - 1];
      const diffR = outR[0] - outR[N - 1];
      for (let i = 0; i < seamFrames; i++) {
        const w = 0.5 * (1 - Math.cos((Math.PI * (i + 1)) / seamFrames));
        const idx = N - seamFrames + i;
        outL[idx] = Math.max(-1, Math.min(1, outL[idx] + diffL * w));
        outR[idx] = Math.max(-1, Math.min(1, outR[idx] + diffR * w));
      }
    }

    writeStereoWav(filePath, outL, outR, this.sampleRate);
    return {
      durationSec: Number(this.durationSec.toFixed(2)),
      frames: N,
      fileBytes: fs.statSync(filePath).size
    };
  }
}

/**
 * Write standard 44-byte RIFF/WAVE 16-bit PCM Stereo .wav file
 */
export function writeStereoWav(filePath, left, right, sampleRate = SAMPLE_RATE) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const frames = left.length;
  const numChannels = 2;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataByteLength = frames * blockAlign;
  const buf = Buffer.alloc(44 + dataByteLength);

  // RIFF Header
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataByteLength, 4);
  buf.write('WAVE', 8);

  // fmt chunk
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM format
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(byteRate, 28);
  buf.writeUInt16LE(blockAlign, 32);
  buf.writeUInt16LE(bitsPerSample, 34);

  // data chunk
  buf.write('data', 36);
  buf.writeUInt32LE(dataByteLength, 40);

  let offset = 44;
  for (let i = 0; i < frames; i++) {
    const sL = Math.max(-1, Math.min(1, left[i]));
    const sR = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(sL < 0 ? Math.round(sL * 32768) : Math.round(sL * 32767), offset);
    buf.writeInt16LE(sR < 0 ? Math.round(sR * 32768) : Math.round(sR * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(filePath, buf);
}


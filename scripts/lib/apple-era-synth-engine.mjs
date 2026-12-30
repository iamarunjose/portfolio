import { SAMPLE_RATE, noteToFreq, writeStereoWav } from './memphis-synth-engine.mjs';

function createRng(seed = 19840124) {
  let a = seed >>> 0;
  return function next() {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function envAdsr(t, dur, a, d, s, r) {
  if (t < 0 || t > dur + r) return 0;
  if (t <= dur) {
    if (t < a) return a > 0 ? t / a : 1;
    const dt = t - a;
    if (dt < d) return 1 - (1 - s) * (dt / d);
    return s;
  }
  const rt = t - dur;
  let releaseStart = s;
  if (dur < a) releaseStart = a > 0 ? dur / a : 1;
  else if (dur < a + d) releaseStart = 1 - (1 - s) * ((dur - a) / d);
  return r > 0 ? releaseStart * Math.max(0, 1 - rt / r) : 0;
}

/**
 * Stereo DSP Synthesizer for Apple Computer Era Audio (1984–2006)
 * Signature timbres: Classic Mac Harmonic Chimes, Karplus-Strong Plucks,
 * Warm Rhodes/Wurlitzer, Aqua Glass Mallets, Keynote Swells & iPod Clicks.
 */
export class AppleEraTrack {
  constructor({ bpm = 108, durationSec = null, bars = null, wrapLoop = false, seed = 1984 } = {}) {
    this.sampleRate = SAMPLE_RATE;
    this.bpm = bpm;
    this.beatSec = 60 / bpm;
    this.barSec = this.beatSec * 4;
    this.wrapLoop = wrapLoop;
    this.rng = createRng(seed);

    const exactSec = bars !== null ? bars * this.barSec : (durationSec ?? 6);
    this.totalFrames = Math.max(1, Math.round(exactSec * this.sampleRate));
    this.durationSec = this.totalFrames / this.sampleRate;
    this.left = new Float32Array(this.totalFrames);
    this.right = new Float32Array(this.totalFrames);
    this.reverbSendL = new Float32Array(this.totalFrames);
    this.reverbSendR = new Float32Array(this.totalFrames);
  }

  beat(b) {
    return b * this.beatSec;
  }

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

  _panGains(pan = 0) {
    const c = Math.max(-1, Math.min(1, pan));
    const ang = ((c + 1) * Math.PI) / 4;
    return [Math.cos(ang), Math.sin(ang)];
  }

  /**
   * 1. Karplus-Strong Plucked String (GarageBand Acoustic Guitar / Kalimba / Pizzicato)
   * Uses fractional delay linear interpolation so upper-register strings track exact pitch.
   */
  addPluckedString({
    startBeat,
    durBeats = 1.5,
    note,
    gain = 0.24,
    brightness = 0.994,
    pickSmoothing = 0.35,
    pan = 0,
    reverb = 0.28
  }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const totalSec = this.beat(durBeats) + 0.35;
    const frames = Math.round(totalSec * this.sampleRate);
    const freq = noteToFreq(note);

    // Exact fractional delay period accounting for 0.5-sample averaging low-pass delay
    const exactPeriod = Math.max(4, this.sampleRate / freq - 0.5);
    const bufLen = Math.ceil(exactPeriod) + 4;
    const ring = new Float32Array(bufLen);

    // Excite string with warm filtered pick noise + subtle fundamental pluck
    const excLen = Math.min(bufLen, Math.round(exactPeriod));
    let lpEx = 0;
    for (let i = 0; i < excLen; i++) {
      const white = this.rng() * 2 - 1;
      lpEx = lpEx * pickSmoothing + white * (1 - pickSmoothing);
      const fund = 0.25 * Math.sin((2 * Math.PI * i) / excLen);
      ring[i] = lpEx * 0.85 + fund;
    }

    const [pL, pR] = this._panGains(pan);
    const delayFloor = Math.floor(exactPeriod);
    const frac = exactPeriod - delayFloor;
    let writeIdx = 0;
    let prevSample = 0;
    const durSec = this.beat(durBeats);

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const readA = (writeIdx - delayFloor + bufLen) % bufLen;
      const readB = (readA - 1 + bufLen) % bufLen;
      const sample = ring[readA] * (1 - frac) + ring[readB] * frac;

      // 2-point Karplus-Strong string damping filter
      const nextVal = brightness * 0.5 * (sample + prevSample);
      prevSample = sample;
      ring[writeIdx] = nextVal;
      writeIdx = (writeIdx + 1) % bufLen;

      // Smooth fade on attack (2ms) and end release tail
      const attackEnv = t < 0.002 ? t / 0.002 : 1;
      const releaseEnv = t > durSec ? Math.max(0, 1 - (t - durSec) / 0.35) : 1;
      const out = sample * attackEnv * releaseEnv * gain;
      this._addFrame(startIdx + k, out * pL, out * pR, reverb);
    }
  }

  /**
   * 2. Classic Macintosh Spread Harmonic Chime (1984 / Quadra / PowerMac C5-style bloom)
   */
  addMacChime({
    startBeat = 0,
    durBeats = 4.0,
    notes = ['F#2', 'C#3', 'F#3', 'A#3', 'C#4', 'F#4', 'A#4'],
    gain = 0.28,
    attack = 0.055,
    release = 1.6,
    reverb = 0.48
  }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = this.beat(durBeats);
    const frames = Math.round((durSec + release + 0.05) * this.sampleRate);
    const perNote = gain / Math.sqrt(notes.length);

    for (let idx = 0; idx < notes.length; idx++) {
      const f = noteToFreq(notes[idx]);
      const pan = notes.length > 1 ? -0.45 + (idx / (notes.length - 1)) * 0.9 : 0;
      const [pL, pR] = this._panGains(pan);
      const detune = 1 + ((idx % 2 === 0 ? 1 : -1) * 0.0018);

      for (let k = 0; k < frames; k++) {
        const t = k / this.sampleRate;
        const env = envAdsr(t, durSec, attack, 0.9, 0.58, release);
        if (env <= 0.0001 && t > attack) continue;

        // Warm fundamental + gentle 2nd/3rd/5th harmonic shimmer
        const shimmerEnv = Math.exp(-t / 1.4);
        const s1 = Math.sin(2 * Math.PI * f * t);
        const s1b = Math.sin(2 * Math.PI * f * detune * t);
        const s2 = Math.sin(2 * Math.PI * f * 2 * t) * 0.28 * shimmerEnv;
        const s3 = Math.sin(2 * Math.PI * f * 3 * t) * 0.1 * Math.exp(-t / 0.7);
        const val = ((s1 + s1b) * 0.42 + s2 + s3) * env * perNote;
        this._addFrame(startIdx + k, val * pL, val * pR, reverb);
      }
    }
  }

  /**
   * 3. Warm Rhodes / Wurlitzer Electric Piano Chord with Stereo Tremolo
   */
  addRhodesChord({
    startBeat,
    durBeats,
    notes,
    gain = 0.22,
    bark = 0.95,
    release = 0.55,
    tremoloRate = 3.8,
    tremoloDepth = 0.22,
    reverb = 0.34
  }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = this.beat(durBeats);
    const frames = Math.round((durSec + release + 0.04) * this.sampleRate);
    const scale = gain / Math.sqrt(notes.length);

    for (let nIdx = 0; nIdx < notes.length; nIdx++) {
      const fc = noteToFreq(notes[nIdx]);
      const basePan = notes.length > 1 ? -0.35 + (nIdx / (notes.length - 1)) * 0.7 : 0;

      for (let k = 0; k < frames; k++) {
        const t = k / this.sampleRate;
        const env = envAdsr(t, durSec, 0.008, Math.max(0.25, durSec * 0.8), 0.36, release);
        if (env <= 0.0001 && t > 0.01) continue;

        const modIdx = bark * Math.exp(-t / 0.22);
        const tinePing = 0.22 * Math.exp(-t / 0.025) * Math.sin(2 * Math.PI * fc * 7 * t);
        const tone = Math.sin(2 * Math.PI * fc * t + modIdx * Math.sin(2 * Math.PI * fc * t) + tinePing);
        const dynaPan = basePan + tremoloDepth * Math.sin(2 * Math.PI * tremoloRate * t);
        const [pL, pR] = this._panGains(dynaPan);
        const val = tone * env * scale;
        this._addFrame(startIdx + k, val * pL, val * pR, reverb);
      }
    }
  }

  /**
   * 4. Mac OS X Aqua Glass Marimba / Celesta Bell
   */
  addGlassMallet({
    startBeat,
    durBeats = 1.2,
    note,
    gain = 0.2,
    decay = 0.42,
    pan = 0,
    reverb = 0.38
  }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = Math.max(this.beat(durBeats), decay * 2.2);
    const frames = Math.round(durSec * this.sampleRate);
    const f = noteToFreq(note);
    const [pL, pR] = this._panGains(pan);

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const att = t < 0.0025 ? t / 0.0025 : 1;
      const envMain = Math.exp(-t / decay);
      const envCrystal = Math.exp(-t / 0.055);
      const fund = Math.sin(2 * Math.PI * f * t);
      const oct = 0.24 * Math.sin(2 * Math.PI * f * 2.0 * t) * Math.exp(-t / (decay * 0.55));
      const glassPartial = 0.28 * Math.sin(2 * Math.PI * f * 3.98 * t) * envCrystal;
      const out = (fund * 0.72 + oct + glassPartial) * att * envMain * gain;
      this._addFrame(startIdx + k, out * pL, out * pR, reverb);
    }
  }

  /**
   * 5. Translucent Airy Aqua Pad (Slow attack triangle + warm filtered saw wash)
   */
  addAquaPad({
    startBeat,
    durBeats,
    notes,
    gain = 0.16,
    attack = 0.38,
    release = 0.85,
    cutoff = 1150,
    reverb = 0.42
  }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = this.beat(durBeats);
    const frames = Math.round((durSec + release + 0.05) * this.sampleRate);
    const scale = gain / Math.sqrt(notes.length);

    for (let i = 0; i < notes.length; i++) {
      const f0 = noteToFreq(notes[i]);
      const detune = 1.0032;
      let ph1 = this.rng();
      let ph2 = this.rng();
      let lp1 = 0, lp2 = 0;
      const alpha = Math.min(0.6, (2 * Math.PI * cutoff) / (this.sampleRate + 2 * Math.PI * cutoff));
      const [pL, pR] = this._panGains(notes.length > 1 ? -0.4 + (i / (notes.length - 1)) * 0.8 : 0);

      for (let k = 0; k < frames; k++) {
        const t = k / this.sampleRate;
        const env = envAdsr(t, durSec, attack, 0.35, 0.8, release);
        if (env <= 0.0001 && t > attack) continue;

        const dt1 = (f0 * detune) / this.sampleRate;
        const dt2 = (f0 / detune) / this.sampleRate;
        ph1 = (ph1 + dt1) % 1;
        ph2 = (ph2 + dt2) % 1;

        const tri1 = 1 - 4 * Math.abs(Math.round(ph1 - 0.25) - (ph1 - 0.25));
        const tri2 = 1 - 4 * Math.abs(Math.round(ph2 - 0.25) - (ph2 - 0.25));
        const saw1 = 2 * ph1 - 1;
        const saw2 = 2 * ph2 - 1;

        const raw1 = tri1 * 0.72 + saw1 * 0.28;
        const raw2 = tri2 * 0.72 + saw2 * 0.28;
        lp1 += alpha * (raw1 - lp1);
        lp2 += alpha * (raw2 - lp2);

        const sL = (lp1 * 0.65 + lp2 * 0.35) * env * scale * pL;
        const sR = (lp2 * 0.65 + lp1 * 0.35) * env * scale * pR;
        this._addFrame(startIdx + k, sL, sR, reverb);
      }
    }
  }

  /**
   * 6. Warm Apple Downtempo / Acoustic Sub-Bass
   */
  addWarmBass({ startBeat, durBeats, note, pitchSlideTo = null, gain = 0.25, cutoff = 460, reverb = 0.06 }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = this.beat(durBeats);
    const rel = 0.08;
    const frames = Math.round((durSec + rel + 0.02) * this.sampleRate);
    const fStart = noteToFreq(note);
    const fEnd = pitchSlideTo ? noteToFreq(pitchSlideTo) : fStart;
    let ph = 0;
    let lp = 0;
    const alpha = Math.min(0.45, (2 * Math.PI * cutoff) / (this.sampleRate + 2 * Math.PI * cutoff));

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = envAdsr(t, durSec, 0.008, 0.16, 0.55, rel);
      const frac = Math.min(1, t / Math.max(0.04, durSec));
      const f = fStart + (fEnd - fStart) * (frac * frac);
      ph = (ph + f / this.sampleRate) % 1;
      const sine = Math.sin(2 * Math.PI * ph);
      const tri = 1 - 4 * Math.abs(Math.round(ph - 0.25) - (ph - 0.25));
      const warm = sine * 0.65 + tri * 0.35;
      lp += alpha * (warm - lp);
      const out = lp * env * gain;
      this._addFrame(startIdx + k, out, out, reverb);
    }
  }

  /**
   * Gentle Downtempo Round Kick
   */
  addSoftKick(startBeat, gain = 0.34) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.28 * this.sampleRate);
    let phase = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const att = t < 0.003 ? t / 0.003 : 1;
      const f = 44 + 85 * Math.exp(-t / 0.028);
      phase += (2 * Math.PI * f) / this.sampleRate;
      const out = Math.sin(phase) * att * Math.exp(-t / 0.095) * gain;
      this._addFrame(startIdx + k, out, out, 0.03);
    }
  }

  /**
   * Acoustic Finger Snap (Keynote / GarageBand percussive pop)
   */
  addFingerSnap(startBeat, { gain = 0.2, pan = 0.15 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.11 * this.sampleRate);
    const [pL, pR] = this._panGains(pan);
    let lp = 0, bp = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const tap1 = t < 0.009 ? Math.sin((Math.PI * t) / 0.009) * 0.5 : 0;
      const tap2 = t >= 0.011 ? Math.exp(-(t - 0.011) / 0.014) : 0;
      const tone = Math.sin(2 * Math.PI * 1950 * t) * Math.exp(-t / 0.018) * 0.45;
      const noise = (this.rng() * 2 - 1) * (tap1 + tap2);
      bp += 0.32 * (noise - lp - 0.45 * bp);
      lp += 0.32 * bp;
      const out = (bp * 0.8 + tone) * gain;
      this._addFrame(startIdx + k, out * pL, out * pR, 0.28);
    }
  }

  /**
   * Classic Mac Woodblock / Clave Tick
   */
  addWoodClick(startBeat, { freq = 940, gain = 0.18, pan = -0.2 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.08 * this.sampleRate);
    const [pL, pR] = this._panGains(pan);

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = Math.exp(-t / 0.016);
      const s = (Math.sin(2 * Math.PI * freq * t) * 0.78 + Math.sin(2 * Math.PI * freq * 2.52 * t) * 0.22) * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, 0.22);
    }
  }

  /**
   * Silky Brushed Shaker (High-passed 16th-note pulse)
   */
  addBrushedShaker(startBeat, { gain = 0.08, duration = 0.032, pan = 0.22 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(duration * this.sampleRate);
    const [pL, pR] = this._panGains(pan);
    let prev = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = Math.sin((Math.PI * t) / duration);
      const raw = this.rng() * 2 - 1;
      const hp = raw - 0.9 * prev;
      prev = raw;
      const s = hp * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, 0.08);
    }
  }

  /**
   * Iconic iPod Click-Wheel Mechanical Piezo Tick
   */
  addClickWheelTick(startBeat, { gain = 0.24, pitch = 2350, pan = 0 } = {}) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const frames = Math.round(0.025 * this.sampleRate);
    const [pL, pR] = this._panGains(pan);

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const env = Math.exp(-t / 0.0028);
      const piezo = Math.sin(2 * Math.PI * pitch * t) * 0.65 + Math.sin(2 * Math.PI * 1050 * t) * 0.35;
      const s = piezo * env * gain;
      this._addFrame(startIdx + k, s * pL, s * pR, 0.14);
    }
  }

  /**
   * Airy Keynote Slide Transition Whoosh
   */
  addAirWhoosh({ startBeat, durBeats, gain = 0.2, upward = true }) {
    const startIdx = Math.round(this.beat(startBeat) * this.sampleRate);
    const durSec = this.beat(durBeats);
    const frames = Math.round(durSec * this.sampleRate);
    let lpL = 0, bpL = 0, lpR = 0, bpR = 0;

    for (let k = 0; k < frames; k++) {
      const t = k / this.sampleRate;
      const p = t / durSec;
      const env = Math.sin(Math.PI * p);
      const curve = upward ? Math.pow(p, 1.25) : 1 - Math.pow(p, 1.15);
      const cutoff = 320 + curve * 3400;
      const f = Math.min(0.75, 2 * Math.sin((Math.PI * cutoff) / this.sampleRate));

      const nL = this.rng() * 2 - 1;
      const nR = this.rng() * 2 - 1;
      bpL += f * (nL - lpL - 0.55 * bpL);
      lpL += f * bpL;
      bpR += f * (nR - lpR - 0.55 * bpR);
      lpR += f * bpR;

      this._addFrame(startIdx + k, bpL * env * gain, bpR * env * gain, 0.36);
    }
  }

  /**
   * Concert-Hall Reverb + Gentle Stereo Echo + Warm Normalization -> Stereo 16-bit WAV
   */
  masterAndWriteWav(filePath, {
    targetPeak = 0.85,
    delayBeats = 0.375,
    delayMix = 0.14,
    reverbMix = 0.28,
    fadeOutSec = 0.03
  } = {}) {
    const N = this.totalFrames;
    const outL = new Float32Array(this.left);
    const outR = new Float32Array(this.right);

    if (delayMix > 0) {
      const delayFrames = Math.max(1, Math.round(this.beat(delayBeats) * this.sampleRate));
      const dL = new Float32Array(delayFrames);
      const dR = new Float32Array(delayFrames);
      let dIdx = 0;
      let lpDL = 0, lpDR = 0;
      for (let i = 0; i < N; i++) {
        lpDL += 0.28 * (dL[dIdx] - lpDL);
        lpDR += 0.28 * (dR[dIdx] - lpDR);
        outL[i] += lpDL * delayMix;
        outR[i] += lpDR * delayMix;
        dL[dIdx] = this.reverbSendL[i] + lpDR * 0.32;
        dR[dIdx] = this.reverbSendR[i] + lpDL * 0.32;
        dIdx = (dIdx + 1) % delayFrames;
      }
    }

    if (reverbMix > 0) {
      const combsL = [1487, 1789, 2113, 2447].map((sz) => ({ buf: new Float32Array(sz), idx: 0, lp: 0, sz }));
      const combsR = [1531, 1847, 2161, 2503].map((sz) => ({ buf: new Float32Array(sz), idx: 0, lp: 0, sz }));
      const apL = [241, 577].map((sz) => ({ buf: new Float32Array(sz), idx: 0, sz }));
      const apR = [263, 601].map((sz) => ({ buf: new Float32Array(sz), idx: 0, sz }));
      const revOutL = new Float32Array(N);
      const revOutR = new Float32Array(N);
      const passes = this.wrapLoop ? 2 : 1;

      for (let p = 0; p < passes; p++) {
        for (let i = 0; i < N; i++) {
          const inL = this.reverbSendL[i];
          const inR = this.reverbSendR[i];
          let sumL = 0, sumR = 0;
          for (let c = 0; c < 4; c++) {
            const cL = combsL[c];
            const yL = cL.buf[cL.idx];
            cL.lp = yL * 0.62 + cL.lp * 0.38;
            cL.buf[cL.idx] = inL + cL.lp * 0.78;
            cL.idx = (cL.idx + 1) % cL.sz;
            sumL += yL;

            const cR = combsR[c];
            const yR = cR.buf[cR.idx];
            cR.lp = yR * 0.62 + cR.lp * 0.38;
            cR.buf[cR.idx] = inR + cR.lp * 0.78;
            cR.idx = (cR.idx + 1) % cR.sz;
            sumR += yR;
          }
          sumL *= 0.25;
          sumR *= 0.25;
          for (let a = 0; a < 2; a++) {
            const aL = apL[a];
            const oL = aL.buf[aL.idx];
            const vL = -sumL + oL;
            aL.buf[aL.idx] = sumL + oL * 0.5;
            aL.idx = (aL.idx + 1) % aL.sz;
            sumL = vL;

            const aR = apR[a];
            const oR = aR.buf[aR.idx];
            const vR = -sumR + oR;
            aR.buf[aR.idx] = sumR + oR * 0.5;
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

    let peak = 0.00001;
    let meanL = 0, meanR = 0;
    for (let i = 0; i < N; i++) {
      meanL += outL[i];
      meanR += outR[i];
    }
    meanL /= N;
    meanR /= N;

    for (let i = 0; i < N; i++) {
      outL[i] = Math.tanh((outL[i] - meanL) * 1.08);
      outR[i] = Math.tanh((outR[i] - meanR) * 1.08);
      const aL = Math.abs(outL[i]);
      const aR = Math.abs(outR[i]);
      if (aL > peak) peak = aL;
      if (aR > peak) peak = aR;
    }

    const scale = targetPeak / peak;
    for (let i = 0; i < N; i++) {
      outL[i] *= scale;
      outR[i] *= scale;
    }

    if (!this.wrapLoop) {
      const fIn = Math.min(N, Math.round(0.01 * this.sampleRate));
      const fOut = Math.min(N, Math.round(fadeOutSec * this.sampleRate));
      for (let i = 0; i < fIn; i++) {
        const g = i / fIn;
        outL[i] *= g;
        outR[i] *= g;
      }
      for (let i = 0; i < fOut; i++) {
        const g = i / fOut;
        const idx = N - 1 - i;
        outL[idx] *= g;
        outR[idx] *= g;
      }
    }

    writeStereoWav(filePath, outL, outR, this.sampleRate);
    return { durationSec: Number(this.durationSec.toFixed(2)), fileBytes: 44 + N * 4 };
  }
}


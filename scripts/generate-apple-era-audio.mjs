import fs from 'node:fs';
import path from 'node:path';
import { AppleEraTrack } from './lib/apple-era-synth-engine.mjs';

const outDir = path.resolve('apple-era-podcast-audio');
fs.mkdirSync(outDir, { recursive: true });

function render(filename, track, opts = {}) {
  const fullPath = path.join(outDir, filename);
  const meta = track.masterAndWriteWav(fullPath, opts);
  console.log(`Rendered ${filename} (${meta.durationSec}s, ${(meta.fileBytes / 1024 / 1024).toFixed(2)} MB)`);
}

// ============================================================================
// INTROS & OUTROS (1–6)
// ============================================================================

// 01. Macintosh 1984 Startup Intro (108 BPM, F# Major, 9 bars = 20.00s)
{
  const t = new AppleEraTrack({ bpm: 108, bars: 9, seed: 1984 });
  t.addMacChime({ startBeat: 0, durBeats: 3.5, notes: ['F#2', 'C#3', 'F#3', 'A#3', 'C#4', 'F#4'], gain: 0.28 });
  t.addGlassMallet({ startBeat: 3.5, note: 'C#6', gain: 0.16 });

  const prog = [
    ['F#3', 'A#3', 'C#4', 'F4'],
    ['D#3', 'F#3', 'A#3', 'C#4'],
    ['B2', 'D#3', 'F#3', 'A#3'],
    ['C#3', 'F3', 'G#3', 'B3']
  ];
  const bass = ['F#2', 'D#2', 'B1', 'C#2'];
  for (let bar = 1; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[(bar - 1) % 4];
    const bn = bass[(bar - 1) % 4];
    t.addRhodesChord({ startBeat: b0, durBeats: 3.6, notes: ch, gain: 0.21 });
    t.addWarmBass({ startBeat: b0, durBeats: 1.8, note: bn, gain: 0.26 });
    t.addWarmBass({ startBeat: b0 + 2.0, durBeats: 1.6, note: bn, gain: 0.22 });
    t.addPluckedString({ startBeat: b0 + 0.5, durBeats: 1.4, note: ch[1], gain: 0.2, pan: -0.35 });
    t.addPluckedString({ startBeat: b0 + 1.5, durBeats: 1.4, note: ch[2], gain: 0.2, pan: 0.3 });
    t.addPluckedString({ startBeat: b0 + 2.5, durBeats: 1.4, note: ch[3], gain: 0.2, pan: -0.2 });
    t.addSoftKick(b0, 0.34);
    t.addSoftKick(b0 + 2.5, 0.26);
    t.addFingerSnap(b0 + 1.0, { gain: 0.18 });
    t.addFingerSnap(b0 + 3.0, { gain: 0.2 });
    for (let h = 0; h < 8; h++) t.addBrushedShaker(b0 + h * 0.5, { gain: h % 2 === 0 ? 0.08 : 0.04 });
  }
  t.addMacChime({ startBeat: 32, durBeats: 3.4, notes: ['F#2', 'C#3', 'F#3', 'A#3', 'F4', 'C#5'], gain: 0.25, release: 1.2 });
  render('01-macintosh-1984-startup-intro.wav', t, { targetPeak: 0.85, fadeOutSec: 1.1 });
}

// 02. iMac G3 Candy Opener (116 BPM, C Major, 8 bars = ~16.55s)
{
  const t = new AppleEraTrack({ bpm: 116, bars: 8, seed: 1998 });
  const prog = [
    ['C4', 'E4', 'G4', 'B4'],
    ['A3', 'C4', 'E4', 'G4'],
    ['F3', 'A3', 'C4', 'E4'],
    ['G3', 'B3', 'D4', 'F4']
  ];
  const bass = ['C2', 'A1', 'F1', 'G1'];
  for (let bar = 0; bar < 7; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addRhodesChord({ startBeat: b0, durBeats: 1.75, notes: ch, gain: 0.19 });
    t.addRhodesChord({ startBeat: b0 + 2.0, durBeats: 1.5, notes: ch, gain: 0.16 });
    t.addWarmBass({ startBeat: b0, durBeats: 1.5, note: bass[bar % 4], gain: 0.25 });
    t.addWarmBass({ startBeat: b0 + 2.0, durBeats: 1.5, note: bass[bar % 4], gain: 0.22 });
    for (let s = 0; s < 4; s++) {
      t.addPluckedString({ startBeat: b0 + s, durBeats: 0.9, note: ch[s], gain: 0.22, brightness: 0.996, pan: s % 2 === 0 ? -0.3 : 0.3 });
    }
    if (bar >= 2) {
      t.addGlassMallet({ startBeat: b0 + 0.5, note: ch[3], gain: 0.15, pan: 0.25 });
      t.addGlassMallet({ startBeat: b0 + 2.5, note: ch[2], gain: 0.14, pan: -0.25 });
    }
    t.addSoftKick(b0, 0.35);
    t.addSoftKick(b0 + 2.0, 0.32);
    t.addFingerSnap(b0 + 1.0, { gain: 0.22 });
    t.addFingerSnap(b0 + 3.0, { gain: 0.22 });
    for (let s = 0; s < 8; s++) t.addBrushedShaker(b0 + s * 0.5, { gain: 0.08 });
  }
  t.addPluckedString({ startBeat: 28, durBeats: 3.5, note: 'C5', gain: 0.26 });
  t.addMacChime({ startBeat: 28, durBeats: 3.2, notes: ['C3', 'G3', 'E4', 'B4', 'D5'], gain: 0.24, release: 1.2 });
  render('02-imac-g3-candy-opener.wav', t, { targetPeak: 0.85, fadeOutSec: 1.0 });
}

// 03. Mac OS X Aqua Welcome Intro (104 BPM, D Major, 8 bars = ~18.46s)
{
  const t = new AppleEraTrack({ bpm: 104, bars: 8, seed: 2001 });
  const prog = [
    ['D3', 'F#3', 'A3', 'C#4', 'E4'],
    ['B2', 'D3', 'F#3', 'A3', 'C#4'],
    ['G2', 'B2', 'D3', 'F#3', 'A3'],
    ['A2', 'C#3', 'E3', 'G3', 'B3']
  ];
  const bass = ['D2', 'B1', 'G1', 'A1'];
  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addAquaPad({ startBeat: b0, durBeats: 3.8, notes: ch.slice(0, 4), gain: 0.16, cutoff: 1200 });
    t.addWarmBass({ startBeat: b0, durBeats: 2.5, note: bass[bar % 4], gain: 0.25 });
    for (let step = 0; step < 8; step++) {
      if (bar < 7) {
        t.addGlassMallet({ startBeat: b0 + step * 0.5, note: ch[(step % 4) + 1], gain: 0.13, decay: 0.35, pan: -0.4 + (step / 7) * 0.8 });
        if (step % 2 === 0) t.addClickWheelTick(b0 + step * 0.5, { gain: 0.08, pitch: step === 0 ? 2500 : 1900 });
      }
    }
    if (bar < 7) {
      t.addSoftKick(b0, 0.32);
      t.addSoftKick(b0 + 2.5, 0.25);
      t.addWoodClick(b0 + 1.0, { freq: 920, gain: 0.16 });
      t.addWoodClick(b0 + 3.0, { freq: 1040, gain: 0.16 });
    }
  }
  t.addMacChime({ startBeat: 28, durBeats: 3.5, notes: ['D3', 'A3', 'F#4', 'C#5', 'E5'], gain: 0.24, release: 1.4 });
  render('03-macosx-welcome-intro.wav', t, { targetPeak: 0.84, delayBeats: 0.75, delayMix: 0.2, reverbMix: 0.34, fadeOutSec: 1.2 });
}

// 04. Keynote Spotlight Intro (112 BPM, G Major, 8 bars = ~17.14s)
{
  const t = new AppleEraTrack({ bpm: 112, bars: 8, seed: 2005 });
  const prog = [
    ['G3', 'B3', 'D4', 'F#4'],
    ['E3', 'G3', 'B3', 'D4'],
    ['C3', 'E3', 'G3', 'B3'],
    ['D3', 'F#3', 'A3', 'C4']
  ];
  const bass = ['G1', 'E1', 'C2', 'D2'];
  t.addAirWhoosh({ startBeat: 0, durBeats: 2.0, gain: 0.2, upward: true });
  for (let bar = 0; bar < 7; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addRhodesChord({ startBeat: b0, durBeats: 1.75, notes: ch, gain: 0.2 });
    t.addRhodesChord({ startBeat: b0 + 2.0, durBeats: 1.75, notes: ch, gain: 0.18 });
    t.addWarmBass({ startBeat: b0, durBeats: 3.5, note: bass[bar % 4], gain: 0.26 });
    t.addPluckedString({ startBeat: b0, durBeats: 1.5, note: ch[2], gain: 0.22, pan: -0.25 });
    t.addPluckedString({ startBeat: b0 + 1.5, durBeats: 1.5, note: ch[3], gain: 0.22, pan: 0.25 });
    t.addPluckedString({ startBeat: b0 + 3.0, durBeats: 1.0, note: ch[1], gain: 0.2 });
    t.addSoftKick(b0, 0.36);
    t.addSoftKick(b0 + 2.0, 0.32);
    t.addFingerSnap(b0 + 1.0, { gain: 0.2 });
    t.addFingerSnap(b0 + 3.0, { gain: 0.21 });
  }
  t.addMacChime({ startBeat: 28, durBeats: 3.5, notes: ['G2', 'D3', 'B3', 'F#4', 'A4', 'D5'], gain: 0.26, release: 1.4 });
  render('04-keynote-spotlight-intro.wav', t, { targetPeak: 0.86, fadeOutSec: 1.0 });
}

// 05. Think Different Warm Outro (94 BPM, Eb Major, 8 bars = ~20.43s)
{
  const t = new AppleEraTrack({ bpm: 94, bars: 8, seed: 1997 });
  const prog = [
    ['Eb3', 'G3', 'Bb3', 'D4'],
    ['C3', 'Eb3', 'G3', 'Bb3'],
    ['Ab2', 'C3', 'Eb3', 'G3'],
    ['Bb2', 'D3', 'F3', 'Ab3']
  ];
  const bass = ['Eb2', 'C2', 'Ab1', 'Bb1'];
  for (let bar = 0; bar < 7; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addAquaPad({ startBeat: b0, durBeats: 3.9, notes: ch, gain: 0.15, attack: 0.28, cutoff: 1050 });
    t.addRhodesChord({ startBeat: b0, durBeats: 3.5, notes: ch, gain: 0.18, bark: 0.7 });
    t.addWarmBass({ startBeat: b0, durBeats: 3.5, note: bass[bar % 4], gain: 0.22 });
    for (let s = 0; s < 4; s++) {
      t.addPluckedString({ startBeat: b0 + s, durBeats: 1.4, note: ch[s], gain: 0.17, brightness: 0.99, pan: s % 2 === 0 ? -0.3 : 0.3 });
    }
    t.addSoftKick(b0, 0.24);
    t.addBrushedShaker(b0 + 1.0, { gain: 0.06 });
    t.addBrushedShaker(b0 + 3.0, { gain: 0.06 });
  }
  t.addMacChime({ startBeat: 28, durBeats: 3.6, notes: ['Eb3', 'Bb3', 'G4', 'D5', 'F5'], gain: 0.22, release: 1.8 });
  render('05-think-different-outro.wav', t, { targetPeak: 0.82, reverbMix: 0.38, fadeOutSec: 2.8 });
}

// 06. GarageBand Credits Outro (114 BPM, A Major, 9 bars = ~18.95s)
{
  const t = new AppleEraTrack({ bpm: 114, bars: 9, seed: 2004 });
  const prog = [
    ['A3', 'C#4', 'E4', 'G#4'],
    ['F#3', 'A3', 'C#4', 'E4'],
    ['D3', 'F#3', 'A3', 'C#4'],
    ['E3', 'G#3', 'B3', 'D4']
  ];
  const bass = ['A1', 'F#1', 'D2', 'E2'];
  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addWarmBass({ startBeat: b0, durBeats: 1.8, note: bass[bar % 4], gain: 0.24 });
    t.addWarmBass({ startBeat: b0 + 2.0, durBeats: 1.6, note: bass[bar % 4], gain: 0.2 });
    for (let s = 0; s < 4; s++) {
      t.addPluckedString({ startBeat: b0 + s, durBeats: 1.2, note: ch[s], gain: 0.22, pan: -0.3 + s * 0.2 });
    }
    t.addRhodesChord({ startBeat: b0, durBeats: 3.2, notes: ch, gain: 0.14 });
    t.addSoftKick(b0, 0.3);
    t.addWoodClick(b0 + 1.0, { freq: 880, gain: 0.14 });
    t.addWoodClick(b0 + 3.0, { freq: 980, gain: 0.14 });
    for (let h = 0; h < 8; h++) t.addBrushedShaker(b0 + h * 0.5, { gain: 0.065 });
  }
  t.addPluckedString({ startBeat: 32, durBeats: 3.5, note: 'A4', gain: 0.22 });
  t.addMacChime({ startBeat: 32, durBeats: 3.4, notes: ['A2', 'E3', 'C#4', 'G#4', 'E5'], gain: 0.2, release: 1.6 });
  render('06-garageband-credits-outro.wav', t, { targetPeak: 0.82, fadeOutSec: 2.5 });
}

// ============================================================================
// CHIMES, LOGOS & IN-BETWEEN TRANSITIONS (7–11)
// ============================================================================

// 07. Classic Mac Boot Chime Logo (~4.5s)
{
  const t = new AppleEraTrack({ bpm: 90, durationSec: 4.5, seed: 1991 });
  t.addMacChime({
    startBeat: 0.05,
    durBeats: 4.2,
    notes: ['F#2', 'C#3', 'F#3', 'A#3', 'C#4', 'F#4', 'A#4'],
    gain: 0.34,
    attack: 0.05,
    release: 2.2,
    reverb: 0.52
  });
  render('07-mac-boot-chime-logo.wav', t, { targetPeak: 0.86, delayMix: 0.06, reverbMix: 0.4, fadeOutSec: 1.4 });
}

// 08. Aqua Glass Transition (~4.5s)
{
  const t = new AppleEraTrack({ bpm: 110, durationSec: 4.5, seed: 2002 });
  t.addAirWhoosh({ startBeat: 0, durBeats: 2.4, gain: 0.2, upward: true });
  const ripple = ['C5', 'D5', 'E5', 'G5', 'B5', 'D6'];
  for (let i = 0; i < ripple.length; i++) {
    t.addGlassMallet({ startBeat: 0.6 + i * 0.32, note: ripple[i], gain: 0.2, decay: 0.55, pan: -0.45 + i * 0.18 });
  }
  t.addAquaPad({ startBeat: 1.5, durBeats: 3.5, notes: ['C4', 'G4', 'D5', 'E5'], gain: 0.18, attack: 0.25, cutoff: 1450 });
  render('08-aqua-glass-transition.wav', t, { targetPeak: 0.84, delayBeats: 0.5, delayMix: 0.22, reverbMix: 0.38, fadeOutSec: 1.2 });
}

// 09. iPod Click-Wheel Chapter Wipe (~3.5s)
{
  const t = new AppleEraTrack({ bpm: 120, durationSec: 3.5, seed: 2003 });
  for (let i = 0; i < 8; i++) {
    t.addClickWheelTick(i * 0.22, { gain: 0.26, pitch: 2150 + i * 75, pan: -0.3 + i * 0.08 });
  }
  t.addFingerSnap(2.0, { gain: 0.22 });
  t.addPluckedString({ startBeat: 2.0, durBeats: 3.0, note: 'D4', gain: 0.24, pan: -0.2 });
  t.addPluckedString({ startBeat: 2.15, durBeats: 3.0, note: 'A4', gain: 0.24, pan: 0.2 });
  t.addPluckedString({ startBeat: 2.3, durBeats: 3.0, note: 'F#5', gain: 0.24 });
  t.addRhodesChord({ startBeat: 2.0, durBeats: 3.2, notes: ['D4', 'F#4', 'A4', 'C#5', 'E5'], gain: 0.2, release: 1.1 });
  render('09-clickwheel-chapter-wipe.wav', t, { targetPeak: 0.85, fadeOutSec: 0.9 });
}

// 10. Keynote Slide Whoosh & Bell (~2.8s)
{
  const t = new AppleEraTrack({ bpm: 115, durationSec: 2.8, seed: 2006 });
  t.addAirWhoosh({ startBeat: 0, durBeats: 2.2, gain: 0.24, upward: true });
  t.addGlassMallet({ startBeat: 1.2, note: 'G5', gain: 0.22, decay: 0.6, pan: -0.25 });
  t.addGlassMallet({ startBeat: 1.5, note: 'D6', gain: 0.24, decay: 0.8, pan: 0.25 });
  t.addAquaPad({ startBeat: 1.2, durBeats: 2.2, notes: ['G3', 'D4', 'F#4', 'A4'], gain: 0.16, attack: 0.12, release: 0.9 });
  render('10-keynote-slide-whoosh.wav', t, { targetPeak: 0.85, fadeOutSec: 0.85 });
}

// 11. HyperCard Retro Melodic Bumper (~4.2s)
{
  const t = new AppleEraTrack({ bpm: 118, durationSec: 4.2, seed: 1987 });
  const notes = ['F4', 'A4', 'C5', 'E5', 'D5', 'C5', 'A4', 'F5'];
  for (let i = 0; i < notes.length; i++) {
    t.addGlassMallet({ startBeat: i * 0.55, note: notes[i], gain: 0.21, decay: 0.36, pan: i % 2 === 0 ? -0.25 : 0.25 });
    t.addWoodClick(i * 0.55, { freq: 880 + (i % 3) * 140, gain: 0.14 });
  }
  t.addWarmBass({ startBeat: 0, durBeats: 2.0, note: 'F2', gain: 0.24 });
  t.addWarmBass({ startBeat: 2.2, durBeats: 2.0, note: 'C2', gain: 0.24 });
  t.addMacChime({ startBeat: 3.85, durBeats: 2.5, notes: ['F3', 'C4', 'A4', 'E5'], gain: 0.2, release: 1.0 });
  render('11-hypercard-retro-bumper.wav', t, { targetPeak: 0.84, fadeOutSec: 0.9 });
}

// ============================================================================
// SEAMLESS VOICEOVER BACKGROUND BEDS (12–15, wrapLoop: true)
// ============================================================================

// 12. Cupertino Storytelling Bed Loop (100 BPM, F Major, 8 bars = 19.20s)
{
  const t = new AppleEraTrack({ bpm: 100, bars: 8, wrapLoop: true, seed: 1200 });
  const prog = [
    ['F3', 'A3', 'C4', 'E4'],
    ['D3', 'F3', 'A3', 'C4'],
    ['Bb2', 'D3', 'F3', 'A3'],
    ['C3', 'E3', 'G3', 'Bb3']
  ];
  const bass = ['F2', 'D2', 'Bb1', 'C2'];
  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addRhodesChord({ startBeat: b0, durBeats: 3.6, notes: ch, gain: 0.16, bark: 0.65 });
    t.addPluckedString({ startBeat: b0 + 1.0, durBeats: 1.5, note: ch[2], gain: 0.14, brightness: 0.986, pan: -0.3 });
    t.addPluckedString({ startBeat: b0 + 2.5, durBeats: 1.5, note: ch[3], gain: 0.14, brightness: 0.986, pan: 0.3 });
    t.addWarmBass({ startBeat: b0, durBeats: 3.5, note: bass[bar % 4], gain: 0.22, cutoff: 380 });
    t.addSoftKick(b0, 0.24);
    t.addBrushedShaker(b0 + 1.0, { gain: 0.05 });
    t.addBrushedShaker(b0 + 3.0, { gain: 0.05 });
  }
  render('12-cupertino-story-bed-loop.wav', t, { targetPeak: 0.53, delayBeats: 0.75, delayMix: 0.12, reverbMix: 0.3 });
}

// 13. Aqua Deep-Tech Focus Bed Loop (104 BPM, E Min9, 8 bars = ~18.46s)
{
  const t = new AppleEraTrack({ bpm: 104, bars: 8, wrapLoop: true, seed: 1300 });
  const prog = [
    ['E3', 'G3', 'B3', 'F#4'],
    ['C3', 'E3', 'G3', 'D4'],
    ['A2', 'C3', 'E3', 'G3'],
    ['B2', 'D3', 'F#3', 'A3']
  ];
  const bass = ['E2', 'C2', 'A1', 'B1'];
  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addAquaPad({ startBeat: b0, durBeats: 3.9, notes: ch, gain: 0.14, attack: 0.25, cutoff: 880 });
    t.addWarmBass({ startBeat: b0, durBeats: 3.6, note: bass[bar % 4], gain: 0.22, cutoff: 360 });
    for (let s = 0; s < 4; s++) {
      t.addGlassMallet({ startBeat: b0 + s, note: ch[s], gain: 0.1, decay: 0.35, pan: s % 2 === 0 ? -0.35 : 0.35 });
    }
    t.addClickWheelTick(b0 + 1.5, { gain: 0.08 });
    t.addClickWheelTick(b0 + 3.5, { gain: 0.08 });
  }
  render('13-aqua-focus-tech-bed-loop.wav', t, { targetPeak: 0.52, delayBeats: 0.75, delayMix: 0.18, reverbMix: 0.32 });
}

// 14. GarageBand Acoustic Career Bed Loop (110 BPM, G Major, 8 bars = ~17.45s)
{
  const t = new AppleEraTrack({ bpm: 110, bars: 8, wrapLoop: true, seed: 1400 });
  const prog = [
    ['G3', 'B3', 'D4', 'F#4'],
    ['D3', 'F#3', 'A3', 'D4'],
    ['E3', 'G3', 'B3', 'D4'],
    ['C3', 'E3', 'G3', 'B3']
  ];
  const bass = ['G1', 'D2', 'E2', 'C2'];
  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addWarmBass({ startBeat: b0, durBeats: 1.8, note: bass[bar % 4], gain: 0.22, cutoff: 400 });
    t.addWarmBass({ startBeat: b0 + 2.0, durBeats: 1.7, note: bass[bar % 4], gain: 0.19, cutoff: 380 });
    for (let s = 0; s < 4; s++) {
      t.addPluckedString({ startBeat: b0 + s, durBeats: 1.1, note: ch[s], gain: 0.17, brightness: 0.992, pan: -0.3 + s * 0.2 });
    }
    t.addSoftKick(b0, 0.26);
    t.addSoftKick(b0 + 2.5, 0.2);
    t.addFingerSnap(b0 + 1.0, { gain: 0.12 });
    t.addFingerSnap(b0 + 3.0, { gain: 0.12 });
  }
  render('14-garageband-acoustic-bed-loop.wav', t, { targetPeak: 0.53, delayBeats: 0.5, delayMix: 0.12, reverbMix: 0.26 });
}

// 15. Late-Night MacBook Reflective Bed Loop (88 BPM, Db Maj7, 8 bars = ~21.82s)
{
  const t = new AppleEraTrack({ bpm: 88, bars: 8, wrapLoop: true, seed: 1500 });
  const prog = [
    ['Db3', 'F3', 'Ab3', 'C4'],
    ['Bb2', 'Db3', 'F3', 'Ab3'],
    ['Gb2', 'Bb2', 'Db3', 'F3'],
    ['Ab2', 'C3', 'Eb3', 'Gb3']
  ];
  const bass = ['Db2', 'Bb1', 'Gb1', 'Ab1'];
  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    t.addAquaPad({ startBeat: b0, durBeats: 3.9, notes: ch, gain: 0.16, attack: 0.4, cutoff: 820 });
    t.addRhodesChord({ startBeat: b0, durBeats: 3.5, notes: ch, gain: 0.16, bark: 0.55 });
    t.addWarmBass({ startBeat: b0, durBeats: 3.6, note: bass[bar % 4], gain: 0.2, cutoff: 320 });
    t.addBrushedShaker(b0 + 2.0, { gain: 0.045 });
  }
  render('15-late-night-macbook-bed-loop.wav', t, { targetPeak: 0.52, delayBeats: 0.75, delayMix: 0.14, reverbMix: 0.36 });
}

// ============================================================================
// SITUATIONAL & EMOTION CUES (16–22)
// ============================================================================

// 16. "One More Thing..." Reveal (~4.8s)
{
  const t = new AppleEraTrack({ bpm: 106, durationSec: 4.8, seed: 1600 });
  t.addAirWhoosh({ startBeat: 0, durBeats: 3.0, gain: 0.24, upward: true });
  t.addAquaPad({ startBeat: 0.2, durBeats: 3.2, notes: ['E3', 'B3', 'E4'], gain: 0.16, attack: 0.7, cutoff: 1400 });
  t.addMacChime({ startBeat: 3.2, durBeats: 4.0, notes: ['A2', 'E3', 'C#4', 'G#4', 'B4', 'E5'], gain: 0.3, attack: 0.04, release: 1.8 });
  t.addGlassMallet({ startBeat: 3.2, note: 'A5', gain: 0.22, decay: 0.75, pan: -0.3 });
  t.addGlassMallet({ startBeat: 3.45, note: 'E6', gain: 0.22, decay: 0.9, pan: 0.3 });
  render('16-one-more-thing-reveal.wav', t, { targetPeak: 0.86, reverbMix: 0.42, fadeOutSec: 1.3 });
}

// 17. Eureka! Glass Chime (~3.0s)
{
  const t = new AppleEraTrack({ bpm: 120, durationSec: 3.0, seed: 1700 });
  const notes = ['E5', 'G#5', 'B5', 'D#6', 'E6'];
  for (let i = 0; i < notes.length; i++) {
    t.addGlassMallet({ startBeat: i * 0.26, note: notes[i], gain: 0.22, decay: 0.7, pan: -0.4 + i * 0.2 });
  }
  t.addRhodesChord({ startBeat: 0.8, durBeats: 2.5, notes: ['E4', 'G#4', 'B4', 'D#5'], gain: 0.18, release: 1.1 });
  render('17-eureka-glass-chime.wav', t, { targetPeak: 0.85, delayBeats: 0.5, delayMix: 0.2, reverbMix: 0.36, fadeOutSec: 0.9 });
}

// 18. Classic Mac Error / Oops Cue (~3.2s)
{
  const t = new AppleEraTrack({ bpm: 116, durationSec: 3.2, seed: 1800 });
  t.addWoodClick(0, { freq: 720, gain: 0.22 });
  t.addGlassMallet({ startBeat: 0.0, note: 'G4', gain: 0.24, decay: 0.25 });
  t.addGlassMallet({ startBeat: 0.5, note: 'Gb4', gain: 0.24, decay: 0.25 });
  t.addGlassMallet({ startBeat: 1.0, note: 'F4', gain: 0.24, decay: 0.25 });
  t.addGlassMallet({ startBeat: 1.5, note: 'C4', gain: 0.26, decay: 0.55 });
  t.addWarmBass({ startBeat: 1.4, durBeats: 2.2, note: 'Eb2', pitchSlideTo: 'C1', gain: 0.3, cutoff: 650 });
  t.addFingerSnap(2.5, { gain: 0.18 });
  render('18-classic-mac-error-oops.wav', t, { targetPeak: 0.85, fadeOutSec: 0.8 });
}

// 19. Quirky Newton / Culture-Shock Comedy (~4.0s)
{
  const t = new AppleEraTrack({ bpm: 122, durationSec: 4.0, seed: 1900 });
  const pizz = [
    [0.0, 'Bb3'], [0.5, 'D4'], [1.0, 'F4'], [1.5, 'G4'], [2.0, 'F4'], [2.5, 'D4'],
    [3.0, 'Eb4'], [3.75, 'F4'], [4.5, 'Bb4']
  ];
  for (const [sb, n] of pizz) {
    t.addPluckedString({ startBeat: sb, durBeats: 0.65, note: n, gain: 0.24, brightness: 0.976 });
    t.addWoodClick(sb, { freq: 960, gain: 0.14 });
  }
  t.addClickWheelTick(5.2, { gain: 0.22, pan: -0.2 });
  t.addClickWheelTick(5.45, { gain: 0.24, pan: 0.2 });
  t.addGlassMallet({ startBeat: 5.5, note: 'Bb5', gain: 0.22, decay: 0.65 });
  render('19-quirky-newton-comedy.wav', t, { targetPeak: 0.85, fadeOutSec: 0.7 });
}

// 20. Deep Thought Reflection Pause (~6.5s)
{
  const t = new AppleEraTrack({ bpm: 82, durationSec: 6.5, seed: 2000 });
  t.addAquaPad({ startBeat: 0, durBeats: 6.5, notes: ['Ab3', 'Eb4', 'G4', 'C5'], gain: 0.2, attack: 0.6, release: 1.8, cutoff: 950 });
  t.addRhodesChord({ startBeat: 0.2, durBeats: 5.5, notes: ['Ab3', 'C4', 'Eb4', 'G4'], gain: 0.22, bark: 0.6, release: 1.6 });
  t.addGlassMallet({ startBeat: 2.2, note: 'Eb6', gain: 0.16, decay: 1.2, pan: 0.25 });
  t.addWarmBass({ startBeat: 0.2, durBeats: 5.2, note: 'Ab1', gain: 0.22, cutoff: 320 });
  render('20-deep-thought-reflection.wav', t, { targetPeak: 0.8, reverbMix: 0.42, fadeOutSec: 2.0 });
}

// 21. Quick Tip Bell Ping (~1.8s)
{
  const t = new AppleEraTrack({ bpm: 120, durationSec: 1.8, seed: 2100 });
  t.addGlassMallet({ startBeat: 0.0, note: 'C6', gain: 0.28, decay: 0.65, pan: -0.15 });
  t.addGlassMallet({ startBeat: 0.22, note: 'G6', gain: 0.26, decay: 0.75, pan: 0.15 });
  render('21-quick-tip-bell-ping.wav', t, { targetPeak: 0.84, delayBeats: 0.25, delayMix: 0.16, reverbMix: 0.36, fadeOutSec: 0.65 });
}

// 22. Milestone Level-Up Commercial Fanfare (~4.2s)
{
  const t = new AppleEraTrack({ bpm: 118, durationSec: 4.2, seed: 2200 });
  const chords = [
    [0.0, 1.0, ['D4', 'F#4', 'A4'], 'D2'],
    [1.0, 1.0, ['G3', 'B3', 'D4', 'F#4'], 'G1'],
    [2.0, 1.0, ['A3', 'C#4', 'E4', 'G4'], 'A1'],
    [3.0, 3.6, ['D4', 'F#4', 'A4', 'C#5', 'E5'], 'D2']
  ];
  for (const [sb, db, ch, bn] of chords) {
    t.addRhodesChord({ startBeat: sb, durBeats: db, notes: ch, gain: 0.2 });
    t.addWarmBass({ startBeat: sb, durBeats: db, note: bn, gain: 0.24 });
    t.addPluckedString({ startBeat: sb, durBeats: db + 0.4, note: ch[ch.length - 1], gain: 0.22 });
    t.addSoftKick(sb, 0.32);
  }
  t.addFingerSnap(1.0, { gain: 0.2 });
  t.addFingerSnap(3.0, { gain: 0.22 });
  t.addMacChime({ startBeat: 3.0, durBeats: 3.5, notes: ['D3', 'A3', 'F#4', 'C#5', 'D5'], gain: 0.24, release: 1.2 });
  render('22-milestone-level-up-fanfare.wav', t, { targetPeak: 0.86, fadeOutSec: 1.0 });
}

console.log('Successfully generated all 22 Apple Computer Era .wav files!');


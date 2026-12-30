import fs from 'node:fs';
import path from 'node:path';
import { MemphisTrack } from './lib/memphis-synth-engine.mjs';

const outDir = path.resolve('public/podcast-audio');
fs.mkdirSync(outDir, { recursive: true });

const results = [];

function record(filename, meta) {
  results.push({ filename, ...meta });
  console.log(`Rendered ${filename} (${meta.durationSec}s, ${(meta.fileBytes / 1024 / 1024).toFixed(2)} MB)`);
}

// ============================================================================
// TRACK 01: MAIN INTRO THEME (118 BPM, C Minor, 10 bars = ~20.34s)
// Dramatic 1986 Simmons tom fill -> Juno Brass Cm-Ab-Fm-G hook -> Host resolve
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 10, seed: 101 });

  // Bar 1 (beats 0..3.9): Rising neon broadcast sweep + Simmons tom roll
  t.addSynthWhoosh({ startBeat: 0, durBeats: 3.75, gain: 0.24, upward: true });
  t.addSimmonsTom(1.5, { pitch: 'high', gain: 0.34, pan: -0.35 });
  t.addSimmonsTom(2.0, { pitch: 'high', gain: 0.35, pan: -0.2 });
  t.addSimmonsTom(2.5, { pitch: 'mid', gain: 0.36, pan: 0.1 });
  t.addSimmonsTom(3.0, { pitch: 'mid', gain: 0.38, pan: 0.25 });
  t.addSimmonsTom(3.5, { pitch: 'low', gain: 0.42, pan: 0.4 });
  t.addGatedSnare(3.75, 0.36, 0.18);

  const prog = [
    { bar: 1, chord: ['C4', 'Eb4', 'G4', 'Bb4'], bass: 'C2' },
    { bar: 2, chord: ['Ab3', 'C4', 'Eb4', 'G4'], bass: 'Ab1' },
    { bar: 3, chord: ['F3', 'Ab3', 'C4', 'Eb4'], bass: 'F1' },
    { bar: 4, chord: ['G3', 'B3', 'D4', 'F4'], bass: 'G1' },
    { bar: 5, chord: ['C4', 'Eb4', 'G4', 'Bb4'], bass: 'C2' },
    { bar: 6, chord: ['Ab3', 'C4', 'Eb4', 'G4'], bass: 'Ab1' },
    { bar: 7, chord: ['F3', 'Ab3', 'C4', 'Eb4'], bass: 'F1' },
    { bar: 8, chord: ['G3', 'B3', 'D4', 'F4'], bass: 'G1' }
  ];

  for (const p of prog) {
    const b0 = p.bar * 4;
    // Juno brass stab on beat 1 + syncopated beat 2.5
    t.addJunoChord({
      startBeat: b0,
      durBeats: 1.75,
      notes: p.chord,
      gain: 0.24,
      cutoffStart: 3600,
      cutoffEnd: 1100,
      reverb: 0.3
    });
    t.addJunoChord({
      startBeat: b0 + 2.5,
      durBeats: 1.25,
      notes: p.chord,
      gain: 0.19,
      cutoffStart: 3100,
      cutoffEnd: 950,
      reverb: 0.3
    });

    // Punchy 80s driving 8th-note SH-101 bassline
    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const octShift = i === 1 || i === 4 ? 12 : 0;
      const rootFreqMap = { C2: 36, Ab1: 32, F1: 29, G1: 31 };
      const midi = rootFreqMap[p.bass] + octShift;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: midi,
        gain: 0.28,
        cutoffStart: 1750,
        cutoffEnd: 200
      });
    }

    // LinnDrum groove: kick + gated snare on 2 & 4 + crisp 8th hats
    t.addKick(b0, 0.48);
    t.addKick(b0 + 1.5, 0.36);
    t.addKick(b0 + 2.0, 0.46);
    t.addGatedSnare(b0 + 1.0, 0.35, 0.19);
    t.addGatedSnare(b0 + 3.0, 0.37, 0.21);

    for (let h = 0; h < 8; h++) {
      const isOpen = h === 6;
      t.addHat(b0 + h * 0.5, { open: isOpen, gain: h % 2 === 0 ? 0.11 : 0.08 });
    }

    // Signature DX7 FM arpeggio twinkle across top
    const arpNotes = [p.chord[0], p.chord[1], p.chord[2], p.chord[3]];
    for (let a = 0; a < 4; a++) {
      t.addFmBell({
        startBeat: b0 + a * 0.5 + 0.25,
        durBeats: 0.38,
        note: arpNotes[a],
        gain: 0.14,
        modRatio: 2.0,
        modIndex: 2.4,
        pan: a % 2 === 0 ? -0.3 : 0.3
      });
    }
  }

  // Catchy Arcade Lead hook over Bars 5–8 (beats 20..35.5)
  const hook = [
    [20.0, 1.25, 'G5'], [21.5, 0.5, 'Eb5'], [22.0, 1.5, 'C5'],
    [24.0, 1.25, 'Ab5'], [25.5, 0.5, 'G5'], [26.0, 1.5, 'Eb5'],
    [28.0, 1.0, 'F5'], [29.0, 0.5, 'G5'], [29.5, 1.0, 'Ab5'], [30.5, 1.0, 'G5'],
    [32.0, 1.5, 'G5'], [33.5, 1.0, 'F5'], [34.5, 1.25, 'D5']
  ];
  for (const [sb, db, n] of hook) {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.15, duty: 0.28, pan: 0.12 });
  }

  // Bar 9 (beats 36..39.9): Warm sustained resolve chord for host voiceover entrance
  t.addKick(36.0, 0.45);
  t.addJunoChord({
    startBeat: 36.0,
    durBeats: 3.6,
    notes: ['C3', 'G3', 'Eb4', 'G4', 'D5'],
    gain: 0.24,
    cutoffStart: 3200,
    cutoffEnd: 620,
    release: 0.85
  });
  t.addFmBell({ startBeat: 36.0, durBeats: 1.5, note: 'C6', gain: 0.2, modIndex: 3.0, release: 1.1 });
  t.addSynthBass({ startBeat: 36.0, durBeats: 3.2, note: 'C2', gain: 0.26, decay: 0.6, sustain: 0.4 });

  record('01-main-intro-theme.wav', t.masterAndWriteWav(path.join(outDir, '01-main-intro-theme.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.75,
    delayMix: 0.18,
    reverbMix: 0.26,
    fadeOutSec: 1.1
  }));
}

// ============================================================================
// TRACK 02: OUTRO & CREDITS GROOVE (118 BPM, C Minor, 11 bars = ~22.37s)
// Warm reprise with DX7 electric piano + lush fading pad for closing CTA
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 11, seed: 202 });

  const prog = [
    ['C4', 'Eb4', 'G4', 'Bb4'],
    ['Ab3', 'C4', 'Eb4', 'G4'],
    ['F3', 'Ab3', 'C4', 'Eb4'],
    ['G3', 'B3', 'D4', 'F4']
  ];
  const bassRoots = ['C2', 'Ab1', 'F1', 'G1'];

  for (let bar = 0; bar < 10; bar++) {
    const b0 = bar * 4;
    const pIdx = bar % 4;
    const chord = prog[pIdx];
    const bassNote = bassRoots[pIdx];

    // Warm lush pad wash
    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.8,
      notes: chord,
      gain: bar >= 8 ? 0.14 : 0.19,
      attack: 0.18,
      cutoffStart: 1900,
      cutoffEnd: 850,
      reverb: 0.42
    });

    // Glossy DX7 EP chord arpeggio
    for (let step = 0; step < 4; step++) {
      t.addFmBell({
        startBeat: b0 + step,
        durBeats: 0.85,
        note: chord[step],
        gain: 0.15,
        modRatio: 2.0,
        modIndex: 1.6,
        pan: step % 2 === 0 ? -0.28 : 0.28
      });
    }

    // Gentle warm pulse bass & soft drums through bar 8
    if (bar < 9) {
      t.addSynthBass({ startBeat: b0, durBeats: 1.8, note: bassNote, gain: 0.22, cutoffStart: 950, cutoffEnd: 180 });
      t.addSynthBass({ startBeat: b0 + 2.0, durBeats: 1.7, note: bassNote, gain: 0.2, cutoffStart: 880, cutoffEnd: 180 });
      t.addKick(b0, 0.36);
      t.addKick(b0 + 2.0, 0.32);
      t.addGatedSnare(b0 + 1.0, 0.2, 0.14);
      t.addGatedSnare(b0 + 3.0, 0.21, 0.15);
      for (let h = 0; h < 8; h++) {
        t.addHat(b0 + h * 0.5, { gain: 0.065 });
      }
    }

    // Gentle closing bell melody in bars 4–7
    if (bar >= 4 && bar <= 7) {
      t.addArcadeLead({ startBeat: b0, durBeats: 1.5, note: chord[2], gain: 0.09, cutoff: 2100, pan: -0.2 });
      t.addArcadeLead({ startBeat: b0 + 2.0, durBeats: 1.5, note: chord[3], gain: 0.09, cutoff: 2100, pan: 0.2 });
    }
  }

  // Final long sustain chord bar 10
  t.addJunoChord({
    startBeat: 40.0,
    durBeats: 3.5,
    notes: ['C3', 'G3', 'Eb4', 'D5'],
    gain: 0.18,
    attack: 0.12,
    cutoffStart: 1800,
    cutoffEnd: 500,
    release: 1.5
  });
  t.addFmBell({ startBeat: 40.0, durBeats: 2.5, note: 'C6', gain: 0.16, modIndex: 2.0, release: 1.8 });

  record('02-outro-credits-groove.wav', t.masterAndWriteWav(path.join(outDir, '02-outro-credits-groove.wav'), {
    targetPeak: 0.82,
    delayBeats: 0.75,
    delayMix: 0.2,
    reverbMix: 0.34,
    fadeOutSec: 2.8
  }));
}

// ============================================================================
// TRACK 03: SEGMENT TRANSITION BUMPER (122 BPM, F Major, 3 bars = ~5.90s)
// Neon whoosh -> tom fill -> bright 1986 FM brass chapter transition sting
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 122, bars: 3, seed: 303 });

  t.addSynthWhoosh({ startBeat: 0.0, durBeats: 2.2, gain: 0.26, upward: true });
  t.addSimmonsTom(1.5, { pitch: 'high', gain: 0.3, pan: -0.3 });
  t.addSimmonsTom(2.25, { pitch: 'mid', gain: 0.32, pan: 0.0 });
  t.addSimmonsTom(3.0, { pitch: 'low', gain: 0.36, pan: 0.3 });
  t.addGatedSnare(3.5, 0.34, 0.17);

  // Beat 4..8: punchy 4-note ascending transition riff
  const notes = ['F4', 'G4', 'A4', 'C5'];
  for (let i = 0; i < 4; i++) {
    t.addFmBell({ startBeat: 4.0 + i * 0.75, durBeats: 0.65, note: notes[i], gain: 0.2, modIndex: 2.8 });
  }
  t.addSynthBass({ startBeat: 4.0, durBeats: 1.8, note: 'F2', gain: 0.28 });
  t.addSynthBass({ startBeat: 6.0, durBeats: 1.6, note: 'C2', gain: 0.28 });
  t.addKick(4.0, 0.45);
  t.addKick(6.0, 0.42);
  t.addGatedSnare(5.0, 0.32, 0.18);
  t.addGatedSnare(7.0, 0.34, 0.18);

  // Final Bar 3 (beats 8..11.9): Sparkling Fmaj9 sustained chime hit
  t.addKick(8.0, 0.46);
  t.addJunoChord({
    startBeat: 8.0,
    durBeats: 2.8,
    notes: ['F3', 'C4', 'E4', 'G4', 'A4'],
    gain: 0.25,
    cutoffStart: 3800,
    cutoffEnd: 950,
    release: 0.9
  });
  t.addFmBell({ startBeat: 8.0, durBeats: 2.0, note: 'F5', gain: 0.22, release: 1.2, pan: -0.25 });
  t.addFmBell({ startBeat: 8.25, durBeats: 2.0, note: 'A5', gain: 0.22, release: 1.2, pan: 0.25 });
  t.addFmBell({ startBeat: 8.5, durBeats: 2.0, note: 'C6', gain: 0.22, release: 1.2 });

  record('03-segment-transition-bumper.wav', t.masterAndWriteWav(path.join(outDir, '03-segment-transition-bumper.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.5,
    delayMix: 0.2,
    reverbMix: 0.28,
    fadeOutSec: 0.9
  }));
}

// ============================================================================
// TRACK 04: QUICK STINGER POP (126 BPM, C Major, 1.5 bars = ~2.86s)
// Short 8-bit + FM bell popup for visual graphics & rapid topic cuts
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 126, durationSec: 2.85, seed: 404 });

  t.addCowbell(0.0, { gain: 0.18, pan: -0.2 });
  t.addArcadeLead({ startBeat: 0.0, durBeats: 0.35, note: 'C5', gain: 0.18, duty: 0.3 });
  t.addArcadeLead({ startBeat: 0.4, durBeats: 0.35, note: 'E5', gain: 0.19, duty: 0.3 });
  t.addArcadeLead({ startBeat: 0.8, durBeats: 0.35, note: 'G5', gain: 0.2, duty: 0.3 });
  t.addGatedSnare(1.25, 0.28, 0.13);
  t.addCowbell(1.25, { gain: 0.16, pan: 0.2 });

  t.addJunoChord({
    startBeat: 1.25,
    durBeats: 2.2,
    notes: ['C4', 'E4', 'G4', 'B4', 'D5'],
    gain: 0.24,
    cutoffStart: 4200,
    cutoffEnd: 1100,
    release: 0.9
  });
  t.addFmBell({ startBeat: 1.25, durBeats: 2.0, note: 'C6', gain: 0.24, modIndex: 3.2, release: 1.2 });

  record('04-quick-stinger-pop.wav', t.masterAndWriteWav(path.join(outDir, '04-quick-stinger-pop.wav'), {
    targetPeak: 0.85,
    delayBeats: 0.5,
    delayMix: 0.22,
    reverbMix: 0.28,
    fadeOutSec: 0.75
  }));
}

// ============================================================================
// TRACK 05: STORYTELLING VOICEOVER BED (96 BPM, Ab Major, 8 bars = 20.00s LOOP)
// Warm, mellow low-passed 1986 pads + gentle DX7 keys engineered under voice
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 96, bars: 8, wrapLoop: true, seed: 505 });

  const prog = [
    ['Ab3', 'C4', 'Eb4', 'G4'],
    ['F3', 'Ab3', 'C4', 'Eb4'],
    ['Db3', 'F3', 'Ab3', 'C4'],
    ['Eb3', 'G3', 'Bb3', 'C4']
  ];
  const bass = ['Ab1', 'F1', 'Db2', 'Eb2'];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    const bn = bass[bar % 4];

    // Warm dark pad keeping 1kHz–4kHz vocal clarity open
    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.9,
      notes: ch,
      gain: 0.16,
      attack: 0.25,
      cutoffStart: 1250,
      cutoffEnd: 620,
      reverb: 0.42
    });

    // Soft DX7 electric piano accents
    t.addFmBell({ startBeat: b0, durBeats: 1.4, note: ch[1], gain: 0.12, modIndex: 1.2, pan: -0.25 });
    t.addFmBell({ startBeat: b0 + 1.5, durBeats: 1.4, note: ch[2], gain: 0.11, modIndex: 1.1, pan: 0.25 });
    t.addFmBell({ startBeat: b0 + 3.0, durBeats: 0.9, note: ch[3], gain: 0.11, modIndex: 1.3 });

    // Gentle muted deep sub bass
    t.addSynthBass({ startBeat: b0, durBeats: 1.8, note: bn, gain: 0.22, cutoffStart: 480, cutoffEnd: 150 });
    t.addSynthBass({ startBeat: b0 + 2.0, durBeats: 1.8, note: bn, gain: 0.18, cutoffStart: 420, cutoffEnd: 150 });

    // Minimal soft heartbeat kick + subtle tick hats
    t.addKick(b0, 0.28);
    t.addKick(b0 + 2.5, 0.2);
    t.addHat(b0 + 1.0, { gain: 0.05 });
    t.addHat(b0 + 3.0, { gain: 0.05 });
  }

  record('05-storytelling-bed-loop.wav', t.masterAndWriteWav(path.join(outDir, '05-storytelling-bed-loop.wav'), {
    targetPeak: 0.52,
    delayBeats: 0.75,
    delayMix: 0.14,
    reverbMix: 0.32
  }));
}

// ============================================================================
// TRACK 06: DEEP-TECH FOCUS BED (108 BPM, D Minor, 8 bars = ~17.78s LOOP)
// Modular Neo-Brutalist arpeggio + sub pulse for architecture walkthroughs
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 108, bars: 8, wrapLoop: true, seed: 606 });

  const chords = [
    ['D4', 'F4', 'A4', 'E5'],
    ['Bb3', 'D4', 'F4', 'A4'],
    ['G3', 'Bb3', 'D4', 'F4'],
    ['A3', 'D4', 'E4', 'G4']
  ];
  const bass = ['D2', 'Bb1', 'G1', 'A1'];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = chords[bar % 4];
    const bn = bass[bar % 4];

    // Steady minimal 8th-note modular arpeggio through warm filter
    for (let step = 0; step < 8; step++) {
      t.addArcadeLead({
        startBeat: b0 + step * 0.5,
        durBeats: 0.35,
        note: ch[step % 4],
        gain: 0.085,
        duty: 0.45,
        cutoff: 1350,
        vibratoDepth: 0,
        pan: step % 2 === 0 ? -0.35 : 0.35,
        reverb: 0.28
      });
    }

    // Subtle radar ping on beat 1 every 2 bars
    if (bar % 2 === 0) {
      t.addFmBell({ startBeat: b0, durBeats: 1.5, note: 'A5', gain: 0.1, modRatio: 3.0, modIndex: 1.5, release: 0.8 });
    }

    // Clean tight sub-pulse
    for (let p = 0; p < 4; p++) {
      t.addSynthBass({ startBeat: b0 + p, durBeats: 0.75, note: bn, gain: 0.21, cutoffStart: 560, cutoffEnd: 160 });
    }

    t.addKick(b0, 0.3);
    t.addKick(b0 + 2.0, 0.26);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { gain: h % 2 === 0 ? 0.065 : 0.035 });
    }
  }

  record('06-deep-tech-focus-bed.wav', t.masterAndWriteWav(path.join(outDir, '06-deep-tech-focus-bed.wav'), {
    targetPeak: 0.52,
    delayBeats: 0.75,
    delayMix: 0.22,
    reverbMix: 0.26
  }));
}

// ============================================================================
// TRACK 07: "AHA!" / PRO-TIP INSIGHT CUE (120 BPM, G Major, ~3.5s)
// Sparkling ascending DX7 chimes + warm Juno Major 9 swell
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 120, durationSec: 3.5, seed: 707 });

  const cascade = ['G4', 'B4', 'D5', 'F#5', 'A5', 'D6'];
  for (let i = 0; i < cascade.length; i++) {
    t.addFmBell({
      startBeat: i * 0.32,
      durBeats: 1.2,
      note: cascade[i],
      gain: 0.2,
      modRatio: 2.0,
      modIndex: 2.6,
      release: 1.2,
      pan: -0.4 + (i / (cascade.length - 1)) * 0.8
    });
  }

  t.addJunoChord({
    startBeat: 1.6,
    durBeats: 2.8,
    notes: ['G3', 'B3', 'D4', 'F#4', 'A4'],
    gain: 0.22,
    attack: 0.14,
    cutoffStart: 3600,
    cutoffEnd: 1100,
    release: 1.2
  });

  record('07-eureka-aha-moment.wav', t.masterAndWriteWav(path.join(outDir, '07-eureka-aha-moment.wav'), {
    targetPeak: 0.84,
    delayBeats: 0.5,
    delayMix: 0.25,
    reverbMix: 0.38,
    fadeOutSec: 1.0
  }));
}

// ============================================================================
// TRACK 08: PLOT TWIST / PRODUCTION INCIDENT CUE (114 BPM, C Minor, ~4.0s)
// Dramatic 1986 snare + tom impact -> brass stab -> descending bass slide
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 114, durationSec: 4.0, seed: 808 });

  t.addGatedSnare(0.0, 0.42, 0.26);
  t.addSimmonsTom(0.15, { pitch: 'low', gain: 0.42 });
  t.addJunoChord({
    startBeat: 0.2,
    durBeats: 1.4,
    notes: ['C3', 'Eb3', 'G3', 'B3', 'F#4'],
    gain: 0.28,
    cutoffStart: 4200,
    cutoffEnd: 750,
    release: 0.4
  });

  // Dramatic descending bass slide
  t.addSynthBass({
    startBeat: 0.4,
    durBeats: 2.2,
    note: 'G2',
    pitchSlideTo: 'C1',
    gain: 0.34,
    cutoffStart: 2200,
    cutoffEnd: 160,
    decay: 0.4,
    release: 0.5
  });

  // Suspicious diminished bell stabs
  t.addFmBell({ startBeat: 1.75, durBeats: 0.8, note: 'Gb5', gain: 0.2, modRatio: 1.5, modIndex: 3.2, pan: -0.3 });
  t.addFmBell({ startBeat: 2.25, durBeats: 0.8, note: 'Eb5', gain: 0.2, modRatio: 1.5, modIndex: 3.0, pan: 0.3 });
  t.addFmBell({ startBeat: 2.8, durBeats: 1.6, note: 'C5', gain: 0.22, modRatio: 1.5, modIndex: 2.8, release: 1.0 });

  record('08-plot-twist-mistake-cue.wav', t.masterAndWriteWav(path.join(outDir, '08-plot-twist-mistake-cue.wav'), {
    targetPeak: 0.88,
    delayBeats: 0.5,
    delayMix: 0.2,
    reverbMix: 0.35,
    fadeOutSec: 0.9
  }));
}

// ============================================================================
// TRACK 09: FUNNY / CULTURE SHOCK SITCOM BOUNCE (124 BPM, Bb Major, ~4.5s)
// Bouncy 1980s slap-synth bass + cheeky square lead + retro cowbell groove
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 124, durationSec: 4.5, seed: 909 });

  const bassBounce = [
    [0.0, 'Bb1'], [0.75, 'Bb1'], [1.5, 'D2'], [2.0, 'F2'], [2.5, 'G2'], [3.0, 'F2'], [3.5, 'D2'],
    [4.0, 'Eb2'], [4.75, 'Eb2'], [5.5, 'F2'], [6.0, 'Bb2'], [7.0, 'Bb1']
  ];
  for (const [sb, n] of bassBounce) {
    t.addSynthBass({ startBeat: sb, durBeats: 0.45, note: n, gain: 0.3, cutoffStart: 2400, cutoffEnd: 260 });
  }

  const melody = [
    [0.0, 0.35, 'D5'], [0.5, 0.35, 'F5'], [1.0, 0.45, 'Bb5'], [1.75, 0.35, 'G5'],
    [2.5, 0.35, 'F5'], [3.0, 0.35, 'D5'], [3.5, 0.35, 'Eb5'],
    [4.0, 0.75, 'G5'], [5.0, 0.4, 'F5'], [5.5, 0.35, 'D5'], [6.0, 1.8, 'Bb5']
  ];
  for (const [sb, db, n] of melody) {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.17, duty: 0.22, cutoff: 3800 });
  }

  // Playful 80s cowbell & rim beat
  for (let b = 0; b < 7; b++) {
    t.addCowbell(b, { gain: b % 2 === 0 ? 0.17 : 0.12 });
    if (b % 2 === 0) t.addKick(b, 0.4);
    else t.addGatedSnare(b, 0.25, 0.12);
  }
  // Double cowbell comedy finish!
  t.addCowbell(6.0, { gain: 0.2, pan: -0.25 });
  t.addCowbell(6.5, { gain: 0.22, pan: 0.25 });
  t.addJunoChord({
    startBeat: 6.0,
    durBeats: 2.2,
    notes: ['Bb3', 'D4', 'F4', 'G4'],
    gain: 0.22,
    cutoffStart: 3600,
    cutoffEnd: 1200,
    release: 0.7
  });

  record('09-funny-awkward-memphis.wav', t.masterAndWriteWav(path.join(outDir, '09-funny-awkward-memphis.wav'), {
    targetPeak: 0.85,
    delayBeats: 0.5,
    delayMix: 0.16,
    reverbMix: 0.22,
    fadeOutSec: 0.6
  }));
}

// ============================================================================
// TRACK 10: COFFEE CHAT & INTERVIEW BED (102 BPM, Eb Major, 8 bars = ~18.82s LOOP)
// Warm 1986 City-Pop DX7 electric piano + melodic groove for guest interviews
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 102, bars: 8, wrapLoop: true, seed: 1010 });

  const prog = [
    ['Eb3', 'G3', 'Bb3', 'D4', 'F4'],
    ['C3', 'Eb3', 'G3', 'Bb3', 'D4'],
    ['F3', 'Ab3', 'C4', 'Eb4', 'G4'],
    ['Bb2', 'F3', 'Ab3', 'C4', 'D4']
  ];
  const bassNotes = ['Eb2', 'C2', 'F1', 'Bb1'];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const ch = prog[bar % 4];
    const bn = bassNotes[bar % 4];

    // Gentle Juno backdrop
    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.8,
      notes: [ch[0], ch[1], ch[2], ch[3]],
      gain: 0.12,
      attack: 0.16,
      cutoffStart: 1350,
      cutoffEnd: 680,
      reverb: 0.36
    });

    // City-Pop DX7 electric piano comping rhythm (1, 2.5, 3.5)
    for (const hitBeat of [0, 2.5, 3.5]) {
      for (let k = 1; k < ch.length; k++) {
        t.addFmBell({
          startBeat: b0 + hitBeat,
          durBeats: hitBeat === 0 ? 1.8 : 0.7,
          note: ch[k],
          gain: 0.09,
          modRatio: 2.0,
          modIndex: 1.5,
          pan: k % 2 === 0 ? -0.25 : 0.25
        });
      }
    }

    // Warm melodic bass
    t.addSynthBass({ startBeat: b0, durBeats: 1.75, note: bn, gain: 0.22, cutoffStart: 620, cutoffEnd: 170 });
    t.addSynthBass({ startBeat: b0 + 2.5, durBeats: 1.2, note: ch[0], gain: 0.19, cutoffStart: 560, cutoffEnd: 165 });

    // Light relaxed brushed groove
    t.addKick(b0, 0.28);
    t.addKick(b0 + 2.5, 0.22);
    t.addGatedSnare(b0 + 1.0, 0.13, 0.11);
    t.addGatedSnare(b0 + 3.0, 0.13, 0.11);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 7, gain: h % 2 === 0 ? 0.06 : 0.035 });
    }
  }

  record('10-coffee-chat-interview-bed.wav', t.masterAndWriteWav(path.join(outDir, '10-coffee-chat-interview-bed.wav'), {
    targetPeak: 0.52,
    delayBeats: 0.75,
    delayMix: 0.16,
    reverbMix: 0.3
  }));
}

// ============================================================================
// TRACK 11: COLD OPEN HOOK & REEL TEASER (118 BPM, C Minor, 6 bars = ~12.20s)
// Rapid Track 01 DNA: 1-bar Simmons tom pickup -> 4-bar Cm-Ab-Fm-G brass hook -> voice resolve
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 6, seed: 1101 });

  // Bar 0 (beats 0..3.9): Snappy broadcast whoosh + Simmons tom cascade
  t.addSynthWhoosh({ startBeat: 0.0, durBeats: 3.5, gain: 0.25, upward: true });
  t.addSimmonsTom(1.5, { pitch: 'high', gain: 0.35, pan: -0.35 });
  t.addSimmonsTom(2.25, { pitch: 'mid', gain: 0.37, pan: 0.0 });
  t.addSimmonsTom(3.0, { pitch: 'low', gain: 0.41, pan: 0.35 });
  t.addGatedSnare(3.5, 0.37, 0.18);

  const prog = [
    { bar: 1, chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { bar: 2, chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { bar: 3, chord: ['F3', 'Ab3', 'C4', 'Eb4'], midi: 29 },
    { bar: 4, chord: ['G3', 'B3', 'D4', 'F4'], midi: 31 }
  ];

  for (const p of prog) {
    const b0 = p.bar * 4;
    t.addJunoChord({
      startBeat: b0,
      durBeats: 1.75,
      notes: p.chord,
      gain: 0.24,
      cutoffStart: 3650,
      cutoffEnd: 1080,
      reverb: 0.3
    });
    t.addJunoChord({
      startBeat: b0 + 2.5,
      durBeats: 1.25,
      notes: p.chord,
      gain: 0.19,
      cutoffStart: 3150,
      cutoffEnd: 950,
      reverb: 0.3
    });

    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: p.midi + oct,
        gain: 0.28,
        cutoffStart: 1750,
        cutoffEnd: 200
      });
    }

    t.addKick(b0, 0.48);
    t.addKick(b0 + 1.5, 0.36);
    t.addKick(b0 + 2.0, 0.46);
    t.addGatedSnare(b0 + 1.0, 0.35, 0.19);
    t.addGatedSnare(b0 + 3.0, 0.37, 0.21);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.11 : 0.08 });
    }

    for (let a = 0; a < 4; a++) {
      t.addFmBell({
        startBeat: b0 + a * 0.5 + 0.25,
        durBeats: 0.38,
        note: p.chord[a],
        gain: 0.14,
        modRatio: 2.0,
        modIndex: 2.4,
        pan: a % 2 === 0 ? -0.3 : 0.3
      });
    }
  }

  // Catchy Track-01 style lead hook over Bars 1–4
  const hook = [
    [4.0, 1.25, 'G5'], [5.5, 0.5, 'Eb5'], [6.0, 1.5, 'C5'],
    [8.0, 1.25, 'Ab5'], [9.5, 0.5, 'G5'], [10.0, 1.5, 'Eb5'],
    [12.0, 1.0, 'F5'], [13.0, 0.5, 'G5'], [13.5, 1.0, 'Ab5'], [14.5, 1.0, 'G5'],
    [16.0, 1.25, 'G5'], [17.5, 0.75, 'F5'], [18.5, 1.0, 'D5']
  ];
  for (const [sb, db, n] of hook) {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.15, duty: 0.28, pan: 0.1 });
  }

  // Bar 5 (beats 20..23.9): Warm voiceover drop-in sustain
  t.addKick(20.0, 0.45);
  t.addJunoChord({
    startBeat: 20.0,
    durBeats: 3.4,
    notes: ['C3', 'G3', 'Eb4', 'G4', 'D5'],
    gain: 0.24,
    cutoffStart: 3200,
    cutoffEnd: 620,
    release: 0.85
  });
  t.addFmBell({ startBeat: 20.0, durBeats: 1.8, note: 'C6', gain: 0.2, modIndex: 3.0, release: 1.0 });
  t.addSynthBass({ startBeat: 20.0, durBeats: 3.0, note: 'C2', gain: 0.26, decay: 0.6, sustain: 0.4 });

  record('11-cold-open-hook-teaser.wav', t.masterAndWriteWav(path.join(outDir, '11-cold-open-hook-teaser.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.75,
    delayMix: 0.18,
    reverbMix: 0.26,
    fadeOutSec: 0.9
  }));
}

// ============================================================================
// TRACK 12: HIGH-ENERGY OUTRO ANTHEM (118 BPM, Cm -> Eb Maj, 10 bars = ~20.34s)
// Full-drive Track 01 twin built for closing CTAs, premiere end screens & YouTube outros
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 10, seed: 1202 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'Ab4'], midi: 34 },
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 1.75,
      notes: p.chord,
      gain: 0.23,
      cutoffStart: 3500,
      cutoffEnd: 1100,
      reverb: 0.32
    });
    t.addJunoChord({
      startBeat: b0 + 2.5,
      durBeats: 1.25,
      notes: p.chord,
      gain: 0.19,
      cutoffStart: 3000,
      cutoffEnd: 950,
      reverb: 0.32
    });

    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: p.midi + oct,
        gain: 0.27,
        cutoffStart: 1700,
        cutoffEnd: 210
      });
    }

    t.addKick(b0, 0.47);
    t.addKick(b0 + 1.5, 0.34);
    t.addKick(b0 + 2.0, 0.45);
    t.addGatedSnare(b0 + 1.0, 0.34, 0.19);
    t.addGatedSnare(b0 + 3.0, 0.36, 0.21);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.105 : 0.075 });
    }

    for (let a = 0; a < 4; a++) {
      t.addFmBell({
        startBeat: b0 + a * 0.5 + 0.25,
        durBeats: 0.45,
        note: p.chord[a],
        gain: 0.14,
        modRatio: 2.0,
        modIndex: 2.2,
        pan: a % 2 === 0 ? -0.32 : 0.32
      });
    }
  }

  // Soaring dual-phrase hero arcade melody across Bars 2–7 (beats 8..31)
  const anthemLead = [
    [8.0, 1.25, 'G5'], [9.5, 0.5, 'Eb5'], [10.0, 1.5, 'Bb5'],
    [12.0, 1.25, 'C6'], [13.5, 0.5, 'Bb5'], [14.0, 1.5, 'G5'],
    [16.0, 1.0, 'F5'], [17.0, 0.5, 'G5'], [17.5, 1.0, 'Ab5'], [18.5, 1.0, 'Bb5'],
    [20.0, 3.2, 'Eb6'],
    [24.0, 1.25, 'G5'], [25.5, 0.5, 'Eb5'], [26.0, 1.5, 'Bb5'],
    [28.0, 1.25, 'C6'], [29.5, 0.5, 'D6'], [30.0, 1.75, 'Eb6']
  ];
  for (const [sb, db, n] of anthemLead) {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.14, duty: 0.3, pan: 0.14 });
  }

  // Bar 8 (beats 32..35.9): Victory Simmons tom outro fill into Bar 9 Ebmaj9 bell sustain
  t.addSimmonsTom(32.5, { pitch: 'high', gain: 0.35, pan: -0.35 });
  t.addSimmonsTom(33.25, { pitch: 'mid', gain: 0.37, pan: 0.0 });
  t.addSimmonsTom(34.0, { pitch: 'low', gain: 0.4, pan: 0.35 });
  t.addGatedSnare(35.0, 0.38, 0.22);

  t.addKick(36.0, 0.46);
  t.addJunoChord({
    startBeat: 36.0,
    durBeats: 3.4,
    notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'],
    gain: 0.24,
    cutoffStart: 3600,
    cutoffEnd: 720,
    release: 1.1
  });
  t.addFmBell({ startBeat: 36.0, durBeats: 2.2, note: 'Eb6', gain: 0.2, modIndex: 2.8, release: 1.4 });
  t.addSynthBass({ startBeat: 36.0, durBeats: 3.0, note: 'Eb2', gain: 0.26, decay: 0.6, sustain: 0.4 });

  record('12-episode-hype-outro-anthem.wav', t.masterAndWriteWav(path.join(outDir, '12-episode-hype-outro-anthem.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.75,
    delayMix: 0.19,
    reverbMix: 0.28,
    fadeOutSec: 1.8
  }));
}

// ============================================================================
// TRACK 13: SYNTH BRASS CHAPTER SLAM (118 BPM, C Minor, 3 bars = ~6.10s)
// Neon whoosh + 5-hit Simmons tom roll -> Cm7-G7 brass bounce -> resonant Cm9 slam
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 3, seed: 1303 });

  t.addSynthWhoosh({ startBeat: 0.0, durBeats: 2.2, gain: 0.25, upward: true });
  t.addSimmonsTom(1.5, { pitch: 'high', gain: 0.34, pan: -0.4 });
  t.addSimmonsTom(2.0, { pitch: 'high', gain: 0.35, pan: -0.2 });
  t.addSimmonsTom(2.5, { pitch: 'mid', gain: 0.37, pan: 0.0 });
  t.addSimmonsTom(3.0, { pitch: 'mid', gain: 0.39, pan: 0.22 });
  t.addSimmonsTom(3.5, { pitch: 'low', gain: 0.42, pan: 0.4 });

  // Bar 1 (beats 4..7.9): Bold Cm7 -> G7 Juno brass groove
  t.addJunoChord({ startBeat: 4.0, durBeats: 1.75, notes: ['C4', 'Eb4', 'G4', 'Bb4'], gain: 0.25, cutoffStart: 3800, cutoffEnd: 1100 });
  t.addJunoChord({ startBeat: 6.0, durBeats: 1.75, notes: ['G3', 'B3', 'D4', 'F4'], gain: 0.24, cutoffStart: 3600, cutoffEnd: 1050 });
  const bp = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
  bp.forEach((off, i) => {
    const baseMidi = off < 2 ? 36 : 31;
    t.addSynthBass({ startBeat: 4.0 + off, durBeats: 0.42, note: baseMidi + (i === 1 || i === 4 ? 12 : 0), gain: 0.28, cutoffStart: 1850, cutoffEnd: 220 });
  });
  t.addKick(4.0, 0.48);
  t.addKick(6.0, 0.46);
  t.addGatedSnare(5.0, 0.36, 0.19);
  t.addGatedSnare(7.0, 0.38, 0.21);
  for (let h = 0; h < 8; h++) t.addHat(4.0 + h * 0.5, { open: h === 6, gain: 0.1 });
  ['G5', 'Bb5', 'C6'].forEach((n, i) => {
    t.addArcadeLead({ startBeat: 4.0 + i * 1.0, durBeats: 0.75, note: n, gain: 0.15, duty: 0.28 });
  });

  // Bar 2 (beats 8..11.9): Final Cm9 brass & DX7 slam
  t.addKick(8.0, 0.48);
  t.addGatedSnare(8.0, 0.28, 0.16);
  t.addJunoChord({ startBeat: 8.0, durBeats: 2.8, notes: ['C3', 'G3', 'Eb4', 'G4', 'D5'], gain: 0.26, cutoffStart: 4000, cutoffEnd: 780, release: 0.9 });
  t.addFmBell({ startBeat: 8.0, durBeats: 2.0, note: 'C6', gain: 0.22, modIndex: 3.1, release: 1.1 });
  t.addSynthBass({ startBeat: 8.0, durBeats: 2.8, note: 'C2', gain: 0.28, decay: 0.5, sustain: 0.4 });

  record('13-synth-brass-chapter-slam.wav', t.masterAndWriteWav(path.join(outDir, '13-synth-brass-chapter-slam.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.5,
    delayMix: 0.2,
    reverbMix: 0.28,
    fadeOutSec: 0.85
  }));
}

// ============================================================================
// TRACK 14: FAST REWIND & FLASHBACK CUT (118 BPM, C Minor, 3.00s)
// Reverse sweep + rapid triple tom hit + sharp Cm7 Juno brass stab for flash edits
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, durationSec: 3.0, seed: 1404 });

  t.addSynthWhoosh({ startBeat: 0.0, durBeats: 1.25, gain: 0.25, upward: false });
  t.addSynthWhoosh({ startBeat: 1.1, durBeats: 1.35, gain: 0.26, upward: true });

  t.addSimmonsTom(1.5, { pitch: 'low', gain: 0.34, pan: 0.35 });
  t.addSimmonsTom(1.9, { pitch: 'mid', gain: 0.36, pan: 0.0 });
  t.addSimmonsTom(2.3, { pitch: 'high', gain: 0.38, pan: -0.35 });

  t.addKick(2.75, 0.48);
  t.addGatedSnare(2.75, 0.36, 0.2);
  t.addSynthBass({ startBeat: 2.75, durBeats: 2.2, note: 'C2', gain: 0.3, cutoffStart: 2000, cutoffEnd: 240 });
  t.addJunoChord({
    startBeat: 2.75,
    durBeats: 2.2,
    notes: ['C4', 'Eb4', 'G4', 'Bb4'],
    gain: 0.26,
    cutoffStart: 4200,
    cutoffEnd: 1000,
    release: 0.7
  });
  t.addFmBell({ startBeat: 2.75, durBeats: 1.2, note: 'G5', gain: 0.2, modIndex: 3.0, pan: -0.25 });
  t.addFmBell({ startBeat: 3.1, durBeats: 1.6, note: 'C6', gain: 0.22, modIndex: 3.2, pan: 0.25, release: 0.9 });

  record('14-fast-rewind-whoosh-cut.wav', t.masterAndWriteWav(path.join(outDir, '14-fast-rewind-whoosh-cut.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.375,
    delayMix: 0.22,
    reverbMix: 0.28,
    fadeOutSec: 0.6
  }));
}

// ============================================================================
// TRACK 15: DRIVING 1986 TECH NARRATIVE BED (118 BPM, C Minor, 8 bars = ~16.27s LOOP)
// Seamless Track-01 Cm-Ab-Fm-G momentum pocket tuned under voiceover (1-4 kHz clear)
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 8, wrapLoop: true, seed: 1505 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['F3', 'Ab3', 'C4', 'Eb4'], midi: 29 },
    { chord: ['G3', 'B3', 'D4', 'F4'], midi: 31 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 1.85,
      notes: p.chord,
      gain: 0.16,
      attack: 0.04,
      cutoffStart: 1280,
      cutoffEnd: 520,
      reverb: 0.32
    });
    t.addJunoChord({
      startBeat: b0 + 2.5,
      durBeats: 1.25,
      notes: p.chord,
      gain: 0.13,
      attack: 0.04,
      cutoffStart: 1120,
      cutoffEnd: 480,
      reverb: 0.32
    });

    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: p.midi + oct,
        gain: 0.24,
        cutoffStart: 760,
        cutoffEnd: 170
      });
    }

    t.addKick(b0, 0.34);
    t.addKick(b0 + 1.5, 0.24);
    t.addKick(b0 + 2.0, 0.31);
    t.addGatedSnare(b0 + 1.0, 0.18, 0.13);
    t.addGatedSnare(b0 + 3.0, 0.19, 0.14);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { gain: h % 2 === 0 ? 0.065 : 0.04 });
    }

    for (let a = 0; a < 4; a++) {
      t.addFmBell({
        startBeat: b0 + a * 0.5 + 0.25,
        durBeats: 0.4,
        note: p.chord[a],
        gain: 0.085,
        modRatio: 2.0,
        modIndex: 1.3,
        pan: a % 2 === 0 ? -0.3 : 0.3
      });
    }
  }

  record('15-driving-tech-narrative-bed.wav', t.masterAndWriteWav(path.join(outDir, '15-driving-tech-narrative-bed.wav'), {
    targetPeak: 0.54,
    delayBeats: 0.75,
    delayMix: 0.16,
    reverbMix: 0.28
  }));
}

// ============================================================================
// TRACK 16: BRIXO ROBOTICS LAB BED (116 BPM, F Minor, 8 bars = ~16.55s LOOP)
// Seamless Fm7-Db-Bbm7-C7 SH-101 octave groove, cowbell pulse & mechanical DX7 arps
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 116, bars: 8, wrapLoop: true, seed: 1606 });

  const prog = [
    { chord: ['F3', 'Ab3', 'C4', 'Eb4'], midi: 29 },
    { chord: ['Db3', 'F3', 'Ab3', 'C4'], midi: 37 },
    { chord: ['Bb3', 'Db4', 'F4', 'Ab4'], midi: 34 },
    { chord: ['C4', 'E4', 'G4', 'Bb4'], midi: 36 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.7,
      notes: p.chord,
      gain: 0.15,
      attack: 0.08,
      cutoffStart: 1350,
      cutoffEnd: 560,
      reverb: 0.3
    });

    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.4,
        note: p.midi + oct,
        gain: 0.24,
        cutoffStart: 780,
        cutoffEnd: 175
      });
    }

    for (let step = 0; step < 8; step++) {
      t.addFmBell({
        startBeat: b0 + step * 0.5,
        durBeats: 0.34,
        note: p.chord[step % 4],
        gain: 0.08,
        modRatio: 2.0,
        modIndex: 1.5,
        pan: step % 2 === 0 ? -0.35 : 0.35
      });
    }

    t.addKick(b0, 0.34);
    t.addKick(b0 + 2.0, 0.3);
    t.addGatedSnare(b0 + 1.0, 0.17, 0.13);
    t.addGatedSnare(b0 + 3.0, 0.18, 0.14);
    t.addCowbell(b0 + 1.5, { gain: 0.075, pan: -0.25 });
    t.addCowbell(b0 + 3.5, { gain: 0.075, pan: 0.25 });
    for (let h = 0; h < 8; h++) t.addHat(b0 + h * 0.5, { gain: 0.055 });

    if (bar === 7) {
      t.addSimmonsTom(b0 + 2.5, { pitch: 'high', gain: 0.22, pan: -0.3 });
      t.addSimmonsTom(b0 + 3.0, { pitch: 'mid', gain: 0.24, pan: 0.0 });
      t.addSimmonsTom(b0 + 3.5, { pitch: 'low', gain: 0.26, pan: 0.3 });
    }
  }

  record('16-brixo-robotics-lab-bed.wav', t.masterAndWriteWav(path.join(outDir, '16-brixo-robotics-lab-bed.wav'), {
    targetPeak: 0.54,
    delayBeats: 0.75,
    delayMix: 0.18,
    reverbMix: 0.26
  }));
}

// ============================================================================
// TRACK 17: AI AGENT MISSION BED (120 BPM, C Minor, 8 bars = 16.00s LOOP)
// Seamless Cm-Eb-Ab-G cyber-mission synthwave pocket for Agentic AI & KG walkthroughs
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 120, bars: 8, wrapLoop: true, seed: 1707 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['G3', 'B3', 'D4', 'F4'], midi: 31 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.75,
      notes: p.chord,
      gain: 0.145,
      attack: 0.08,
      cutoffStart: 1200,
      cutoffEnd: 500,
      reverb: 0.34
    });

    const bassPattern = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i % 2 === 1 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.38,
        note: p.midi + oct,
        gain: 0.22,
        cutoffStart: 700,
        cutoffEnd: 165
      });
    }

    for (let step = 0; step < 8; step++) {
      t.addArcadeLead({
        startBeat: b0 + step * 0.5,
        durBeats: 0.3,
        note: p.chord[step % 4],
        gain: 0.075,
        duty: 0.35,
        cutoff: 1280,
        vibratoDepth: 0,
        pan: step % 2 === 0 ? -0.32 : 0.32,
        reverb: 0.26
      });
    }

    t.addKick(b0, 0.33);
    t.addKick(b0 + 2.0, 0.3);
    t.addGatedSnare(b0 + 1.0, 0.17, 0.12);
    t.addGatedSnare(b0 + 3.0, 0.18, 0.13);
    for (let h = 0; h < 8; h++) t.addHat(b0 + h * 0.5, { gain: h % 2 === 0 ? 0.065 : 0.035 });
  }

  record('17-ai-agent-mission-bed.wav', t.masterAndWriteWav(path.join(outDir, '17-ai-agent-mission-bed.wav'), {
    targetPeak: 0.54,
    delayBeats: 0.75,
    delayMix: 0.2,
    reverbMix: 0.28
  }));
}

// ============================================================================
// TRACK 18: CAREER WIN / LEVEL-UP FANFARE (120 BPM, Eb Major, 5.00s)
// Simmons pickup -> Ab-Bb-Eb Juno brass triumph -> soaring arcade lead & DX7 chimes
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 120, durationSec: 5.0, seed: 1808 });

  t.addSimmonsTom(0.0, { pitch: 'high', gain: 0.34, pan: -0.35 });
  t.addSimmonsTom(0.5, { pitch: 'mid', gain: 0.36, pan: 0.0 });
  t.addSimmonsTom(1.0, { pitch: 'low', gain: 0.4, pan: 0.35 });
  t.addGatedSnare(1.5, 0.36, 0.18);

  t.addJunoChord({ startBeat: 2.0, durBeats: 1.75, notes: ['Ab3', 'C4', 'Eb4', 'G4'], gain: 0.24, cutoffStart: 3600, cutoffEnd: 1100 });
  t.addJunoChord({ startBeat: 4.0, durBeats: 1.75, notes: ['Bb3', 'D4', 'F4', 'Ab4'], gain: 0.25, cutoffStart: 3800, cutoffEnd: 1150 });
  t.addJunoChord({ startBeat: 6.0, durBeats: 3.4, notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'], gain: 0.26, cutoffStart: 4200, cutoffEnd: 900, release: 1.1 });

  t.addSynthBass({ startBeat: 2.0, durBeats: 1.6, note: 'Ab1', gain: 0.28 });
  t.addSynthBass({ startBeat: 4.0, durBeats: 1.6, note: 'Bb1', gain: 0.28 });
  t.addSynthBass({ startBeat: 6.0, durBeats: 3.0, note: 'Eb2', gain: 0.29, decay: 0.6, sustain: 0.45 });

  t.addKick(2.0, 0.46);
  t.addKick(4.0, 0.46);
  t.addKick(6.0, 0.48);
  t.addGatedSnare(3.0, 0.34, 0.18);
  t.addGatedSnare(5.0, 0.35, 0.19);
  t.addGatedSnare(7.0, 0.34, 0.2);

  [
    [2.0, 1.5, 'G5'], [4.0, 1.5, 'Ab5'], [5.5, 0.45, 'Bb5'], [6.0, 2.8, 'Eb6']
  ].forEach(([sb, db, n]) => {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.16, duty: 0.28 });
  });

  ['Eb5', 'G5', 'Bb5', 'D6', 'Eb6'].forEach((n, i) => {
    t.addFmBell({
      startBeat: 6.0 + i * 0.25,
      durBeats: 1.8,
      note: n,
      gain: 0.19,
      modIndex: 2.8,
      release: 1.2,
      pan: -0.4 + i * 0.2
    });
  });

  record('18-career-win-level-up-fanfare.wav', t.masterAndWriteWav(path.join(outDir, '18-career-win-level-up-fanfare.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.5,
    delayMix: 0.22,
    reverbMix: 0.32,
    fadeOutSec: 0.9
  }));
}

// ============================================================================
// TRACK 19: BREAKING NEWS / HOT TAKE ALERT STING (122 BPM, C Minor, 4.50s)
// Urgent double-snare impact + staccato Juno brass newsroom cadence + DX7 chime
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 122, durationSec: 4.5, seed: 1909 });

  t.addGatedSnare(0.0, 0.42, 0.22);
  t.addGatedSnare(0.5, 0.36, 0.16);
  t.addSimmonsTom(0.75, { pitch: 'high', gain: 0.35, pan: -0.35 });
  t.addSimmonsTom(1.125, { pitch: 'mid', gain: 0.37, pan: 0.0 });
  t.addSimmonsTom(1.5, { pitch: 'low', gain: 0.41, pan: 0.35 });

  const hits = [
    { sb: 2.0, db: 0.85, notes: ['C4', 'Eb4', 'G4', 'Bb4'], bass: 'C2' },
    { sb: 3.0, db: 0.85, notes: ['Db4', 'F4', 'Ab4'], bass: 'Db2' },
    { sb: 4.0, db: 0.85, notes: ['G3', 'B3', 'D4', 'F4'], bass: 'G1' },
    { sb: 5.0, db: 3.0, notes: ['C4', 'Eb4', 'G4', 'D5'], bass: 'C2' }
  ];
  for (const h of hits) {
    t.addKick(h.sb, 0.48);
    t.addJunoChord({ startBeat: h.sb, durBeats: h.db, notes: h.notes, gain: 0.26, cutoffStart: 4100, cutoffEnd: 950, release: 0.55 });
    t.addSynthBass({ startBeat: h.sb, durBeats: h.db, note: h.bass, gain: 0.3, cutoffStart: 2000, cutoffEnd: 220 });
  }
  t.addGatedSnare(6.0, 0.34, 0.2);

  // Crisp urgent 8th hats & newsroom FM bell
  for (let i = 0; i < 12; i++) t.addHat(2.0 + i * 0.5, { open: i === 10, gain: 0.1 });
  t.addFmBell({ startBeat: 5.0, durBeats: 1.0, note: 'G5', gain: 0.22, modIndex: 3.1, pan: -0.25 });
  t.addFmBell({ startBeat: 5.5, durBeats: 2.2, note: 'C6', gain: 0.24, modIndex: 3.3, pan: 0.25, release: 1.1 });

  record('19-breaking-news-alert-sting.wav', t.masterAndWriteWav(path.join(outDir, '19-breaking-news-alert-sting.wav'), {
    targetPeak: 0.87,
    delayBeats: 0.375,
    delayMix: 0.2,
    reverbMix: 0.28,
    fadeOutSec: 0.75
  }));
}

// ============================================================================
// TRACK 20: CLIFFHANGER SUSPENSE RISER (118 BPM, C Minor, 3 bars = ~6.10s)
// Rising broadcast whoosh + pulsing SH-101 octave bass + Cm->Fm->G7sus4 tension + tom slam
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, bars: 3, seed: 2002 });

  t.addSynthWhoosh({ startBeat: 0.0, durBeats: 8.5, gain: 0.28, upward: true });

  t.addJunoChord({ startBeat: 0.0, durBeats: 3.75, notes: ['C4', 'Eb4', 'G4'], gain: 0.21, cutoffStart: 1400, cutoffEnd: 2600, release: 0.4 });
  t.addJunoChord({ startBeat: 4.0, durBeats: 3.75, notes: ['F3', 'Ab3', 'C4', 'Eb4'], gain: 0.23, cutoffStart: 1800, cutoffEnd: 3400, release: 0.4 });
  t.addJunoChord({ startBeat: 8.0, durBeats: 2.2, notes: ['G3', 'C4', 'D4', 'F4'], gain: 0.27, cutoffStart: 4200, cutoffEnd: 1200, release: 0.8 });

  // Relentless octave-jumping tension bass across bars 0–1
  for (let step = 0; step < 16; step++) {
    const baseMidi = step < 8 ? 36 : 29;
    const oct = step % 2 === 1 ? 12 : 0;
    t.addSynthBass({
      startBeat: step * 0.5,
      durBeats: 0.38,
      note: baseMidi + oct,
      gain: 0.26 + step * 0.004,
      cutoffStart: 900 + step * 110,
      cutoffEnd: 200
    });
    if (step % 2 === 0) t.addKick(step * 0.5, 0.44);
  }

  // Escalating Simmons tom & gated-snare cliffhanger stop on beat 8.5
  t.addSimmonsTom(7.0, { pitch: 'high', gain: 0.36, pan: -0.35 });
  t.addSimmonsTom(7.5, { pitch: 'mid', gain: 0.38, pan: 0.0 });
  t.addSimmonsTom(8.0, { pitch: 'low', gain: 0.42, pan: 0.35 });
  t.addKick(8.5, 0.48);
  t.addGatedSnare(8.5, 0.42, 0.26);
  t.addSynthBass({ startBeat: 8.5, durBeats: 2.2, note: 'G1', gain: 0.3, cutoffStart: 2200, cutoffEnd: 180 });
  t.addFmBell({ startBeat: 8.5, durBeats: 2.2, note: 'G5', gain: 0.22, modRatio: 1.5, modIndex: 3.0, release: 1.1 });

  record('20-cliffhanger-suspense-riser.wav', t.masterAndWriteWav(path.join(outDir, '20-cliffhanger-suspense-riser.wav'), {
    targetPeak: 0.86,
    delayBeats: 0.5,
    delayMix: 0.22,
    reverbMix: 0.34,
    fadeOutSec: 0.8
  }));
}

// ============================================================================
// TRACK 21: INSPIRATION & SUNRISE ANTHEM BED (114 BPM, Eb Major, 8 bars = ~16.84s LOOP)
// Uplifting Juno-106 swells, Track-01 SH-101 octave bass & ascending DX7 shimmer
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 114, bars: 8, wrapLoop: true, seed: 2101 });

  const prog = [
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 },
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'G4'], midi: 34 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 2.25,
      notes: p.chord,
      gain: 0.16,
      attack: 0.08,
      cutoffStart: 1320,
      cutoffEnd: 580,
      reverb: 0.36
    });
    t.addJunoChord({
      startBeat: b0 + 2.5,
      durBeats: 1.35,
      notes: p.chord,
      gain: 0.13,
      attack: 0.06,
      cutoffStart: 1180,
      cutoffEnd: 520,
      reverb: 0.36
    });

    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: p.midi + oct,
        gain: 0.23,
        cutoffStart: 740,
        cutoffEnd: 170
      });
    }

    for (let a = 0; a < 4; a++) {
      t.addFmBell({
        startBeat: b0 + a * 0.5 + 0.25,
        durBeats: 0.45,
        note: p.chord[a],
        gain: 0.085,
        modRatio: 2.0,
        modIndex: 1.4,
        pan: a % 2 === 0 ? -0.35 : 0.35
      });
    }

    t.addKick(b0, 0.33);
    t.addKick(b0 + 1.5, 0.22);
    t.addKick(b0 + 2.0, 0.3);
    t.addGatedSnare(b0 + 1.0, 0.16, 0.13);
    t.addGatedSnare(b0 + 3.0, 0.17, 0.14);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.065 : 0.04 });
    }
  }

  const lift = [
    [16.0, 1.5, 'G5'], [18.0, 1.5, 'Bb5'], [20.0, 1.5, 'G5'], [22.0, 1.5, 'Eb5'],
    [24.0, 1.5, 'C5'], [26.0, 1.5, 'Eb5'], [28.0, 1.5, 'F5'], [30.0, 1.5, 'G5']
  ];
  for (const [sb, db, n] of lift) {
    t.addArcadeLead({
      startBeat: sb,
      durBeats: db,
      note: n,
      gain: 0.065,
      duty: 0.32,
      cutoff: 1220,
      pan: 0.12
    });
  }

  record('21-inspiration-sunrise-anthem-bed.wav', t.masterAndWriteWav(path.join(outDir, '21-inspiration-sunrise-anthem-bed.wav'), {
    targetPeak: 0.54,
    delayBeats: 0.75,
    delayMix: 0.18,
    reverbMix: 0.32
  }));
}

// ============================================================================
// TRACK 22: MOTIVATION & UNSTOPPABLE DRIVE BED (122 BPM, Cm -> Eb Maj, 8 bars = ~15.74s LOOP)
// Driving 8th-note SH-101 octave bass, punchy Juno brass stabs & LinnDrum montage groove
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 122, bars: 8, wrapLoop: true, seed: 2202 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'Ab4'], midi: 34 },
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 }
  ];
  const turnaroundChord = ['G3', 'B3', 'D4', 'F4'];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];
    const chord2 = bar === 7 ? turnaroundChord : p.chord;

    t.addJunoChord({
      startBeat: b0,
      durBeats: 1.75,
      notes: p.chord,
      gain: 0.16,
      attack: 0.03,
      cutoffStart: 1380,
      cutoffEnd: 560,
      reverb: 0.3
    });
    t.addJunoChord({
      startBeat: b0 + 2.5,
      durBeats: 1.25,
      notes: chord2,
      gain: 0.13,
      attack: 0.03,
      cutoffStart: 1240,
      cutoffEnd: 510,
      reverb: 0.3
    });

    const bassPattern = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const off = bassPattern[i];
      const baseMidi = bar === 7 && off >= 2.0 ? 31 : p.midi;
      const oct = i % 2 === 1 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + off,
        durBeats: 0.38,
        note: baseMidi + oct,
        gain: 0.24,
        cutoffStart: 800,
        cutoffEnd: 175
      });
    }

    const chimeOffsets = [0.25, 1.25, 2.25, 3.25];
    for (let i = 0; i < chimeOffsets.length; i++) {
      const off = chimeOffsets[i];
      const ch = bar === 7 && off >= 2.0 ? turnaroundChord : p.chord;
      t.addFmBell({
        startBeat: b0 + off,
        durBeats: 0.35,
        note: ch[i],
        gain: 0.085,
        modRatio: 2.0,
        modIndex: 1.5,
        pan: i % 2 === 0 ? -0.32 : 0.32
      });
    }

    t.addKick(b0, 0.35);
    t.addKick(b0 + 1.5, 0.25);
    t.addKick(b0 + 2.0, 0.33);
    t.addGatedSnare(b0 + 1.0, 0.19, 0.14);
    t.addGatedSnare(b0 + 3.0, 0.2, 0.15);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.07 : 0.04 });
    }

    if (bar === 7) {
      t.addSimmonsTom(b0 + 2.5, { pitch: 'high', gain: 0.22, pan: -0.35 });
      t.addSimmonsTom(b0 + 3.0, { pitch: 'mid', gain: 0.24, pan: 0.0 });
      t.addSimmonsTom(b0 + 3.5, { pitch: 'low', gain: 0.26, pan: 0.35 });
    }
  }

  record('22-motivation-unstoppable-drive-bed.wav', t.masterAndWriteWav(path.join(outDir, '22-motivation-unstoppable-drive-bed.wav'), {
    targetPeak: 0.55,
    delayBeats: 0.5,
    delayMix: 0.16,
    reverbMix: 0.26
  }));
}

// ============================================================================
// TRACK 23: CURIOSITY & DISCOVERY MYSTERY BED (112 BPM, C Dorian, 8 bars = ~17.14s LOOP)
// Airy Juno-106 pads, inquisitive syncopated DX7 FM plucks & bouncy SH-101 groove
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 112, bars: 8, wrapLoop: true, seed: 2303 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'D5'], midi: 36 },
    { chord: ['F3', 'A3', 'C4', 'Eb4', 'G4'], midi: 29 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['G3', 'C4', 'D4', 'F4'], midi: 31 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.6,
      notes: p.chord.slice(0, 4),
      gain: 0.13,
      attack: 0.12,
      cutoffStart: 1200,
      cutoffEnd: 500,
      reverb: 0.36
    });

    const pluckSteps = [0, 0.75, 1.5, 2.25, 3.0, 3.5];
    for (let i = 0; i < pluckSteps.length; i++) {
      t.addFmBell({
        startBeat: b0 + pluckSteps[i],
        durBeats: 0.34,
        note: p.chord[i % p.chord.length],
        gain: 0.095,
        modRatio: 3.0,
        modIndex: 1.8,
        modDecay: 0.14,
        pan: i % 2 === 0 ? -0.38 : 0.38
      });
    }

    const bassPattern = [0, 1.25, 2.0, 2.75, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addSynthBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.4,
        note: p.midi + oct,
        gain: 0.22,
        cutoffStart: 780,
        cutoffEnd: 170
      });
    }

    t.addKick(b0, 0.3);
    t.addKick(b0 + 2.0, 0.26);
    t.addGatedSnare(b0 + 1.0, 0.14, 0.11);
    t.addGatedSnare(b0 + 3.0, 0.15, 0.12);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { gain: h % 2 === 0 ? 0.055 : 0.03 });
    }
    if (bar % 2 === 0) {
      t.addCowbell(b0 + 1.75, { gain: 0.06, pan: -0.25 });
    }
  }

  record('23-curiosity-mystery-discovery-bed.wav', t.masterAndWriteWav(path.join(outDir, '23-curiosity-mystery-discovery-bed.wav'), {
    targetPeak: 0.53,
    delayBeats: 0.75,
    delayMix: 0.22,
    reverbMix: 0.3
  }));
}

// ============================================================================
// TRACK 24: WONDER & CURIOSITY SPARK CUE (118 BPM, Cm -> Eb Maj, 4.80s)
// Rising whoosh + Simmons pickup -> Cm9->EbMaj9 bloom -> sparkling DX7 wonder cascade
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 118, durationSec: 4.8, seed: 2404 });

  t.addSynthWhoosh({ startBeat: 0.0, durBeats: 2.2, gain: 0.24, upward: true });
  t.addSimmonsTom(1.25, { pitch: 'high', gain: 0.32, pan: -0.3 });
  t.addSimmonsTom(1.75, { pitch: 'mid', gain: 0.34, pan: 0.15 });

  t.addJunoChord({
    startBeat: 2.0,
    durBeats: 1.8,
    notes: ['C4', 'Eb4', 'G4', 'D5'],
    gain: 0.23,
    cutoffStart: 3400,
    cutoffEnd: 1050
  });
  t.addJunoChord({
    startBeat: 4.0,
    durBeats: 3.4,
    notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'],
    gain: 0.26,
    cutoffStart: 4000,
    cutoffEnd: 950,
    release: 1.0
  });

  t.addSynthBass({ startBeat: 2.0, durBeats: 1.7, note: 'C2', gain: 0.26 });
  t.addSynthBass({ startBeat: 4.0, durBeats: 3.2, note: 'Eb2', gain: 0.28, decay: 0.5, sustain: 0.4 });

  t.addKick(2.0, 0.44);
  t.addKick(4.0, 0.46);
  t.addGatedSnare(3.0, 0.32, 0.18);

  const bells = ['C5', 'D5', 'Eb5', 'G5', 'Bb5', 'D6', 'Eb6'];
  bells.forEach((note, i) => {
    t.addFmBell({
      startBeat: 2.0 + i * 0.42,
      durBeats: 1.4,
      note,
      gain: 0.18,
      modRatio: 2.0,
      modIndex: 2.6,
      release: 1.1,
      pan: -0.45 + i * 0.15
    });
  });

  [
    [4.0, 0.75, 'G5'],
    [4.75, 0.75, 'Bb5'],
    [5.5, 2.0, 'Eb6']
  ].forEach(([sb, db, n]) => {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.14, duty: 0.28 });
  });

  record('24-wonder-curiosity-spark-cue.wav', t.masterAndWriteWav(path.join(outDir, '24-wonder-curiosity-spark-cue.wav'), {
    targetPeak: 0.85,
    delayBeats: 0.5,
    delayMix: 0.24,
    reverbMix: 0.34,
    fadeOutSec: 0.9
  }));
}

// ============================================================================
// TRACK 25: HONEST REFLECTION & REAL TALK BED (104 BPM, Cm / Ab Maj, 8 bars = ~18.46s LOOP)
// Warm emotional Juno-106 pads, deep sustained SH-101 bass & gentle DX7 electric piano
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 104, bars: 8, wrapLoop: true, seed: 2505 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'D5'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['F3', 'Ab3', 'C4', 'G4'], midi: 29 },
    { chord: ['G3', 'C4', 'D4', 'F4'], midi: 31 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addJunoChord({
      startBeat: b0,
      durBeats: 3.85,
      notes: p.chord,
      gain: 0.165,
      attack: 0.22,
      cutoffStart: 1220,
      cutoffEnd: 520,
      detuneCents: 9,
      reverb: 0.42
    });

    t.addSynthBass({
      startBeat: b0,
      durBeats: 2.2,
      note: p.midi,
      gain: 0.22,
      cutoffStart: 540,
      cutoffEnd: 155,
      decay: 0.35,
      sustain: 0.45
    });
    t.addSynthBass({
      startBeat: b0 + 2.5,
      durBeats: 1.2,
      note: p.midi + (bar % 4 === 3 ? 12 : 0),
      gain: 0.19,
      cutoffStart: 520,
      cutoffEnd: 155
    });

    const epHits = [0.5, 2.0, 3.0];
    const epNotes = [p.chord[1], p.chord[2], p.chord[3]];
    for (let i = 0; i < epHits.length; i++) {
      t.addFmBell({
        startBeat: b0 + epHits[i],
        durBeats: 1.2,
        note: epNotes[i],
        gain: 0.085,
        modRatio: 2.0,
        modIndex: 1.2,
        pan: i === 0 ? -0.28 : i === 1 ? 0.25 : -0.1
      });
    }

    t.addKick(b0, 0.28);
    t.addKick(b0 + 2.5, 0.22);
    t.addGatedSnare(b0 + 2.0, 0.14, 0.15);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { gain: h % 2 === 0 ? 0.048 : 0.028 });
    }
  }

  record('25-honest-reflection-heart-bed.wav', t.masterAndWriteWav(path.join(outDir, '25-honest-reflection-heart-bed.wav'), {
    targetPeak: 0.52,
    delayBeats: 0.75,
    delayMix: 0.2,
    reverbMix: 0.36
  }));
}

// ============================================================================
// TRACK 26: BOLD CHALLENGE & MOTIVATION CTA CUE (122 BPM, Cm -> Eb Maj, 4.50s)
// Simmons tom pickup -> bold Cm7-AbMaj7-Bb6-EbMaj9 Juno brass climb & summit chimes
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 122, durationSec: 4.5, seed: 2606 });

  t.addSimmonsTom(0.0, { pitch: 'high', gain: 0.35, pan: -0.35 });
  t.addSimmonsTom(0.5, { pitch: 'mid', gain: 0.37, pan: 0.0 });
  t.addSimmonsTom(1.0, { pitch: 'low', gain: 0.41, pan: 0.35 });
  t.addGatedSnare(1.5, 0.38, 0.19);

  const hits = [
    { sb: 2.0, db: 0.9, notes: ['C4', 'Eb4', 'G4', 'Bb4'], bass: 'C2' },
    { sb: 3.0, db: 0.9, notes: ['Ab3', 'C4', 'Eb4', 'G4'], bass: 'Ab1' },
    { sb: 4.0, db: 0.9, notes: ['Bb3', 'D4', 'F4', 'G4'], bass: 'Bb1' },
    { sb: 5.0, db: 3.2, notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'], bass: 'Eb2' }
  ];
  for (const h of hits) {
    t.addKick(h.sb, 0.48);
    t.addJunoChord({
      startBeat: h.sb,
      durBeats: h.db,
      notes: h.notes,
      gain: 0.26,
      cutoffStart: 4000,
      cutoffEnd: 1000,
      release: 0.85
    });
    t.addSynthBass({
      startBeat: h.sb,
      durBeats: h.db,
      note: h.bass,
      gain: 0.29,
      cutoffStart: 1950,
      cutoffEnd: 210
    });
  }

  t.addGatedSnare(6.0, 0.35, 0.21);
  for (let b = 2.0; b <= 7.5; b += 0.5) {
    t.addHat(b, { open: b === 7.5, gain: b % 1 === 0 ? 0.1 : 0.075 });
  }

  [
    [2.0, 0.85, 'G5'],
    [3.0, 0.85, 'Bb5'],
    [4.0, 0.85, 'C6'],
    [5.0, 2.6, 'Eb6']
  ].forEach(([sb, db, n]) => {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.16, duty: 0.28 });
  });

  t.addFmBell({ startBeat: 5.0, durBeats: 1.6, note: 'Bb5', gain: 0.2, modIndex: 2.9, pan: -0.25 });
  t.addFmBell({ startBeat: 5.35, durBeats: 2.2, note: 'Eb6', gain: 0.22, modIndex: 3.1, pan: 0.25, release: 1.2 });

  record('26-motivation-bold-challenge-cue.wav', t.masterAndWriteWav(path.join(outDir, '26-motivation-bold-challenge-cue.wav'), {
    targetPeak: 0.87,
    delayBeats: 0.5,
    delayMix: 0.2,
    reverbMix: 0.3,
    fadeOutSec: 0.85
  }));
}

// ============================================================================
// TRACK 27: MODERN 1980s INSPIRATION ANTHEM (120 BPM, Eb Major, 10 bars = 20.00s)
// Sidechain-pumping supersaw swell -> soaring EbMaj7->Cm7->AbMaj7->Bb6 Synthwave drop
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 120, bars: 10, seed: 2701 });

  // Bars 0–1 (beats 0..7.9): Cinematic rising supersaw swell + sparkling plucks + pickup
  t.addModernSupersawPad({
    startBeat: 0.0,
    durBeats: 7.5,
    notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'],
    gain: 0.22,
    attack: 0.4,
    cutoffStart: 480,
    cutoffEnd: 4600,
    sweepMode: 'linear',
    sidechainDepth: 0
  });
  t.addSynthWhoosh({ startBeat: 2.0, durBeats: 5.5, gain: 0.26, upward: true });

  const riseArp = ['Eb4', 'G4', 'Bb4', 'D5', 'Eb5', 'G5', 'Bb5', 'D6'];
  riseArp.forEach((n, i) => {
    t.addModernPluck({
      startBeat: i,
      durBeats: 0.65,
      note: n,
      gain: 0.14 + i * 0.008,
      cutoffStart: 2400 + i * 320,
      pan: i % 2 === 0 ? -0.38 : 0.38,
      sidechainDepth: 0
    });
  });

  t.addSimmonsTom(6.0, { pitch: 'high', gain: 0.32, pan: -0.35 });
  t.addSimmonsTom(6.5, { pitch: 'mid', gain: 0.35, pan: 0.0 });
  t.addSimmonsTom(7.0, { pitch: 'low', gain: 0.39, pan: 0.35 });
  t.addModernClapSnare(7.5, 0.36, 0.17);

  // Bars 2–8 (beats 8..35.9): Full Modern 80s Inspiration Drop
  const prog = [
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 },
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'G4'], midi: 34 }
  ];

  for (let bar = 2; bar <= 8; bar++) {
    const b0 = bar * 4;
    const p = prog[(bar - 2) % 4];

    t.addModernSupersawPad({
      startBeat: b0,
      durBeats: 3.9,
      notes: p.chord,
      gain: 0.23,
      cutoffStart: 3800,
      cutoffEnd: 1650,
      sidechainBeats: 1.0,
      sidechainDepth: 0.55
    });

    const bassPattern = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 3 || i === 7 ? 12 : 0;
      t.addModernSubBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: p.midi + oct,
        gain: 0.28,
        cutoffStart: 1350,
        cutoffEnd: 190,
        sidechainBeats: 1.0,
        sidechainDepth: 0.42
      });
    }

    for (let k = 0; k < 4; k++) {
      t.addModernKick(b0 + k, 0.5);
    }
    t.addModernClapSnare(b0 + 1.0, 0.35, 0.16);
    t.addModernClapSnare(b0 + 3.0, 0.36, 0.17);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 7, gain: h % 2 === 0 ? 0.1 : 0.065 });
    }

    const pluckPattern = [0.25, 1.0, 1.75, 2.5, 3.25];
    for (let i = 0; i < pluckPattern.length; i++) {
      t.addModernPluck({
        startBeat: b0 + pluckPattern[i],
        durBeats: 0.45,
        note: p.chord[i % p.chord.length],
        gain: 0.14,
        pan: i % 2 === 0 ? -0.35 : 0.35,
        sidechainBeats: 1.0,
        sidechainDepth: 0.3
      });
    }
  }

  // Soaring Eb Major inspiring anthem melody across Bars 4–8 (beats 16..35.75)
  const melody = [
    [16.0, 1.5, 'G5'], [17.5, 0.5, 'Bb5'], [18.0, 1.75, 'Eb6'],
    [20.0, 1.5, 'D6'], [21.5, 0.5, 'C6'], [22.0, 1.75, 'Bb5'],
    [24.0, 1.25, 'G5'], [25.25, 0.75, 'Ab5'], [26.0, 1.75, 'Bb5'],
    [28.0, 1.5, 'C6'], [29.5, 0.5, 'D6'], [30.0, 1.75, 'Eb6'],
    [32.0, 1.5, 'G5'], [33.5, 0.5, 'Bb5'], [34.0, 1.75, 'Eb6']
  ];
  for (const [sb, db, n] of melody) {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.13, duty: 0.34, cutoff: 3800, pan: 0.1 });
    t.addFmBell({ startBeat: sb, durBeats: db * 0.85, note: n, gain: 0.11, modRatio: 2.0, modIndex: 2.0, pan: -0.15 });
  }

  // Bar 9 (beats 36..39.9): Warm modern voiceover resolve
  t.addModernKick(36.0, 0.48);
  t.addModernSupersawPad({
    startBeat: 36.0,
    durBeats: 3.5,
    notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'],
    gain: 0.24,
    cutoffStart: 3600,
    cutoffEnd: 850,
    release: 1.0,
    sidechainDepth: 0
  });
  t.addModernSubBass({
    startBeat: 36.0,
    durBeats: 3.2,
    note: 'Eb2',
    gain: 0.26,
    decay: 0.55,
    sustain: 0.45,
    sidechainDepth: 0
  });
  t.addFmBell({ startBeat: 36.0, durBeats: 2.2, note: 'Eb6', gain: 0.2, modIndex: 2.4, release: 1.3 });

  record('27-modern80s-inspiration-anthem.wav', t.masterAndWriteWav(path.join(outDir, '27-modern80s-inspiration-anthem.wav'), {
    targetPeak: 0.87,
    delayBeats: 0.75,
    delayMix: 0.2,
    reverbMix: 0.32,
    fadeOutSec: 1.1
  }));
}

// ============================================================================
// TRACK 28: MODERN 1980s INSPIRATION VOICEOVER BED (116 BPM, Eb Maj, 8 bars = ~16.55s LOOP)
// Warm low-passed breathing supersaw pads, silky sub-bass & sparkling L/R modern plucks
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 116, bars: 8, wrapLoop: true, seed: 2802 });

  const prog = [
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 },
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'G4'], midi: 34 }
  ];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];

    t.addModernSupersawPad({
      startBeat: b0,
      durBeats: 3.85,
      notes: p.chord,
      gain: 0.16,
      attack: 0.08,
      cutoffStart: 1380,
      cutoffEnd: 680,
      sidechainBeats: 1.0,
      sidechainDepth: 0.5
    });

    const bassPattern = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i === 1 || i === 4 ? 12 : 0;
      t.addModernSubBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.42,
        note: p.midi + oct,
        gain: 0.23,
        cutoffStart: 700,
        cutoffEnd: 165,
        sidechainBeats: 1.0,
        sidechainDepth: 0.35
      });
    }

    const pluckBeats = [0.5, 1.5, 2.5, 3.5];
    for (let i = 0; i < pluckBeats.length; i++) {
      t.addModernPluck({
        startBeat: b0 + pluckBeats[i],
        durBeats: 0.45,
        note: p.chord[i],
        gain: 0.09,
        cutoffStart: 1900,
        cutoffEnd: 340,
        pan: i % 2 === 0 ? -0.35 : 0.35,
        sidechainBeats: 1.0,
        sidechainDepth: 0.25
      });
    }

    for (let k = 0; k < 4; k++) {
      t.addModernKick(b0 + k, 0.32);
    }
    t.addModernClapSnare(b0 + 1.0, 0.16, 0.13);
    t.addModernClapSnare(b0 + 3.0, 0.16, 0.13);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.055 : 0.032 });
    }
  }

  record('28-modern80s-inspiration-bed-loop.wav', t.masterAndWriteWav(path.join(outDir, '28-modern80s-inspiration-bed-loop.wav'), {
    targetPeak: 0.54,
    delayBeats: 0.75,
    delayMix: 0.18,
    reverbMix: 0.32
  }));
}

// ============================================================================
// TRACK 29: MODERN 1980s MOTIVATION & DRIVE ANTHEM (124 BPM, Cm -> Eb Maj, 10 bars = ~19.35s)
// Rising filter buildup -> relentless 8th-note sub-bass & hard-pumping synthwave drive
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 124, bars: 10, seed: 2903 });

  // Bars 0–1 (beats 0..7.9): Modern Synthwave rising filter intro
  t.addSynthWhoosh({ startBeat: 1.5, durBeats: 6.0, gain: 0.27, upward: true });
  t.addModernSupersawPad({
    startBeat: 0.0,
    durBeats: 7.5,
    notes: ['C4', 'Eb4', 'G4', 'Bb4'],
    gain: 0.21,
    attack: 0.25,
    cutoffStart: 500,
    cutoffEnd: 4200,
    sweepMode: 'linear',
    sidechainBeats: 1.0,
    sidechainDepth: 0.25
  });
  for (let step = 0; step < 12; step++) {
    t.addModernSubBass({
      startBeat: step * 0.5,
      durBeats: 0.38,
      note: 'C2',
      gain: 0.24 + step * 0.004,
      cutoffStart: 600 + step * 160,
      cutoffEnd: 190,
      sidechainDepth: 0
    });
  }
  t.addSimmonsTom(6.0, { pitch: 'high', gain: 0.34, pan: -0.35 });
  t.addSimmonsTom(6.5, { pitch: 'mid', gain: 0.36, pan: 0.0 });
  t.addSimmonsTom(7.0, { pitch: 'low', gain: 0.4, pan: 0.35 });
  t.addModernClapSnare(7.5, 0.38, 0.17);

  // Bars 2–8 (beats 8..35.9): High-Octane Modern 80s Motivation Drive
  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'Ab4'], midi: 34 },
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 }
  ];

  for (let bar = 2; bar <= 8; bar++) {
    const b0 = bar * 4;
    const p = prog[(bar - 2) % 4];
    const barChord2 = bar === 8 ? ['Bb3', 'D4', 'F4', 'G4'] : p.chord;

    t.addModernSupersawPad({
      startBeat: b0,
      durBeats: 1.85,
      notes: p.chord,
      gain: 0.23,
      cutoffStart: 4200,
      cutoffEnd: 1500,
      sidechainBeats: 1.0,
      sidechainDepth: 0.58
    });
    t.addModernSupersawPad({
      startBeat: b0 + 2.0,
      durBeats: 1.85,
      notes: barChord2,
      gain: 0.22,
      cutoffStart: 4200,
      cutoffEnd: 1500,
      sidechainBeats: 1.0,
      sidechainDepth: 0.58
    });

    const bassPattern = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const oct = i % 2 === 1 ? 12 : 0;
      t.addModernSubBass({
        startBeat: b0 + bassPattern[i],
        durBeats: 0.38,
        note: p.midi + oct,
        gain: 0.29,
        cutoffStart: 1650,
        cutoffEnd: 200,
        sidechainBeats: 1.0,
        sidechainDepth: 0.42
      });
    }

    for (let k = 0; k < 4; k++) {
      t.addModernKick(b0 + k, 0.52);
    }
    t.addModernClapSnare(b0 + 1.0, 0.37, 0.16);
    t.addModernClapSnare(b0 + 3.0, 0.37, 0.16);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.105 : 0.07 });
    }

    const arpSteps = [0, 0.5, 1.5, 2.0, 2.5, 3.5];
    for (let i = 0; i < arpSteps.length; i++) {
      const ch = bar === 8 && arpSteps[i] >= 2.0 ? barChord2 : p.chord;
      t.addModernPluck({
        startBeat: b0 + arpSteps[i],
        durBeats: 0.4,
        note: ch[i % ch.length],
        gain: 0.13,
        pan: i % 2 === 0 ? -0.35 : 0.35,
        sidechainBeats: 1.0,
        sidechainDepth: 0.28
      });
    }
  }

  // Heroic Motivational Hook across Bars 4–8 (beats 16..35.75)
  const hook = [
    [16.0, 1.0, 'G5'], [17.0, 0.5, 'G5'], [17.5, 0.5, 'Bb5'], [18.0, 1.5, 'C6'],
    [20.0, 1.25, 'Eb6'], [21.5, 0.5, 'D6'], [22.0, 1.5, 'C6'],
    [24.0, 1.0, 'Bb5'], [25.0, 0.5, 'C6'], [25.5, 0.5, 'D6'], [26.0, 1.75, 'Eb6'],
    [28.0, 1.25, 'F6'], [29.5, 0.5, 'Eb6'], [30.0, 1.75, 'D6'],
    [32.0, 1.0, 'C6'], [33.0, 0.5, 'D6'], [33.5, 0.5, 'Eb6'], [34.0, 1.75, 'G6']
  ];
  for (const [sb, db, n] of hook) {
    t.addArcadeLead({ startBeat: sb, durBeats: db, note: n, gain: 0.14, duty: 0.3, cutoff: 4000, pan: 0.1 });
    t.addModernPluck({ startBeat: sb, durBeats: db * 0.8, note: n, gain: 0.12, pan: -0.15, sidechainDepth: 0 });
  }

  // Bar 9 (beats 36..39.9): Triumphant power resolve
  t.addModernKick(36.0, 0.5);
  t.addModernClapSnare(36.0, 0.3, 0.18);
  t.addModernSupersawPad({
    startBeat: 36.0,
    durBeats: 3.4,
    notes: ['Eb3', 'Bb3', 'G4', 'Bb4', 'D5', 'F5'],
    gain: 0.26,
    cutoffStart: 4200,
    cutoffEnd: 950,
    release: 1.0,
    sidechainDepth: 0
  });
  t.addModernSubBass({
    startBeat: 36.0,
    durBeats: 3.2,
    note: 'Eb2',
    gain: 0.28,
    decay: 0.55,
    sustain: 0.45,
    sidechainDepth: 0
  });
  t.addFmBell({ startBeat: 36.0, durBeats: 2.2, note: 'Eb6', gain: 0.22, modIndex: 2.6, release: 1.2 });

  record('29-modern80s-motivation-anthem.wav', t.masterAndWriteWav(path.join(outDir, '29-modern80s-motivation-anthem.wav'), {
    targetPeak: 0.88,
    delayBeats: 0.5,
    delayMix: 0.18,
    reverbMix: 0.3,
    fadeOutSec: 1.0
  }));
}

// ============================================================================
// TRACK 30: MODERN 1980s MOTIVATION & MOMENTUM BED (124 BPM, Cm -> Eb Maj, 8 bars = ~15.48s LOOP)
// Low-passed sidechain supersaw pads, tight 8th-note sub-bass & Simmons loop turnaround
// ============================================================================
{
  const t = new MemphisTrack({ bpm: 124, bars: 8, wrapLoop: true, seed: 3004 });

  const prog = [
    { chord: ['C4', 'Eb4', 'G4', 'Bb4'], midi: 36 },
    { chord: ['Ab3', 'C4', 'Eb4', 'G4'], midi: 32 },
    { chord: ['Bb3', 'D4', 'F4', 'Ab4'], midi: 34 },
    { chord: ['Eb4', 'G4', 'Bb4', 'D5'], midi: 39 }
  ];
  const turnaroundChord = ['G3', 'B3', 'D4', 'F4'];

  for (let bar = 0; bar < 8; bar++) {
    const b0 = bar * 4;
    const p = prog[bar % 4];
    const chord2 = bar === 7 ? turnaroundChord : p.chord;

    t.addModernSupersawPad({
      startBeat: b0,
      durBeats: 1.9,
      notes: p.chord,
      gain: 0.155,
      cutoffStart: 1360,
      cutoffEnd: 620,
      sidechainBeats: 1.0,
      sidechainDepth: 0.54
    });
    t.addModernSupersawPad({
      startBeat: b0 + 2.0,
      durBeats: 1.85,
      notes: chord2,
      gain: 0.145,
      cutoffStart: 1300,
      cutoffEnd: 600,
      sidechainBeats: 1.0,
      sidechainDepth: 0.54
    });

    const bassPattern = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5];
    for (let i = 0; i < bassPattern.length; i++) {
      const off = bassPattern[i];
      const baseMidi = bar === 7 && off >= 2.0 ? 31 : p.midi;
      const oct = i % 2 === 1 ? 12 : 0;
      t.addModernSubBass({
        startBeat: b0 + off,
        durBeats: 0.38,
        note: baseMidi + oct,
        gain: 0.24,
        cutoffStart: 780,
        cutoffEnd: 170,
        sidechainBeats: 1.0,
        sidechainDepth: 0.38
      });
    }

    const pluckSteps = [0.25, 1.25, 2.25, 3.25];
    for (let i = 0; i < pluckSteps.length; i++) {
      const off = pluckSteps[i];
      const ch = bar === 7 && off >= 2.0 ? turnaroundChord : p.chord;
      t.addModernPluck({
        startBeat: b0 + off,
        durBeats: 0.38,
        note: ch[i],
        gain: 0.085,
        cutoffStart: 1950,
        cutoffEnd: 350,
        pan: i % 2 === 0 ? -0.35 : 0.35,
        sidechainBeats: 1.0,
        sidechainDepth: 0.25
      });
    }

    for (let k = 0; k < 4; k++) {
      t.addModernKick(b0 + k, 0.34);
    }
    t.addModernClapSnare(b0 + 1.0, 0.18, 0.13);
    t.addModernClapSnare(b0 + 3.0, 0.18, 0.13);
    for (let h = 0; h < 8; h++) {
      t.addHat(b0 + h * 0.5, { open: h === 6, gain: h % 2 === 0 ? 0.06 : 0.035 });
    }

    if (bar === 7) {
      t.addSimmonsTom(b0 + 2.5, { pitch: 'high', gain: 0.22, pan: -0.35 });
      t.addSimmonsTom(b0 + 3.0, { pitch: 'mid', gain: 0.24, pan: 0.0 });
      t.addSimmonsTom(b0 + 3.5, { pitch: 'low', gain: 0.26, pan: 0.35 });
    }
  }

  record('30-modern80s-motivation-bed-loop.wav', t.masterAndWriteWav(path.join(outDir, '30-modern80s-motivation-bed-loop.wav'), {
    targetPeak: 0.55,
    delayBeats: 0.5,
    delayMix: 0.16,
    reverbMix: 0.26
  }));
}

// Write Production Mixing Guide
const guideMd = `# FM.86 // Systems & Signals Podcast Audio Production Guide

All **30** audio files in this folder are original **44.1 kHz, 16-bit Stereo PCM .wav** masters synthesized in the 1980s Memphis & Neo-Brutalist sonic style matching your portfolio. Tracks \`11\`–\`26\` expand on \`01-main-intro-theme.wav\`, while Tracks \`27\`–\`30\` deliver a **Modern 1980s Memphis / Nu-Synthwave** Inspiration & Motivation pack with sidechain-pumping stereo supersaws, rolling sub-bass, and wide clap/snare grooves.

## Track Directory & Editing Guide

| Track File | Use Case / Situation | BPM & Key | Editing & Mixing Tip |
| :--- | :--- | :--- | :--- |
| \`01-main-intro-theme.wav\` | Show Cold Open & Intro Hook | 118 BPM • Cm | Let bars 1–8 play full volume (\`0 dB\`), then start speaking on Bar 9 sustain chord while ducking track by \`-12 dB\`. |
| \`02-outro-credits-groove.wav\` | Episode Closing & CTA | 118 BPM • Cm | Fade in quietly under your final thank-you lines (\`-14 dB\`), then push up to \`-2 dB\` for the last 6 seconds. |
| \`03-segment-transition-bumper.wav\` | Chapter / Topic Switch | 122 BPM • F Maj | Drop between main sections (e.g. between TU Chemnitz Academics -> Student Survival Checklist). |
| \`04-quick-stinger-pop.wav\` | Rapid Cut / Graphic Popup | 126 BPM • C Maj | Crisp 2.8s accent when popping up LinkedIn visuals, code snippets, or quick topic switches. |
| \`05-storytelling-bed-loop.wav\` | Career Stories & Reflections | 96 BPM • Ab Maj | **Seamless Loop**: Duplicate end-to-end in Audacity/Premiere/DaVinci and set gain to \`-14 dB\` to \`-18 dB\` under voice. |
| \`06-deep-tech-focus-bed.wav\` | Architecture & AI Explanations | 108 BPM • Dm | **Seamless Loop**: Ideal under Hybrid RAG, Knowledge Graph, or Observability walkthroughs (\`-14 dB\` to \`-18 dB\`). |
| \`07-eureka-aha-moment.wav\` | Key Lesson / "Pro-Tip" Reveal | 120 BPM • G Maj | Place directly under key takeaways or Episode Lesson Highlights (\`-4 dB\`). |
| \`08-plot-twist-mistake-cue.wav\` | Mistakes / Production Incidents | 114 BPM • Cm | Play when introducing Episode 05 job hunting mistakes or breaking-in-production stories. |
| \`09-funny-awkward-memphis.wav\` | Culture Shock / Humor | 124 BPM • Bb Maj | Play on lighthearted stories (silent German Sundays, bureaucracy surprises, bloopers). |
| \`10-coffee-chat-interview-bed.wav\` | Guest Intros & Q&A Chats | 102 BPM • Eb Maj | **Seamless Loop**: Warm Nordic Hygge / 1986 City-Pop groove for guest introductions and casual chats. |
| \`11-cold-open-hook-teaser.wav\` | Short-Form / Reel & Tight Cold Open | 118 BPM • Cm | Rapid 12s version of Track 01—ideal for LinkedIn teaser videos, Shorts, and fast episode hooks. |
| \`12-episode-hype-outro-anthem.wav\` | Full-Energy Outro & Subscribe CTA | 118 BPM • Cm / Eb | Upbeat Track-01 reprise resolving into triumphant EbMaj9 chimes when closing major episodes. |
| \`13-synth-brass-chapter-slam.wav\` | Main Section Reset / Part 2 Bumper | 118 BPM • Cm | Use Track 01's exact Juno brass + Simmons tom cadence to slam smoothly into major chapters. |
| \`14-fast-rewind-whoosh-cut.wav\` | Scene Cut / Flashback Transition | 118 BPM • Cm | Tight 3s whoosh-and-brass punctuation for flashbacks, time jumps, and "wait—back up" moments. |
| \`15-driving-tech-narrative-bed.wav\` | Upbeat Engineering Momentum Bed | 118 BPM • Cm | **Seamless Loop**: Low-passed Track 01 groove tuned under voice (\`-14 dB\` to \`-18 dB\`) for energetic storytelling. |
| \`16-brixo-robotics-lab-bed.wav\` | BRIXO Robotics & Hardware Log Bed | 116 BPM • Fm | **Seamless Loop**: Synthwave bass + mechanical DX7 arpeggio pocket for BRIXO hardware & demo segments (\`-14 dB\` to \`-18 dB\`). |
| \`17-ai-agent-mission-bed.wav\` | Agentic AI & Knowledge Graph Bed | 120 BPM • Cm | **Seamless Loop**: Focused cyber-mission Synthwave pulse under multi-agent, AST, or architecture walkthroughs (\`-14 dB\` to \`-18 dB\`). |
| \`18-career-win-level-up-fanfare.wav\` | Job Offer / Shipped Milestone Cue | 120 BPM • Eb Maj | Play after sharing major career wins, accepted roles, thesis defense, or production fixes (\`-3 dB\`). |
| \`19-breaking-news-alert-sting.wav\` | AI News / Spicy Take Alert | 122 BPM • Cm | Crisp broadcast headline brass sting to frame industry news, hot takes, or critical bugs. |
| \`20-cliffhanger-suspense-riser.wav\` | Cliffhanger / Next Episode Tease | 118 BPM • Cm | Rising SH-101 octave tension into a gated-snare stop for *"stay tuned until next week"* endings. |
| \`21-inspiration-sunrise-anthem-bed.wav\` | Inspiration / Vision & Dreaming Big | 114 BPM • Eb Maj | **Seamless Loop**: Warm uplifting EbMaj7 Juno swells and shimmer bells under big-picture vision & encouragement (\`-14 dB\` to \`-18 dB\`). |
| \`22-motivation-unstoppable-drive-bed.wav\` | Motivation / Discipline & Momentum | 122 BPM • Cm / Eb | **Seamless Loop**: Relentless 8th-note SH-101 drive + Simmons turnaround for grit, hustle, and execution stories (\`-14 dB\` to \`-18 dB\`). |
| \`23-curiosity-mystery-discovery-bed.wav\` | Curiosity / "How Does That Work?" | 112 BPM • C Dorian | **Seamless Loop**: Inquisitive syncopated DX7 plucks + bouncy bass for deep-dive detective questions & rabbit holes (\`-14 dB\` to \`-18 dB\`). |
| \`24-wonder-curiosity-spark-cue.wav\` | Curiosity Spark / Mind-Blown Reveal | 118 BPM • Cm / Eb | Ascending DX7 bell cascade blooming from Cm9 into EbMaj9 to accent surprising discoveries & epiphanies (\`-3 dB\`). |
| \`25-honest-reflection-heart-bed.wav\` | Deep Reflection / Honest Real Talk | 104 BPM • Cm | **Seamless Loop**: Slow cinematic Juno pads & gentle DX7 keys for candid failures, burnout, and personal growth lessons (\`-14 dB\` to \`-18 dB\`). |
| \`26-motivation-bold-challenge-cue.wav\` | Bold Challenge / Listener Pep-Talk | 122 BPM • Cm / Eb | Punchy Simmons pickup into climbing Juno brass & summit chimes to close with an inspiring call to action (\`-3 dB\`). |
| \`27-modern80s-inspiration-anthem.wav\` | Modern 80s Inspiration / Vision Reel | 120 BPM • Eb Maj | Rising stereo supersaw swell into sidechain-pumping EbMaj7 Synthwave drop & soaring lead (\`0 dB\` anthem, duck \`-12 dB\` under bar 9 speech). |
| \`28-modern80s-inspiration-bed-loop.wav\` | Modern 80s Inspiration Voiceover | 116 BPM • Eb Maj | **Seamless Loop**: Warm breathing low-passed supersaws & sidechained sub-bass tuned cleanly under speech (\`-14 dB\` to \`-18 dB\`). |
| \`29-modern80s-motivation-anthem.wav\` | Modern 80s Motivation / Drive Intro | 124 BPM • Cm / Eb | Rising sub-bass & filter buildup into hard-pumping Nu-Synthwave motivation anthem (\`0 dB\` anthem, resolve Bar 9). |
| \`30-modern80s-motivation-bed-loop.wav\` | Modern 80s Motivation & Momentum | 124 BPM • Cm / Eb | **Seamless Loop**: Relentless 8th-note sub-bass & pumping synth pads + Simmons loop turnaround (\`-14 dB\` to \`-18 dB\`). |

## Quick Audacity / DaVinci / CapCut Mixing Recipe
1. **Voice Track Target**: Normalize spoken dialogue to **-16 LUFS** (peaks around \`-3 dB\`).
2. **Music Intro / Stingers**: Leave at **-3 dB to 0 dB**, with a \`0.8s\` crossfade into speech.
3. **Background Beds (\`05\`, \`06\`, \`10\`, \`15\`, \`16\`, \`17\`, \`21\`, \`22\`, \`23\`, \`25\`, \`28\`, \`30\`)**: Loop freely for any duration and pull down **-14 dB to -18 dB** relative to your vocal track so speech stays crystal clear on phone speakers.
`;

fs.writeFileSync(path.join(outDir, 'PRODUCTION_GUIDE.md'), guideMd);
console.log('Generated PRODUCTION_GUIDE.md and all 30 Memphis podcast audio files!');


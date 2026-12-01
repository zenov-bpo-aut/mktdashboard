// Procedurally synthesises the soundtrack (original, royalty-free) + SFX, synced to src/timeline.json.
// Output: public/audio/zenov_market_update_mix.wav (48 kHz, stereo, loudness-normalised to -14 LUFS)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tl = JSON.parse(fs.readFileSync(path.join(root, 'src/timeline.json'), 'utf8'));
const SR = 48000;
const DUR = tl.durationInFrames / tl.fps;
const N = Math.ceil(SR * DUR);
const sec = (frame) => frame / tl.fps;
const Ld = new Float32Array(N), Rd = new Float32Array(N); // dry bus
const Ls = new Float32Array(N), Rs = new Float32Array(N); // reverb send
let seed = 12345;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const add = (i, l, r, send = 0) => {
  if (i < 0 || i >= N) return;
  Ld[i] += l;
  Rd[i] += r;
  if (send) {
    Ls[i] += l * send;
    Rs[i] += r * send;
  }
};
const panLR = (p) => [Math.cos(((p + 1) * Math.PI) / 4), Math.sin(((p + 1) * Math.PI) / 4)];

// ---------------------------------------------------------------- arrangement
const BPM = 120;
const BEAT = 60 / BPM;
const DROP = sec(tl.scenes.bigNumber[0]); // drums in at scene 2
const OUTRO = sec(tl.cues.closeReveal); // drums out on brand reveal
const CHORDS = [
  {root: 38, notes: [50, 53, 57, 64]}, // Dm9
  {root: 34, notes: [46, 50, 53, 57]}, // Bbmaj7
  {root: 41, notes: [53, 57, 60, 64]}, // Fmaj7
  {root: 36, notes: [48, 52, 55, 62]}, // Cadd9
];
const BAR = BEAT * 4;
const chordAt = (t) => CHORDS[Math.floor(t / BAR) % CHORDS.length];

// sidechain from kicks
const kicks = [];
for (let t = DROP; t < OUTRO - 0.01; t += BEAT) kicks.push(t);
const duck = new Float32Array(N).fill(1);
for (const k of kicks) {
  const i0 = Math.floor(k * SR);
  for (let j = 0; j < SR * 0.35; j++) {
    const i = i0 + j;
    if (i >= N) break;
    duck[i] = Math.min(duck[i], 1 - 0.55 * Math.exp(-j / SR / 0.09));
  }
}

// ---------------------------------------------------------------- instruments
const kick = (t, amp = 0.9) => {
  const i0 = Math.floor(t * SR);
  let ph = 0;
  for (let j = 0; j < SR * 0.45; j++) {
    const tt = j / SR;
    const f = 45 + 95 * Math.exp(-tt * 28);
    ph += (2 * Math.PI * f) / SR;
    const v = Math.sin(ph) * Math.exp(-tt * 7.5) * amp + (j < 90 ? rnd() * 0.25 * (1 - j / 90) : 0);
    add(i0 + j, v, v);
  }
};
const clap = (t, amp = 0.32) => {
  const i0 = Math.floor(t * SR);
  let lp = 0, hp = 0;
  for (let j = 0; j < SR * 0.22; j++) {
    const tt = j / SR;
    const env = (tt < 0.01 ? 1 : tt < 0.02 ? 0.6 : tt < 0.03 ? 0.8 : 1) * Math.exp(-tt * 22);
    const n = rnd();
    lp += 0.35 * (n - lp);
    hp = n - lp;
    const v = hp * env * amp;
    add(i0 + j, v * 0.9, v, 0.35);
  }
};
const hat = (t, amp = 0.09, open = false) => {
  const i0 = Math.floor(t * SR);
  let prev = 0;
  const p = rnd() * 0.4;
  const [gl, gr] = panLR(p);
  for (let j = 0; j < SR * (open ? 0.18 : 0.05); j++) {
    const n = rnd();
    const v = (n - prev) * Math.exp(-(j / SR) * (open ? 18 : 70)) * amp;
    prev = n;
    add(i0 + j, v * gl, v * gr);
  }
};
const pad = (t0, t1, notes, amp = 0.05, cutoff = 1400) => {
  const a = 0.35, rel = 0.6;
  const i0 = Math.floor(t0 * SR), i1 = Math.floor((t1 + rel) * SR);
  notes.forEach((m, ni) => {
    [-7, 0, 7].forEach((cents, vi) => {
      const f = mtof(m) * 2 ** (cents / 1200);
      let ph = Math.random(), lp = 0;
      const [gl, gr] = panLR(((vi - 1) * 0.6 + (ni - 1.5) * 0.15));
      const k = 1 - Math.exp((-2 * Math.PI * cutoff) / SR);
      for (let i = i0; i < Math.min(i1, N); i++) {
        const tt = i / SR - t0;
        const env = Math.min(1, tt / a) * (i / SR > t1 ? Math.exp(-(i / SR - t1) / (rel / 3)) : 1);
        ph += f / SR;
        ph -= Math.floor(ph);
        lp += k * (2 * ph - 1 - lp);
        const v = lp * env * amp * (0.75 + 0.25 * duck[i]);
        add(i, v * gl, v * gr, 0.5);
      }
    });
  });
};
const bassNote = (t, m, dur, amp = 0.22) => {
  const f = mtof(m);
  const i0 = Math.floor(t * SR);
  let ph = 0, lp = 0;
  const k = 1 - Math.exp((-2 * Math.PI * 520) / SR);
  for (let j = 0; j < SR * dur; j++) {
    const tt = j / SR;
    ph += f / SR;
    ph -= Math.floor(ph);
    lp += k * (2 * ph - 1 - lp);
    const env = Math.min(1, tt / 0.005) * Math.exp(-tt * 5);
    const i = i0 + j;
    if (i >= N) break;
    const v = (lp * 0.7 + Math.sin(2 * Math.PI * ph) * 0.6) * env * amp * duck[i];
    add(i, v, v);
  }
};
const pluck = (t, m, amp = 0.05, pan = 0) => {
  const f = mtof(m);
  const i0 = Math.floor(t * SR);
  const [gl, gr] = panLR(pan);
  for (let j = 0; j < SR * 0.5; j++) {
    const tt = j / SR;
    const env = Math.exp(-tt * 14);
    const v = (Math.sin(2 * Math.PI * f * tt) + 0.35 * Math.sin(4 * Math.PI * f * tt) * Math.exp(-tt * 20)) * env * amp;
    add(i0 + j, v * gl, v * gr, 0.6);
  }
};

// ---------------------------------------------------------------- SFX
const svfNoise = (t0, dur, freqFn, envFn, amp, panFn = () => 0, q = 0.6, send = 0.3) => {
  const i0 = Math.floor(t0 * SR);
  let low = 0, band = 0;
  for (let j = 0; j < SR * dur; j++) {
    const u = j / (SR * dur);
    const f = Math.min(0.9, 2 * Math.sin((Math.PI * freqFn(u)) / SR));
    const n = rnd();
    low += f * band;
    const high = n - low - q * band;
    band += f * high;
    const v = band * envFn(u) * amp;
    const [gl, gr] = panLR(panFn(u));
    add(i0 + j, v * gl, v * gr, send);
  }
};
const whoosh = (t, amp = 0.55) =>
  svfNoise(t - 0.42, 0.85, (u) => 300 + 4200 * Math.sin(Math.PI * Math.min(1, u * 1.1)) ** 2, (u) => Math.sin(Math.PI * u) ** 2, amp, (u) => -0.8 + 1.6 * u, 0.5, 0.3);
const riser = (t, len, amp = 0.25) => svfNoise(t - len, len, (u) => 200 + 5000 * u * u, (u) => u ** 2.2, amp, () => 0, 0.4, 0.4);
const impact = (t, amp = 0.9) => {
  const i0 = Math.floor(t * SR);
  let ph = 0;
  for (let j = 0; j < SR * 1.8; j++) {
    const tt = j / SR;
    const f = 38 + 70 * Math.exp(-tt * 10);
    ph += (2 * Math.PI * f) / SR;
    const v = Math.sin(ph) * Math.exp(-tt * 2.6) * amp;
    add(i0 + j, v, v, 0.25);
  }
  svfNoise(t, 0.6, (u) => 2500 - 2200 * u, (u) => Math.exp(-u * 6), amp * 0.5, () => 0, 0.8, 0.8);
};
const tone = (t, f, dur, amp, decay, pan = 0, send = 0.3) => {
  const i0 = Math.floor(t * SR);
  const [gl, gr] = panLR(pan);
  for (let j = 0; j < SR * dur; j++) {
    const tt = j / SR;
    const v = Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt * decay) * Math.min(1, tt / 0.002) * amp;
    add(i0 + j, v * gl, v * gr, send);
  }
};
const tick = (t, amp = 0.07) => tone(t, 3100, 0.03, amp, 160, 0.2, 0.05);
const pop = (t, amp = 0.16) => {
  const i0 = Math.floor(t * SR);
  let ph = 0;
  for (let j = 0; j < SR * 0.12; j++) {
    const tt = j / SR;
    ph += (2 * Math.PI * (700 + 900 * Math.min(1, tt / 0.05))) / SR;
    const v = Math.sin(ph) * Math.exp(-tt * 38) * amp;
    add(i0 + j, v, v, 0.2);
  }
};
const ding = (t, amp = 0.09) => {
  tone(t, 1318.5, 0.6, amp, 9, -0.2, 0.4);
  tone(t, 1975.5, 0.6, amp * 0.6, 12, 0.2, 0.4);
};
const down = (t, amp = 0.16) => {
  const i0 = Math.floor(t * SR);
  let ph = 0;
  for (let j = 0; j < SR * 0.45; j++) {
    const tt = j / SR;
    ph += (2 * Math.PI * (620 - 420 * Math.min(1, tt / 0.4))) / SR;
    const v = (2 * Math.abs(2 * (ph / (2 * Math.PI) - Math.floor(ph / (2 * Math.PI) + 0.5))) - 1) * Math.exp(-tt * 6) * amp;
    add(i0 + j, v, v, 0.3);
  }
};
const shimmer = (t, amp = 0.06) => [77, 81, 84, 88, 93].forEach((m, i) => tone(t + i * 0.06, mtof(m), 2.6, amp, 1.6, (i - 2) * 0.35, 0.8));

// ---------------------------------------------------------------- sequence the music
// pads: intro sweep then chord changes every bar until outro
for (let t = 0; t < OUTRO; t += BAR) pad(t, Math.min(t + BAR, OUTRO), chordAt(t).notes, t < DROP ? 0.038 : 0.045, t < DROP ? 700 + 900 * (t / DROP) : 1500);
pad(OUTRO, DUR - 1.2, [41, 53, 57, 60, 67], 0.05, 1300); // resolve on F(add9)
bassNote(OUTRO, 29, 4, 0.2);
// drums
kicks.forEach((t) => kick(t));
for (let t = DROP + BEAT; t < OUTRO - 0.01; t += BEAT * 2) clap(t);
for (let t = 2.5; t < OUTRO - 0.01; t += BEAT / 2) {
  const off = Math.round((t - 2.5) / (BEAT / 2)) % 2 === 1;
  if (t < DROP) {
    if (off) hat(t, 0.05);
  } else hat(t, off ? 0.1 : 0.05, off && Math.round(t / BEAT) % 4 === 3);
}
const tipsStart = sec(tl.scenes.tips[0]);
for (let t = tipsStart; t < OUTRO - 0.01; t += BEAT / 4) hat(t + 0.002, 0.035);
// bass 8ths
for (let t = DROP; t < OUTRO - 0.01; t += BEAT / 2) {
  const c = chordAt(t);
  const step = Math.round((t - DROP) / (BEAT / 2)) % 8;
  bassNote(t, c.root + (step === 6 ? 12 : 0), BEAT / 2 + 0.02);
}
// arpeggio from scene 3
const arpStart = sec(tl.scenes.breakdown[0]);
for (let t = arpStart; t < OUTRO - 0.01; t += BEAT / 4) {
  const c = chordAt(t);
  const k = Math.round((t - arpStart) / (BEAT / 4));
  const seq = [0, 2, 1, 3, 2, 1, 3, 2];
  pluck(t, c.notes[seq[k % 8]] + 12, 0.04, k % 2 ? 0.45 : -0.45);
}

// ---------------------------------------------------------------- SFX cues
const C = tl.cues;
impact(0.02, 0.85);
riser(sec(tl.scenes.bigNumber[0]), 1.6, 0.18);
tl.wipes.forEach((w) => whoosh(sec(w)));
whoosh(sec(C.arrowDraw) + 0.4, 0.3);
for (let fr = C.counterStart; fr <= C.counterEnd; fr += 2) {
  const p = (fr - C.counterStart) / (C.counterEnd - C.counterStart);
  if (p < 0.85 || (fr - C.counterStart) % 4 === 0) tick(sec(fr), 0.06 * (1 - p * 0.4));
}
pop(sec(C.changePop), 0.2);
ding(sec(C.changePop) + 0.03, 0.08);
for (let i = 0; i < 3; i++) pop(sec(C.cardStart + i * C.cardGap), 0.14);
for (let i = 0; i < 3; i++) tick(sec(C.cardStart + i * C.cardGap + 26), 0.06);
for (let i = 0; i < 2; i++) pop(sec(C.stripStart + i * C.stripGap), 0.12);
for (let i = 0; i < 2; i++) down(sec(C.barStart + i * C.barGap + 6));
pop(sec(C.whyText), 0.1);
for (let i = 0; i < 6; i++) {
  pop(sec(C.tipStart + i * C.tipGap), 0.08);
  ding(sec(C.tipStart + i * C.tipGap + 8), 0.06);
}
whoosh(sec(tl.scenes.brand[0]) + 0.5, 0.25);
riser(sec(C.closeReveal), 2.2, 0.22);
impact(sec(C.logoReveal), 0.75);
shimmer(sec(C.logoReveal) + 0.05);
pop(sec(C.finalMessage), 0.12);
ding(sec(C.finalMessage) + 0.05, 0.05);

// ---------------------------------------------------------------- reverb (Schroeder) + master
const reverb = (inp, combs, aps) => {
  const out = new Float32Array(N);
  for (const d of combs) {
    const buf = new Float32Array(d);
    let idx = 0, lp = 0;
    for (let i = 0; i < N; i++) {
      const y = buf[idx];
      lp = y * 0.75 + lp * 0.25;
      buf[idx] = inp[i] + lp * 0.8;
      idx = (idx + 1) % d;
      out[i] += y / combs.length;
    }
  }
  for (const d of aps) {
    const buf = new Float32Array(d);
    let idx = 0;
    for (let i = 0; i < N; i++) {
      const b = buf[idx];
      const x = out[i];
      const y = -x * 0.5 + b;
      buf[idx] = x + b * 0.5;
      idx = (idx + 1) % d;
      out[i] = y;
    }
  }
  return out;
};
const wl = reverb(Ls, [1557, 1617, 1491, 1422, 1277, 1356].map((d) => Math.round(d * 2.2)), [225, 556, 441]);
const wr = reverb(Rs, [1580, 1640, 1514, 1445, 1300, 1379].map((d) => Math.round(d * 2.2)), [248, 579, 464]);

const out = Buffer.alloc(44 + N * 4);
let peak = 0;
const mixL = new Float32Array(N), mixR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const fade = Math.min(1, t / 0.01) * Math.min(1, (DUR - t) / 1.6);
  mixL[i] = Math.tanh((Ld[i] + wl[i] * 0.9) * 1.2) * fade;
  mixR[i] = Math.tanh((Rd[i] + wr[i] * 0.9) * 1.2) * fade;
  peak = Math.max(peak, Math.abs(mixL[i]), Math.abs(mixR[i]));
}
const g = 0.89 / peak;
out.write('RIFF', 0);
out.writeUInt32LE(36 + N * 4, 4);
out.write('WAVE', 8);
out.write('fmt ', 12);
out.writeUInt32LE(16, 16);
out.writeUInt16LE(1, 20);
out.writeUInt16LE(2, 22);
out.writeUInt32LE(SR, 24);
out.writeUInt32LE(SR * 4, 28);
out.writeUInt16LE(4, 32);
out.writeUInt16LE(16, 34);
out.write('data', 36);
out.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  out.writeInt16LE(Math.round(mixL[i] * g * 32767), 44 + i * 4);
  out.writeInt16LE(Math.round(mixR[i] * g * 32767), 46 + i * 4);
}
const dir = path.join(root, 'public/audio');
fs.mkdirSync(dir, {recursive: true});
const raw = path.join(dir, 'raw_mix.wav');
fs.writeFileSync(raw, out);
// loudness normalise for social (-14 LUFS integrated, -1.5 dBTP)
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', path.join(dir, 'zenov_market_update_mix.wav')]);
fs.unlinkSync(raw);
console.log('audio written', DUR.toFixed(2), 's');

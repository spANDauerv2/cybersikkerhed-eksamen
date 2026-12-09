// Intro-animationen fra designet "Website Intro v2", overført fra React-prototypen til almindelig
// JavaScript, så den overholder sidens CSP (ingen eksterne scripts, skrifttyper eller inline-styles i HTML).
// Fire scener på i alt 13,8 sekunder i et 1920×1080-felt, der skaleres til skærmen:
//   Timer   – gitteret tegnes, og eksamenstimeren dekrypteres og begynder at tælle ned
//   Shuffle – et spørgsmål glider op, svarene blandes to gange, og det rigtige låses og godkendes
//   Result  – eksamen afleveres og låses, mens scoremåleren med 40 tik fejer op til 85 %
//   Title   – panelerne glider til højre, sidens titel dekrypteres, og introteksten kommer frem
// Spilles automatisk første gang (ikke på små skærme eller ved "reduceret bevægelse") og kan altid springes over.
import { icon } from './util.js';

const SEEN_KEY = 'cyber-eksamen:intro-set';
const STAGE_W = 1920;
const STAGE_H = 1080;
const CUES = { Timer: 0, Shuffle: 2.8, Result: 6.8, Title: 9.6 };
const TOTAL = 13.8;
const HOLD = 0.6; // sekunder på slutbilledet, før intro'en toner ud
const FADE_MS = 650;
const MIN_WIDTH = 720; // på mindre skærme spilles intro'en kun, hvis man selv beder om det

// ---------- Tid og bevægelse (samme kurver som prototypen) ----------

const Ease = {
  linear: (t) => t,
  outCubic: (t) => (--t) * t * t + 1,
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1),
  outBack: (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};
const MOTION = { enter: Ease.outCubic, draw: Ease.inOutCubic, pop: Ease.outBack };

// Én tween fra `from` til `to` mellem `start` og `end` sekunder.
function tw(T, from, to, start, end, ease = MOTION.draw) {
  if (T <= start) return from;
  if (T >= end) return to;
  return from + (to - from) * ease((T - start) / (end - start));
}

// Nøglebilleder: værdierne følger `times` med den samme kurve på hvert stykke.
function kf(T, times, values, ease = MOTION.draw) {
  const last = times.length - 1;
  if (T <= times[0]) return values[0];
  if (T >= times[last]) return values[last];
  for (let i = 0; i < last; i++) {
    if (T >= times[i] && T <= times[i + 1]) {
      const span = times[i + 1] - times[i];
      const local = span === 0 ? 0 : (T - times[i]) / span;
      return values[i] + (values[i + 1] - values[i]) * ease(local);
    }
  }
  return values[last];
}

const lerp = (a, b, p) => a + (b - a) * p;
const wave = (p) => (p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0);
const rnd = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const GLYPHS = '0123456789ABCDEF#%&*+=/<>';
const glyph = (i, T, seed) => GLYPHS[Math.floor(rnd(i * 7.13 + seed * 3.7 + Math.floor(T * 20) * 1.61) * GLYPHS.length)];

function fmtClock(secs) {
  const s = Math.max(0, Math.round(secs));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

// ---------- DOM-hjælpere ----------

function h(tag, cls, ...kids) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  for (const kid of kids) if (kid !== null && kid !== undefined && kid !== false) node.append(kid);
  return node;
}

// Sætter en CSS-egenskab, men kun når værdien er ændret (der opdateres ~60 gange i sekundet).
const cache = new WeakMap();
function set(node, prop, value) {
  let values = cache.get(node);
  if (!values) { values = Object.create(null); cache.set(node, values); }
  if (values[prop] === value) return;
  values[prop] = value;
  node.style.setProperty(prop, value);
}
function text(node, value) {
  if (node.textContent !== value) node.textContent = value;
}

// Tekst, der dekrypteres tegn for tegn ("decrypt") eller flimrer som støj ("noise").
class Cipher {
  constructor(value, seed) {
    this.seed = seed;
    this.length = Array.from(value).length;
    this.el = h('span', 'ix-cipher');
    this.cells = Array.from(value).map((ch, i) => {
      if (ch === ' ') {
        this.el.append(' ');
        return null;
      }
      const real = h('span', 'ix-ch', ch);
      const glyphEl = h('span', 'ix-gl');
      this.el.append(h('span', 'ix-cell', real, glyphEl));
      return { i, real, glyphEl, show: true, glyph: '' };
    }).filter(Boolean);
  }

  apply(cell, show, glyphChar) {
    if (cell.show !== show) {
      cell.show = show;
      cell.real.style.setProperty('opacity', show ? '1' : '0');
    }
    if (cell.glyph !== glyphChar) {
      cell.glyph = glyphChar;
      cell.glyphEl.textContent = glyphChar;
    }
  }

  decrypt(p, T) {
    const q = p * 1.3 - 0.3;
    for (const cell of this.cells) {
      if (p >= 1) { this.apply(cell, true, ''); continue; }
      const at = (cell.i / this.length) * 0.55 + rnd(cell.i + this.seed * 17) * 0.45;
      const show = q >= at;
      this.apply(cell, show, !show && q >= at - 0.3 ? glyph(cell.i, T, this.seed) : '');
    }
  }

  noise(p, T) {
    for (const cell of this.cells) {
      if (p <= 0.02) { this.apply(cell, true, ''); continue; }
      const scrambled = rnd(cell.i * 3.1 + this.seed * 11) < p;
      this.apply(cell, !scrambled, scrambled ? glyph(cell.i, T, this.seed) : '');
    }
  }
}

// Sigtekorn: fire hjørner, der "låser" sig fast om et felt.
class Reticle {
  constructor(from = 28, to = 8) {
    this.from = from;
    this.to = to;
    this.el = h('div', 'ix-reticle', ...['tl', 'tr', 'bl', 'br'].map((pos) => h('div', `ix-corner ${pos}`)));
  }

  update(p, o, color) {
    set(this.el, 'inset', `${-lerp(this.from, this.to, p)}px`);
    set(this.el, 'opacity', String(Math.max(0, Math.min(1, p * 1.5) * o)));
    set(this.el, '--rc', color);
  }
}

function panel(padding, ...kids) {
  const dim = h('div', 'ix-panel-dim');
  const node = h('div', 'ix-panel', h('div', 'ix-panel-top'), ...kids, dim);
  set(node, 'padding', padding);
  return { node, dim };
}

const tile = (name, tone) => h('div', `ix-tile ${tone}`, icon(name));
const mono = (child) => h('div', 'ix-mono', child);

// ---------- Scene 1: eksamenstimeren ----------

function timerCard() {
  const label = new Cipher('EKSAMENSSIMULERING · PÅ TID', 1);
  const title = new Cipher('Forretningsforståelse · Cybersikkerhed', 2);
  const clockCipher = new Cipher(fmtClock(7200), 5);
  const clockText = h('div', 'ix-clock-time', clockCipher.el);
  const reticle = new Reticle();
  const clockBox = h('div', 'ix-clock', h('div', 'ix-clock-label', 'TID TILBAGE'), clockText);
  const doneBox = h('div', 'ix-done', icon('lock'), h('span', '', 'Afleveret'));
  const ticks = Array.from({ length: 40 }, () => h('div', 'ix-tick'));
  const count = h('span', '', '00');
  const { node } = panel('24px 30px 26px',
    h('div', 'ix-timer-grid',
      h('div', 'ix-minw0',
        h('div', 'ix-row', tile('timer', 'accent'), mono(label.el)),
        h('div', 'ix-timer-title', title.el)),
      h('div', 'ix-clockwrap', reticle.el, clockBox, doneBox)),
    h('div', 'ix-progress', h('div', 'ix-ticks', ...ticks), h('div', 'ix-count', count, h('span', 'ix-of', '/40'))));
  let clockIsPlain = false;

  function update(T, dark) {
    const S = CUES.Shuffle;
    const R = CUES.Result;
    const elapsed = Math.min(Math.max(0, T - 0.95), R - 0.95) * 13;
    const done = tw(T, 0, 1, R + 0.15, R + 0.45);
    const answered = T < R
      ? Math.floor(kf(T, [1.25, S + 0.9], [0, 11])) + (T >= S + 2.75 ? 1 : 0)
      : Math.round(kf(T, [R + 0.05, R + 0.75], [12, 40]));
    label.decrypt(tw(T, 0, 1, 0.3, 1.05), T);
    title.decrypt(tw(T, 0, 1, 0.45, 1.35), T);
    const clockP = tw(T, 0, 1, 0.55, 0.95);
    if (clockP < 1) {
      if (clockIsPlain) { clockText.replaceChildren(clockCipher.el); clockIsPlain = false; }
      clockCipher.decrypt(clockP, T);
    } else {
      clockIsPlain = true;
      text(clockText, fmtClock(7200 - elapsed));
    }
    reticle.update(tw(T, 0, 1, 0.8, 1.15, MOTION.pop), 1 - tw(T, 0, 1, S - 0.6, S - 0.25), 'var(--accent)');
    set(clockBox, 'opacity', String(1 - done));
    set(doneBox, 'opacity', String(done));
    set(doneBox, 'transform', `scale(${0.92 + 0.08 * done})`);
    set(doneBox, 'box-shadow', dark ? `0 0 ${30 * done}px var(--good-glow)` : 'none');
    const blink = Math.floor(T * 3) % 2 === 0;
    const lit = done > 0.5 ? 'var(--good)' : 'var(--accent)';
    const litGlow = done > 0.5 ? 'var(--good-glow)' : 'var(--accent-glow)';
    ticks.forEach((tick, i) => {
      const on = i < answered;
      const current = !on && i === answered && T < R && blink;
      set(tick, 'opacity', String(tw(T, 0, 1, 0.9 + i * 0.012, 1.15 + i * 0.012)));
      set(tick, 'background', on ? lit : 'var(--track)');
      set(tick, 'box-shadow', on && dark ? `0 0 10px ${litGlow}` : current ? 'inset 0 0 0 1px var(--accent-line)' : 'none');
    });
    text(count, String(answered).padStart(2, '0'));
  }

  return { node, update };
}

// ---------- Scene 2: spørgsmålet, der blandes ----------

const OPTIONS = [
  'At prioritere tiltag ud fra sandsynlighed og konsekvens',
  'At fjerne alle risici i organisationen',
  'At dokumentere hvilke systemer der er indkøbt',
  'At udpege hvem der har skylden ved et brud',
];
const SLOTS = [[2, 0, 3, 1], [0, 3, 1, 2], [1, 2, 0, 3]];
const PITCH = 92;

function questionCard() {
  const shuffleIcon = icon('shuffle');
  const shuffleChip = h('div', 'ix-shuffle', shuffleIcon, 'Blandes ved hver start');
  const rows = OPTIONS.map((value, i) => {
    const r = {
      cipher: new Cipher(value, i + 7),
      base: h('div', 'ix-opt-base'),
      outline: h('div', 'ix-opt-outline'),
      sel: h('div', 'ix-opt-sel'),
      good: h('div', 'ix-opt-good'),
      scanBar: h('div', 'ix-opt-scanbar'),
      dot: h('div', 'ix-radio-dot'),
      disc: h('div', 'ix-radio-good', icon('check')),
      korrekt: h('div', 'ix-korrekt', icon('shield'), 'KORREKT'),
      reticle: i === 0 ? new Reticle(22, 7) : null,
    };
    r.scan = h('div', 'ix-opt-scan', r.scanBar);
    r.radio = h('div', 'ix-radio', r.dot, r.disc);
    r.row = h('div', 'ix-opt', r.base, r.outline, r.sel, r.good, r.scan,
      h('div', 'ix-opt-content', r.radio, h('div', 'ix-opt-text', r.cipher.el), r.korrekt),
      r.reticle ? r.reticle.el : null);
    return r;
  });
  const { node, dim } = panel('28px 34px 34px',
    h('div', 'ix-chips',
      h('div', 'ix-chip', icon('listChecks'), h('span', 'ix-chip-mono', 'SPØRGSMÅL 12/40')),
      h('div', 'ix-chip', 'Vælg ét svar'),
      shuffleChip),
    h('div', 'ix-question', 'Hvad beskriver bedst formålet med en risikovurdering?'),
    h('div', 'ix-opts', ...rows.map((r) => r.row)));

  function update(T, dark) {
    const S = CUES.Shuffle;
    const R = CUES.Result;
    const Hc = CUES.Title;
    const p1 = tw(T, 0, 1, S + 1.1, S + 1.65);
    const p2 = tw(T, 0, 1, S + 1.9, S + 2.45);
    const sel = tw(T, 0, 1, S + 2.75, S + 3.0, MOTION.pop);
    const rev = tw(T, 0, 1, S + 3.25, S + 3.5);
    const scan = tw(T, 0, 1, S + 3.15, S + 3.65);
    const lockOut = 1 - tw(T, 0, 1, R - 0.3, R + 0.1);
    const pulse = Math.max(wave(p1), wave(p2));
    set(dim, 'opacity', String(tw(T, 0, 1, R + 0.1, R + 0.7) * (1 - tw(T, 0, 1, Hc, Hc + 0.8)) * 0.5));
    set(shuffleChip, 'transform', `scale(${1 + 0.06 * pulse})`);
    set(shuffleChip, 'box-shadow', `0 0 ${28 * pulse}px var(--accent-glow)`);
    set(shuffleIcon, 'transform', `rotate(${(p1 + p2) * 360}deg)`);
    rows.forEach((r, i) => {
      const phase = p2 > 0 ? p2 : p1;
      const a = p2 > 0 ? SLOTS[1][i] : SLOTS[0][i];
      const b = p2 > 0 ? SLOTS[2][i] : SLOTS[1][i];
      const mv = wave(phase);
      const slot = lerp(a, b, phase);
      const arc = mv * Math.sign(b - a) * 36;
      const rowIn = tw(T, 0, 1, S + 0.55 + SLOTS[0][i] * 0.07, S + 0.95 + SLOTS[0][i] * 0.07, MOTION.enter);
      const s = i === 0 ? sel : 0;
      const g = i === 0 ? rev : 0;
      set(r.row, 'opacity', String(rowIn));
      set(r.row, 'z-index', mv > 0.01 ? '2' : '1');
      set(r.row, 'transform', `translate(${arc}px, ${slot * PITCH + (1 - rowIn) * 18}px) scale(${1 + 0.02 * wave(Math.min(1, s))})`);
      set(r.base, 'box-shadow', mv > 0.01 ? 'var(--ix-lift)' : 'none');
      set(r.outline, 'opacity', String(mv));
      set(r.sel, 'opacity', String(Math.min(1, s) * (1 - g)));
      set(r.good, 'opacity', String(g));
      set(r.good, 'box-shadow', dark ? `0 0 ${36 * g}px var(--good-glow)` : 'none');
      set(r.scan, 'opacity', i === 0 && scan > 0 && scan < 1 ? '1' : '0');
      set(r.scanBar, 'left', `${scan * 122 - 22}%`);
      set(r.radio, 'border-color', g > 0.5 ? 'var(--good)' : s > 0.1 ? 'var(--accent)' : 'var(--line-2)');
      set(r.dot, 'transform', `scale(${s})`);
      set(r.dot, 'opacity', String(1 - g));
      set(r.disc, 'opacity', String(g));
      set(r.disc, 'transform', `scale(${0.6 + 0.4 * g})`);
      set(r.korrekt, 'opacity', String(g));
      set(r.korrekt, 'transform', `translateX(${(1 - g) * 12}px)`);
      r.cipher.noise(mv * 0.85, T);
      if (r.reticle) r.reticle.update(s, lockOut, g > 0.5 ? 'var(--good)' : 'var(--accent)');
    });
  }

  return { node, update };
}

// ---------- Scene 3: resultatet ----------

function scoreCard() {
  const sweep = h('div', 'ix-gauge-sweep');
  const ticks = Array.from({ length: 40 }, (_, i) => {
    const tick = h('div', 'ix-gauge-tick');
    set(tick, 'transform', `rotate(${i * 9}deg) translateY(-126px)`);
    return tick;
  });
  const num = h('span', '', '0');
  const big = h('div', 'ix-gauge-num', num, h('span', 'ix-gauge-pct', '%'));
  const sub = h('div', 'ix-gauge-sub', '0 AF 40');
  const reticle = new Reticle(34, 12);
  const rightVal = h('strong', '', '0');
  const wrongVal = h('strong', '', '0');
  const stat = (name, tone, valueEl, label) =>
    h('div', `ix-stat ${tone}`, icon(name), h('div', 'ix-stat-text', valueEl, h('span', '', label)));
  const { node } = panel('26px 30px 30px',
    h('div', 'ix-row', tile('shield', 'good'), mono('RESULTAT')),
    h('div', 'ix-gauge', sweep, h('div', 'ix-gauge-ring'), ...ticks, h('div', 'ix-gauge-center', big, sub), reticle.el),
    h('div', 'ix-stats', stat('circleCheck', 'good', rightVal, 'Rigtige'), stat('circleX', 'bad', wrongVal, 'Forkerte')));

  function update(T, dark) {
    const R = CUES.Result;
    const Hc = CUES.Title;
    const fill = tw(T, 0, 1, R + 0.55, R + 1.95);
    const lit = fill * 40;
    const right = Math.round(Math.min(lit, 34));
    const wrong = Math.round(Math.max(0, lit - 34));
    const doneP = tw(T, 0, 1, R + 1.95, R + 2.3, MOTION.pop);
    const ang = fill * 360;
    set(sweep, 'opacity', String(Math.min(1, fill * 10) * (1 - tw(T, 0, 1, R + 1.9, R + 2.4))));
    set(sweep, 'background', `conic-gradient(transparent 0deg, transparent ${Math.max(0, ang - 70)}deg, var(--good-soft) ${Math.max(0, ang - 8)}deg, var(--good-line) ${ang}deg, transparent ${ang}deg)`);
    const onCount = Math.floor(lit + 1e-6);
    ticks.forEach((tick, i) => {
      const on = i < onCount;
      const good = i < 34;
      set(tick, 'background', on ? (good ? 'var(--good)' : 'var(--bad)') : 'var(--track)');
      set(tick, 'box-shadow', on && dark ? `0 0 12px ${good ? 'var(--good-glow)' : 'var(--bad-glow)'}` : 'none');
    });
    text(num, String(Math.round((Math.min(lit, 34) / 40) * 100)));
    set(big, 'transform', `scale(${1 + 0.06 * wave(Math.min(1, doneP))})`);
    text(sub, `${right} AF 40`);
    reticle.update(doneP, 1 - tw(T, 0, 1, Hc - 0.1, Hc + 0.4), 'var(--good)');
    text(rightVal, String(right));
    text(wrongVal, String(wrong));
  }

  return { node, update };
}

// ---------- Scene 4: sidens titel ----------

function heroBlock() {
  const badge = h('div', 'ix-badge', icon('shield'), 'EKSAMENSTRÆNING · FORRETNINGSFORSTÅELSE');
  const line1 = new Cipher('Cybersikkerhed', 3);
  const line2 = new Cipher('eksamen', 4);
  const wrap1 = h('div', 'ix-h1-line', line1.el);
  const wrap2 = h('div', 'ix-h1-line accent', line2.el);
  const cursor = h('span', 'ix-cursor');
  const intro = h('p', 'ix-hero-text', 'Træn til den skriftlige eksamen: 2 timer med multiple choice. Spørgsmål og svar blandes ved hver start.');
  const node = h('div', 'ix-hero', badge, h('div', 'ix-h1', wrap1, h('div', 'ix-h1-row', wrap2, cursor)), intro);

  function update(T, dark) {
    const Hc = CUES.Title;
    const b = tw(T, 0, 1, Hc + 0.45, Hc + 0.85, MOTION.pop);
    const l1 = tw(T, 0, 1, Hc + 0.6, Hc + 1.55);
    const l2 = tw(T, 0, 1, Hc + 0.85, Hc + 1.8);
    const txt = tw(T, 0, 1, Hc + 1.6, Hc + 2.25, MOTION.enter);
    const cur = tw(T, 0, 1, Hc + 1.7, Hc + 1.9);
    const blink = T > TOTAL - 0.4 || Math.floor((T - Hc) * 2.4) % 2 === 0 ? 1 : 0.15;
    set(badge, 'opacity', String(Math.min(1, b)));
    set(badge, 'transform', `scale(${0.85 + 0.15 * b})`);
    set(wrap1, 'opacity', l1 > 0 ? '1' : '0');
    set(wrap2, 'opacity', l2 > 0 ? '1' : '0');
    line1.decrypt(l1, T);
    line2.decrypt(l2, T);
    set(cursor, 'opacity', String(cur * blink));
    set(cursor, 'box-shadow', dark ? '0 0 24px var(--accent-glow)' : 'none');
    set(intro, 'opacity', String(txt));
    set(intro, 'transform', `translateY(${(1 - txt) * 24}px)`);
  }

  return { node, update };
}

// ---------- Samlet stage ----------

function buildStage() {
  const gridWrap = h('div', 'ix-grid-wrap', h('div', 'ix-grid'));
  const haze = h('div', 'ix-haze');
  const win = h('div', 'ix-win');
  const sweep = h('div', 'ix-sweep', h('div', 'ix-sweep-fill'), h('div', 'ix-sweep-line'));
  const hero = heroBlock();
  const timer = timerCard();
  const question = questionCard();
  const score = scoreCard();
  const place = (card, width, z) => {
    const node = h('div', 'ix-place', card.node);
    set(node, 'width', `${width}px`);
    set(node, 'z-index', String(z));
    return node;
  };
  const timerPlace = place(timer, 940, 1);
  const questionPlace = place(question, 940, 2);
  const scorePlace = place(score, 520, 3);
  const cam = h('div', 'ix-cam', hero.node, timerPlace, questionPlace, scorePlace);
  const stage = h('div', 'ix-stage', gridWrap, haze, win, h('div', 'ix-vignette'), cam, sweep);

  const move = (node, cx, cy, s, o) => {
    set(node, 'left', `${cx}px`);
    set(node, 'top', `${cy}px`);
    set(node, 'opacity', String(o));
    set(node, 'transform', `translate(-50%, -50%) scale(${s})`);
  };

  function render(T, dark) {
    const S = CUES.Shuffle;
    const R = CUES.Result;
    const Hc = CUES.Title;

    // Baggrund: gitteret tegnes oppefra, et skær følger handlingen, og en grøn glød ved resultatet.
    set(gridWrap, 'height', `${Math.min(STAGE_H, kf(T, [0.05, 1.5], [0, 1420]))}px`);
    const keys = [0, S, S + 0.8, R, R + 0.8, Hc, Hc + 1.2];
    set(haze, 'left', `${kf(T, keys, [960, 960, 960, 960, 1100, 1100, 600]) - 950}px`);
    set(haze, 'top', `${kf(T, keys, [540, 540, 640, 640, 560, 560, 520]) - 720}px`);
    set(haze, 'opacity', String(tw(T, 0, 1, 0.2, 1.4, MOTION.enter)));
    set(win, 'opacity', String(tw(T, 0, 1, R + 1.2, R + 2.0) * (1 - tw(T, 0, 1, Hc, Hc + 0.8))));

    // Scanlinjen i starten og ved titlen.
    const inA = T > 0.05 && T < 1.5;
    const inB = T > Hc + 0.15 && T < Hc + 1.7;
    const y = inA ? kf(T, [0.05, 1.5], [-320, 1100]) : inB ? kf(T, [Hc + 0.15, Hc + 1.7], [-320, 1100]) : -400;
    set(sweep, 'transform', `translateY(${y}px)`);
    set(sweep, 'opacity', inA || inB ? '1' : '0');

    // Panelernes placering gennem de fire scener.
    const tIn = tw(T, 0, 1, 0.2, 0.9, MOTION.pop);
    move(timerPlace,
      kf(T, [0, R - 0.1, R + 0.6, Hc + 0.1, Hc + 1.1], [960, 960, 700, 700, 1470]),
      kf(T, [0, S - 0.2, S + 0.6, Hc + 0.1, Hc + 1.1], [540, 540, 205, 205, 250]),
      kf(T, [0, S - 0.2, S + 0.6, R - 0.1, R + 0.6, Hc + 0.1, Hc + 1.1], [1.3, 1.3, 1, 1, 0.92, 0.92, 0.6]) * (0.92 + 0.08 * tIn),
      Math.min(1, tIn));
    const qIn = tw(T, 0, 1, S + 0.1, S + 0.85, MOTION.enter);
    move(questionPlace,
      kf(T, [0, R - 0.1, R + 0.6, Hc, Hc + 1.05], [960, 960, 700, 700, 1420]),
      kf(T, [0, R - 0.1, R + 0.6, Hc, Hc + 1.05], [655, 655, 655, 655, 575]) + (1 - qIn) * 620,
      kf(T, [0, R - 0.1, R + 0.6, Hc, Hc + 1.05], [1, 1, 0.9, 0.9, 0.6]),
      qIn);
    const scIn = tw(T, 0, 1, R + 0.1, R + 0.8, MOTION.enter);
    move(scorePlace,
      kf(T, [0, Hc - 0.1, Hc + 1.0], [1470, 1470, 1690]) + (1 - scIn) * 300,
      kf(T, [0, Hc - 0.1, Hc + 1.0], [560, 560, 735]),
      kf(T, [0, Hc - 0.1, Hc + 1.0], [1, 1, 0.6]),
      scIn);
    set(cam, 'transform', `scale(${kf(T, [0, TOTAL], [1, 1.035], Ease.linear)})`);

    hero.update(T, dark);
    timer.update(T, dark);
    question.update(T, dark);
    score.update(T, dark);
  }

  return { stage, render };
}

// ---------- Afspilning ----------

let playing = null;

export function introPending() {
  try {
    if (localStorage.getItem(SEEN_KEY) === '1') return false;
  } catch { /* uden localStorage spilles intro'en bare */ }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return window.innerWidth >= MIN_WIDTH;
}

function markSeen() {
  try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* ignoreres */ }
}

// Spiller intro'en oven på siden. Promise'et løses med { completed }, når den er færdig eller sprunget over.
export function playIntro() {
  if (playing) return playing;
  playing = new Promise((resolve) => {
    const dark = document.documentElement.getAttribute('data-theme') !== 'light';
    const { stage, render } = buildStage();
    stage.setAttribute('aria-hidden', 'true');
    const skip = h('button', 'ix-skip', 'Spring intro over', h('kbd', '', 'Esc'));
    skip.type = 'button';
    const overlay = h('div', 'ix-overlay', stage, skip);
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Intro til eksamenstræningen');

    const page = document.querySelector('.page');
    const previousFocus = document.activeElement;
    if (page) page.setAttribute('inert', '');
    document.documentElement.classList.add('intro-open');

    const fit = () => {
      const k = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
      set(stage, 'transform', `translate(-50%, -50%) scale(${k})`);
    };
    fit();
    render(0, dark);
    document.body.append(overlay);
    skip.focus({ preventScroll: true });

    let T = 0;
    let last = performance.now();
    let raf = 0;
    let finished = false;

    const finish = (completed) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
      document.removeEventListener('keydown', onKey, true);
      markSeen();
      if (page) page.removeAttribute('inert');
      overlay.classList.add('closing');
      setTimeout(() => {
        overlay.remove();
        document.documentElement.classList.remove('intro-open');
        if (previousFocus && previousFocus.focus && document.contains(previousFocus)) previousFocus.focus({ preventScroll: true });
        playing = null;
        resolve({ completed });
      }, FADE_MS);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish(false);
      }
    };
    const frame = (now) => {
      // Tiden tælles kun, mens fanen er synlig, og springer aldrig mere end 0,1 s ad gangen.
      T += Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      render(Math.min(T, TOTAL), dark);
      if (T >= TOTAL + HOLD) finish(true);
      else raf = requestAnimationFrame(frame);
    };

    skip.addEventListener('click', () => finish(false));
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', fit);
    raf = requestAnimationFrame((now) => { last = now; raf = requestAnimationFrame(frame); });
  });
  return playing;
}

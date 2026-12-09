// "Dekryptering" af forsidens titel: tegnene låses op ét ad gangen, når siden åbnes.
// Kun visuelt – overskriften har den rigtige tekst i aria-label. Springes over ved reduceret bevægelse.
const GLYPHS = '0123456789ABCDEF#%&*+=/<>';

export function decryptTitle(root = document) {
  const nodes = [...root.querySelectorAll('[data-decrypt]')];
  if (!nodes.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const jobs = nodes.map((node, n) => {
    const text = node.textContent;
    const chars = Array.from(text);
    const cells = chars.map((ch, i) => {
      if (ch === ' ') return { node: document.createTextNode(' '), done: true };
      const cell = document.createElement('span');
      cell.className = 'dc-cell';
      cell.setAttribute('aria-hidden', 'true');
      const real = document.createElement('span');
      real.className = 'dc-char';
      real.textContent = ch;
      const glyph = document.createElement('span');
      glyph.className = 'dc-glyph';
      cell.append(real, glyph);
      return { node: cell, glyph, at: (i / chars.length) * 0.6 + Math.random() * 0.4, done: false, last: 0 };
    });
    node.replaceChildren(...cells.map((c) => c.node));
    node.classList.add('decrypting');
    return { node, text, cells, delay: 150 + n * 280, duration: 950, finished: false };
  });

  const t0 = performance.now();
  const frame = (now) => {
    let running = false;
    for (const job of jobs) {
      if (job.finished) continue;
      const p = (now - t0 - job.delay) / job.duration;
      if (p >= 1) {
        job.node.textContent = job.text;
        job.node.classList.remove('decrypting');
        job.finished = true;
        continue;
      }
      running = true;
      const q = p * 1.35 - 0.35;
      for (const c of job.cells) {
        if (c.done) continue;
        if (q >= c.at) {
          c.done = true;
          c.node.classList.add('done');
          c.glyph.textContent = '';
        } else if (q >= c.at - 0.35 && now - c.last > 55) {
          c.last = now;
          c.glyph.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
    }
    if (running) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// Afsløring af resultatet, når en eksamen eller træning afsluttes: en scanlinje løber over kortet,
// titlen dekrypteres, scoreringen tændes tik for tik og "låses", tallene tæller op, og resten glider ind.
export function revealResults(section, { pct, timeout = false }) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = section.querySelector('.score-card');
  const ring = card && card.querySelector('.score-ring');
  const score = ring && ring.querySelector('.score');
  if (!score) return;
  section.classList.add('fx');
  if (timeout) section.classList.add('timeout');
  section.querySelectorAll('.bar-fill').forEach((fill, i) => fill.style.setProperty('--i', String(Math.min(i, 8))));

  const scan = document.createElement('div');
  scan.className = 'fx-scan';
  scan.setAttribute('aria-hidden', 'true');
  card.append(scan);
  setTimeout(() => scan.remove(), 1400);

  const h2 = card.querySelector('h2');
  if (h2) {
    h2.setAttribute('aria-label', h2.textContent);
    h2.setAttribute('data-decrypt', '');
    decryptTitle(card);
  }

  const final = score.textContent;
  const counters = [...card.querySelectorAll('.score-chip strong')].map((node) => {
    const text = node.textContent;
    return { node, text, n: /^\d+$/.test(text) ? Number(text) : null };
  });
  const paint = (p) => {
    const e = 1 - Math.pow(1 - p, 3);
    const v = pct * e;
    ring.style.setProperty('--p', String(p < 1 ? Math.floor(v / 2.5) * 2.5 : pct)); // 40 tik à 2,5 %
    score.textContent = p < 1 ? `${Math.round(v)}%` : final;
    for (const c of counters) {
      c.node.textContent = p >= 1 ? c.text : c.n !== null ? String(Math.round(c.n * e)) : scramble(c.text, p);
    }
  };
  ring.classList.add('filling');
  paint(0);
  const t0 = performance.now();
  const frame = (now) => {
    const p = Math.min(1, Math.max(0, (now - t0 - 450) / 1150));
    paint(p);
    if (p < 1) { requestAnimationFrame(frame); return; }
    ring.classList.remove('filling');
    ring.classList.add('locked');
    const lock = document.createElement('div');
    lock.className = 'ring-lock';
    lock.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 4; i++) lock.append(document.createElement('span'));
    ring.append(lock);
    setTimeout(() => lock.remove(), 1600);
  };
  requestAnimationFrame(frame);
}

function scramble(text, p) {
  const chars = Array.from(text);
  return chars.map((ch, i) => (/\d/.test(ch) && i / chars.length >= p ? String(Math.floor(Math.random() * 10)) : ch)).join('');
}

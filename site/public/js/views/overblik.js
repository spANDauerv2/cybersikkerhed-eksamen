// Overblik: hvad brugeren har trænet, og hvor det er sværest.
import { el, mount, icon, copyText, toast, confirmDialog, formatDateTime, formatClock, formatDuration, percent, relativeTime, plural } from '../util.js';
import { TYPE_LABELS, typeOf } from '../bank.js';
import { barRow } from '../quiz.js';

const MIN_ANSWERS = 3; // færre besvarelser end dette giver ikke et retvisende billede

const KIND_LABELS = { eksamen: 'Eksamen', traening: 'Træning', modul: 'Modul', bog: 'Bogen', case: 'Case' };

export function renderOverblik(ctx) {
  const { bank, store } = ctx;
  const data = store.data;
  const stats = data.stats;

  // Saml statistik pr. kategori, type og kilde ud fra besvarelserne pr. spørgsmål.
  const byArea = new Map();
  const byType = new Map();
  const bySource = new Map();
  let answers = 0;
  let right = 0;
  let poolSeen = 0;
  for (const q of bank.questions) {
    const s = stats[q.id];
    if (!s) continue;
    answers += s[0];
    right += s[1];
    if (q.scope === 'exam') poolSeen += 1;
    add(byArea, q.area, s);
    add(byType, typeOf(q), s);
    if (q.scope !== 'exam') add(bySource, q.ref, s);
  }

  const exams = data.historik.filter((h) => h.type === 'eksamen').slice().reverse();
  const recent = data.historik.slice().reverse().slice(0, 8);

  mount(ctx.root, 
    linkCard(ctx),
    el('section', { class: 'card' },
      el('div', { class: 'label', text: 'Overblik' }),
      el('h2', { text: 'Din træning indtil nu' }),
      answers
        ? el('div', { class: 'stat-grid wide' },
          tile(answers, 'Besvarelser i alt'),
          tile(`${percent(right, answers)}%`, 'Rigtige i alt'),
          tile(exams.length, exams.length === 1 ? 'Eksamen taget' : 'Eksamener taget'),
          tile(exams.length ? `${Math.max(...exams.map((h) => percent(h.rigtige, h.antal)))}%` : '–', 'Bedste eksamen'),
          tile(`${percent(poolSeen, bank.examPool.length)}%`, `Af eksamenspuljen prøvet (${poolSeen}/${bank.examPool.length})`))
        : el('p', { class: 'lead', text: 'Du har ikke trænet endnu. Tag en eksamen eller start en træning – så kan du her se, hvor du står stærkt, og hvor du skal sætte ind.' })),
    answers ? weakCard(ctx, byArea) : null,
    answers ? el('section', { class: 'two-col' }, typeCard(byType), sourceCard(bank, bySource)) : null,
    exams.length ? examCard(exams) : null,
    answers ? missedCard(bank, stats) : null,
    recent.length ? recentCard(recent) : null,
    dangerCard(ctx));
}

function add(map, key, s) {
  const entry = map.get(key) || { answers: 0, right: 0, questions: 0 };
  entry.answers += s[0];
  entry.right += s[1];
  entry.questions += 1;
  map.set(key, entry);
}

function tile(value, label) {
  return el('div', { class: 'stat' }, el('strong', { text: String(value) }), el('span', { text: label }));
}

function linkCard(ctx) {
  // Uden server (fx GitHub Pages) følger resultaterne browseren og ikke linket.
  if (!ctx.store.server) {
    return el('section', { class: 'card link-card' },
      el('div', { class: 'label', text: 'Dine data' }),
      el('p', {}, 'Siden kører uden server, så dine resultater ', el('strong', { text: 'gemmes kun i denne browser' }),
        ' på denne enhed. De følger ikke med til en anden computer eller telefon, og de forsvinder, hvis du rydder browserens data for siden.'));
  }
  const url = ctx.personalLink();
  const input = el('input', { class: 'link-input', type: 'text', value: url, readOnly: true, attrs: { 'aria-label': 'Dit personlige link' } });
  input.addEventListener('focus', () => input.select());
  return el('section', { class: 'card link-card' },
    el('div', { class: 'label', text: 'Dit personlige link' }),
    el('p', {}, 'Linket er din adgang til dine resultater. ', el('strong', { text: 'Gem det som bogmærke' }),
      ' – så kan du altid komme tilbage hertil, også fra en anden computer eller telefon. Del det ikke med andre, for alle med linket kan se og ændre dine resultater.'),
    el('div', { class: 'link-row' }, input,
      el('button', { class: 'secondary', type: 'button', onclick: async () => {
        toast(await copyText(url) ? 'Linket er kopieret.' : 'Kunne ikke kopiere – markér linket og kopiér det selv.');
      } }, icon('copy'), 'Kopiér link')),
    el('p', { class: 'muted small', text: ctx.store.server
      ? 'Dine resultater gemmes på serveren under dette link.'
      : 'Siden kører uden server, så dine resultater gemmes kun i denne browser.' }));
}

function weakCard(ctx, byArea) {
  const { bank } = ctx;
  const trained = [];
  const untrained = [];
  for (const area of bank.questions.reduce((list, q) => (list.includes(q.area) ? list : list.concat(q.area)), [])) {
    const e = byArea.get(area);
    if (e && e.answers >= MIN_ANSWERS) trained.push({ area, ...e });
    else untrained.push({ area, answers: e ? e.answers : 0 });
  }
  trained.sort((a, b) => a.right / a.answers - b.right / b.answers || b.answers - a.answers);
  return el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Hvor er det sværest?' }),
    el('h2', { text: 'Dine emnekategorier – svageste først' }),
    el('p', { class: 'muted', text: `Andelen af rigtige svar i hver kategori. Kategorier med færre end ${MIN_ANSWERS} besvarelser står nederst.` }),
    el('div', { class: 'bars' }, trained.map((t) => barRow(bank.areaName(t.area), t.right, t.answers,
      el('button', { class: 'link-btn', type: 'button', text: 'Træn', attrs: { 'aria-label': `Træn ${bank.areaName(t.area)}` },
        onclick: () => trainArea(ctx, t.area) })))),
    untrained.length ? el('p', { class: 'muted small' }, 'Ikke trænet nok endnu: ',
      untrained.map((u, i) => [i ? ', ' : '', el('button', { class: 'link-btn inline', type: 'button', text: bank.areaName(u.area), onclick: () => trainArea(ctx, u.area) })])) : null);
}

function trainArea(ctx, area) {
  if (area === 'hvedebro') ctx.start({ kind: 'case', ref: 'hvedebro' });
  else ctx.start({ kind: 'traening', categories: [area], types: ['single', 'multi', 'sort', 'match', 'tf'], count: 20 });
}

function typeCard(byType) {
  return el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Spørgsmålstyper' }),
    el('h3', { text: 'Rigtige pr. type' }),
    el('div', { class: 'bars' }, Object.keys(TYPE_LABELS).filter((t) => byType.has(t)).map((t) => {
      const e = byType.get(t);
      return barRow(TYPE_LABELS[t], e.right, e.answers);
    })));
}

function sourceCard(bank, bySource) {
  const rows = [];
  for (const m of bank.modules) if (bySource.has(m.id)) rows.push([`Modul ${m.no} · ${m.title}`, bySource.get(m.id)]);
  for (const c of bank.chapters) if (bySource.has(c.id)) rows.push([`Bogen kap. ${c.no} · ${c.title}`, bySource.get(c.id)]);
  for (const c of bank.cases) if (bySource.has(c.id)) rows.push([`Case · ${c.title}`, bySource.get(c.id)]);
  return el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Moduler, bogen og casen' }),
    el('h3', { text: 'Baggrundsspørgsmål' }),
    rows.length
      ? el('div', { class: 'bars' }, rows.map(([label, e]) => barRow(label, e.right, e.answers)))
      : el('p', { class: 'muted', text: 'Du har ikke trænet spørgsmålene til moduler, bogen eller casen endnu.' }));
}

function examCard(exams) {
  const last = exams.slice(0, 12).reverse(); // ældste først i grafen
  const chart = el('div', { class: 'mini-chart', attrs: { role: 'img', 'aria-label': `Dine seneste ${last.length} eksamensresultater` } },
    last.map((h) => {
      const pct = percent(h.rigtige, h.antal);
      const bar = el('div', { class: 'mini-bar ' + (pct >= 70 ? 'good' : pct >= 50 ? 'ok' : 'bad'), attrs: { title: `${formatDateTime(h.slut)}: ${pct}%` } },
        el('span', { class: 'mini-value', text: `${pct}%` }));
      bar.style.setProperty('height', `${Math.max(pct, 4)}%`);
      return bar;
    }));
  return el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Eksamener' }),
    el('h3', { text: 'Dine eksamensresultater' }),
    chart,
    el('div', { class: 'table-wrap' }, el('table', { class: 'history' },
      el('thead', {}, el('tr', {}, ['Dato', 'Eksamen', 'Resultat', 'Besvaret', 'Tid'].map((h) => el('th', { attrs: { scope: 'col' }, text: h })))),
      el('tbody', {}, exams.map((h) => el('tr', {},
        el('td', { text: formatDateTime(h.slut) }),
        el('td', {}, h.titel, h.ekstraTid ? el('span', { class: 'tag', text: '+30 min' }) : null),
        el('td', {}, el('strong', { text: `${percent(h.rigtige, h.antal)}%` }), ` (${h.rigtige}/${h.antal})`),
        el('td', { text: `${h.besvaret}/${h.antal}` }),
        el('td', { text: formatClock(h.sekunder) })))))));
}

function missedCard(bank, stats) {
  const missed = Object.entries(stats)
    .filter(([id, s]) => bank.byId.has(id) && s[0] - s[1] > 0)
    .map(([id, s]) => ({ q: bank.byId.get(id), s }))
    .sort((a, b) => (b.s[0] - b.s[1]) - (a.s[0] - a.s[1]) || a.s[1] / a.s[0] - b.s[1] / b.s[0] || b.s[2] - a.s[2])
    .slice(0, 10);
  return el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Fejl' }),
    el('h3', { text: 'Spørgsmål, du oftest svarer forkert på' }),
    missed.length
      ? el('ol', { class: 'missed' }, missed.map(({ q, s }) => el('li', {},
        el('p', { class: 'rq', text: q.question }),
        el('p', { class: 'muted small', text: `${q.source} · rigtigt ${s[1]} af ${plural(s[0], 'gang', 'gange')} · senest ${s[3] ? 'rigtigt' : 'forkert'} ${relativeTime(s[2])}` }))))
      : el('p', { class: 'muted', text: 'Ingen fejl endnu – flot!' }));
}

function recentCard(recent) {
  return el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Seneste aktivitet' }),
    el('h3', { text: 'Dine seneste forløb' }),
    el('ul', { class: 'recent' }, recent.map((h) => el('li', {},
      el('span', { class: 'tag', text: KIND_LABELS[h.type] || h.type }),
      el('span', { class: 'recent-title', text: h.titel }),
      el('span', { class: 'recent-score', text: `${percent(h.rigtige, h.antal)}% (${h.rigtige}/${h.antal})` }),
      el('span', { class: 'muted small', text: `${formatDateTime(h.slut)} · ${formatDuration(h.sekunder)}` })))));
}

function dangerCard(ctx) {
  return el('section', { class: 'card danger-zone' },
    el('div', { class: 'label', text: 'Dine data' }),
    el('p', { class: 'muted', text: 'Siden gemmer kun dine svar og resultater under dit tilfældige bruger-id – ingen navne, e-mails eller adgangskoder. Du kan slette det hele, når du vil.' }),
    el('div', { class: 'actions' },
      el('button', { class: 'danger', type: 'button', onclick: async () => {
        const ok = await confirmDialog({
          title: 'Slet alle dine data?',
          text: 'Alle dine resultater og dit personlige link slettes permanent. Det kan ikke fortrydes. Du får et nyt, tomt link bagefter.',
          ok: 'Slet permanent',
          cancel: 'Fortryd',
          danger: true,
        });
        if (!ok) return;
        try {
          await ctx.store.deleteAll();
          ctx.restart();
        } catch (err) {
          toast(`Kunne ikke slette: ${err.message}`, 'bad');
        }
      } }, icon('trash'), 'Slet mine data')));
}

#!/usr/bin/env node
/*
 * Bygger og validerer spørgsmålsdatabasen.
 *
 *   node build.js                      valider + skriv dist/, sitets datafil og rapport.md
 *   node build.js --check              valider kun (skriver ingen filer)
 *   node build.js --compare <fil.js>   sammenlign gætte-strategier med en gammel quiz-data.js
 *   --verbose                          vis alle advarsler
 *   --lengths [--exam]                 vis længde-rang for hvert enkelt-svar-spørgsmål (evt. kun eksamenspuljen)
 *
 * Kildeformatet er beskrevet i README.md. Alle questions/*.md læses i filnavnsorden.
 * Ingen eksterne pakker – kræver kun Node.js.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SRC_DIR = path.join(ROOT, 'questions');
const DIST_DIR = path.join(ROOT, 'dist');
const SITE_DATA_FILE = path.join(ROOT, '..', 'site', 'public', 'data', 'questions.json');
const REPORT_FILE = path.join(ROOT, 'rapport.md');

// Emnekategorier. Bruges til eksamen, træning og resultatoversigter.
// "module" og "chapter" er standard-ref for spørgsmål med scope module/book i kategorien.
const AREAS = [
  { id: 'grundbegreber', name: 'Grundbegreber i cybersikkerhed', module: 'M1' },
  { id: 'forretningsmodel', name: 'Forretningsforståelse og BMC', module: 'M2' },
  { id: 'procesanalyse', name: 'Processer, værdikæde og procesøkonomi', module: 'M3' },
  { id: 'organisation', name: 'Organisation og sikkerhedens placering', module: 'M4' },
  { id: 'oekonomi', name: 'Økonomi, businesscase og ROSI', module: 'M5' },
  { id: 'roller', name: 'Roller og ansvar', module: 'M6', chapter: 'K5' },
  { id: 'lovgivning', name: 'Lovgivning: NIS2, GDPR, DORA og AI Act', module: 'M7', chapter: 'K3' },
  { id: 'strategi', name: 'Strategi og prioritering' },
  { id: 'standarder', name: 'Standarder, ISMS og politikker', chapter: 'K3' },
  { id: 'risikostyring', name: 'Risikostyring', chapter: 'K4' },
  { id: 'leverandoerer', name: 'Leverandørstyring og forsyningskæde', chapter: 'K5' },
  { id: 'beredskab', name: 'IT-beredskab og forretningskontinuitet', chapter: 'K6' },
  { id: 'adfaerd', name: 'Adfærd og awareness', chapter: 'K7' },
  { id: 'trusler', name: 'Trusler og angrebstyper', module: 'M1' },
  { id: 'modenhed', name: 'Modenhedsanalyse' },
  { id: 'projekter', name: 'Projektmodeller og forandringsledelse', module: 'M1' },
  { id: 'hvedebro', name: 'Case: Hvedebro Maskinfabrik' },
];
const AREA_BY_ID = new Map(AREAS.map((a) => [a.id, a]));

// Kilder til de kildespecifikke øvelser. "areas" er de kategorier, hvis generelle spørgsmål hører til emnet.
const MODULES = [
  { id: 'M1', no: 1, title: 'Intro til faget', date: '2026-09-01', areas: ['grundbegreber', 'trusler'] },
  { id: 'M2', no: 2, title: 'Business Model Canvas', date: '2026-09-03', areas: ['forretningsmodel'] },
  { id: 'M3', no: 3, title: 'Procesanalyse', date: '2026-09-08', areas: ['procesanalyse'] },
  { id: 'M4', no: 4, title: 'Organisation', date: '2026-09-15', areas: ['organisation'] },
  { id: 'M5', no: 5, title: 'Økonomi i en sikkerhedskontekst', date: '2026-09-22', areas: ['oekonomi'] },
  { id: 'M6', no: 6, title: 'Roller og ansvar for sikkerhed', date: '2026-09-29', areas: ['roller'] },
  { id: 'M7', no: 7, title: 'Introduktion til sikkerhedslovgivning', date: '2026-10-01', areas: ['lovgivning'] },
  // Modul 8 blev undervist over to gange: governance og politikker (8A) og rammeværkerne (8B).
  { id: 'M8A', no: '8A', title: 'Governance, politikker og standarder', date: '2026-10-27', areas: ['standarder', 'strategi'] },
  { id: 'M8B', no: '8B', title: 'Rammeværk: ISO 27001, NIST CSF og CIS18', date: '2026-10-29', areas: ['standarder'] },
  { id: 'M9', no: 9, title: 'Modenhedsanalyse', date: '2026-11-03', areas: ['modenhed'] },
  { id: 'M10', no: 10, title: 'IT-sikkerhed og angrebstyper', date: '2026-11-10', areas: ['trusler'] },
  { id: 'M13', no: 13, title: 'Risikoanalyse', date: '2026-11-12', areas: ['risikostyring'] },
  { id: 'M14', no: 14, title: 'Beredskabsplaner', date: '2026-11-17', areas: ['beredskab'] },
  { id: 'M15', no: 15, title: 'Leverandørstyring', date: '2026-11-24', areas: ['leverandoerer'] },
  { id: 'M16', no: 16, title: 'Introduktion til projekter', date: '2026-12-01', areas: ['projekter'] },
  { id: 'M17', no: 17, title: 'Forandringsledelse', date: '2026-12-08', areas: ['projekter'] },
];
const CHAPTERS = [
  { id: 'K1', no: 1, title: 'Strategi og Sikkerhedshuset', areas: ['strategi', 'modenhed'] },
  { id: 'K2', no: 2, title: 'Indsigt og prioritering', areas: ['strategi'] },
  { id: 'K3', no: 3, title: 'Lovgivning, standarder og politikker', areas: ['standarder', 'lovgivning'] },
  { id: 'K4', no: 4, title: 'Risikostyring', areas: ['risikostyring'] },
  { id: 'K5', no: 5, title: 'Roller og ansvar', areas: ['roller', 'leverandoerer'] },
  { id: 'K6', no: 6, title: 'IT-beredskab', areas: ['beredskab'] },
  { id: 'K7', no: 7, title: 'Cybersikkerhed og adfærdsdesign', areas: ['adfaerd'] },
];
const CASES = [{ id: 'hvedebro', title: 'Hvedebro Maskinfabrik' }];
const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]));
const CHAPTER_BY_ID = new Map(CHAPTERS.map((c) => [c.id, c]));
const CASE_BY_ID = new Map(CASES.map((c) => [c.id, c]));

const TYPES = ['single', 'multi', 'sort', 'match', 'tf'];
const TF_OPTIONS = ['Sand', 'Falsk'];
// exam = generelt spørgsmål (eksamenspuljen); module/book/case = henviser til et bestemt modul, bogkapitel eller case.
const SCOPES = ['exam', 'module', 'book', 'case'];
const META_KEYS = ['type', 'level', 'topic', 'area', 'tags', 'scope', 'ref'];

// Ord der ofte afslører et forkert svar ("altid", "kun" …) eller et rigtigt ("typisk", "ofte" …).
const ABSOLUTE_WORDS = ['altid', 'aldrig', 'kun', 'alene', 'udelukkende', 'alle', 'ingen', 'intet', 'fuldstændig',
  'fuldstændigt', 'garanterer', 'eliminerer', 'samtlige', 'enhver'];
const HEDGE_WORDS = ['typisk', 'ofte', 'oftest', 'normalt', 'primært', 'som regel', 'bl.a.', 'blandt andet',
  'hovedsageligt', 'især'];
const BANNED_PHRASES = ['alle ovenstående', 'ingen af ovenstående', 'alle svarene', 'ingen af svarene',
  'både a og b', 'alle af ovenstående'];
// Henvisninger, som et generelt eksamensspørgsmål ikke må indeholde.
const SOURCE_REFERENCE = /\b(modul \d|bogen|bogens|casen|hvedebro|samsik-vejledning\w*|lærerens|gurli|rasmus|kasim|preben|holger)\b/i;
const STOPWORDS = new Set(('hvilken hvilket hvilke hvordan hvorfor hvornår mellem efter under over også ' +
  'eller både deres andre anden andet denne dette disse samme være bliver blevet skulle kunne ville have ' +
  'skal ikke nogen noget mest mere meget man hvad hvem hvis når fordi derfor således sådan blandt ' +
  'virksomheden virksomhed organisationen organisation').split(' '));

const args = process.argv.slice(2);
const CHECK_ONLY = args.includes('--check');
const compareIdx = args.indexOf('--compare');
const COMPARE_FILE = compareIdx >= 0 ? args[compareIdx + 1] : null;

const errors = [];
const warnings = [];

// ---------- Parsing ----------

function parseFile(file) {
  const name = path.basename(file);
  const lines = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n').split('\n');
  const defaults = {};
  const questions = [];
  let q = null;
  let state = 'file'; // file | meta | question | answers | explanation

  const fail = (lineNo, msg) => errors.push(`${name}:${lineNo}: ${msg}`);
  const finish = () => {
    if (q) questions.push(q);
    q = null;
  };

  lines.forEach((raw, i) => {
    const lineNo = i + 1;
    const line = raw.trim();
    if (line.startsWith('//')) return;
    if (line.startsWith('### ')) {
      finish();
      q = { id: line.slice(4).trim(), file: name, line: lineNo, meta: {}, question: '', explanation: '',
        options: [], items: [], pairs: [], tf: null };
      state = 'meta';
      return;
    }
    if (state === 'file') {
      const m = line.match(/^@(\w+):\s*(.*)$/);
      if (m) {
        if (META_KEYS.includes(m[1].toLowerCase())) defaults[m[1].toLowerCase()] = m[2].trim();
        else fail(lineNo, `ukendt fil-standard "@${m[1]}"`);
      }
      return;
    }
    if (!line) return;
    if (line.startsWith('Q:')) {
      q.question = line.slice(2).trim();
      state = 'question';
      return;
    }
    // Sand/falsk: "A: sand" eller "A: falsk".
    if (line.startsWith('A:')) {
      q.tf = line.slice(2).trim().toLowerCase();
      state = 'answers';
      return;
    }
    if (line.startsWith('E:')) {
      q.explanation = line.slice(2).trim();
      state = 'explanation';
      return;
    }
    if (state === 'explanation') {
      q.explanation += ' ' + line;
      return;
    }
    if (state === 'meta') {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (m && META_KEYS.includes(m[1].toLowerCase())) {
        q.meta[m[1].toLowerCase()] = m[2].trim();
      } else {
        fail(lineNo, `${q.id}: ukendt linje før "Q:": "${line}"`);
      }
      return;
    }
    let m;
    if ((m = line.match(/^- \[( |x|X)\]\s+(.+)$/))) {
      q.options.push({ text: m[2].trim(), correct: m[1] !== ' ' });
      state = 'answers';
      return;
    }
    if ((m = line.match(/^\d+[.)]\s+(.+)$/))) {
      q.items.push(m[1].trim());
      state = 'answers';
      return;
    }
    if ((m = line.match(/^- (.+?)\s+=>\s+(.+)$/))) {
      q.pairs.push({ left: m[1].trim(), right: m[2].trim() });
      state = 'answers';
      return;
    }
    if (state === 'question') {
      q.question += '\n' + line;
      return;
    }
    fail(lineNo, `${q.id}: kan ikke tolke linjen: "${line}"`);
  });
  finish();
  return { name, defaults, questions };
}

// ---------- Hjælpefunktioner ----------

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(list, seed) {
  const out = list.slice();
  const rand = rng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const norm = (text) => text.toLowerCase().replace(/\s+/g, ' ').trim();
const words = (text) => norm(text).match(/[a-zæøå0-9]+/g) || [];
const hasWord = (text, list) => {
  const t = ' ' + norm(text).replace(/[^a-zæøå0-9. ]/g, ' ') + ' ';
  return list.some((w) => t.includes(' ' + w + ' '));
};
const contentWords = (text) => new Set(words(text).filter((w) => w.length >= 5 && !STOPWORDS.has(w)));
const mean = (list) => (list.length ? list.reduce((s, v) => s + v, 0) / list.length : 0);
const pct = (v) => `${(v * 100).toFixed(1)} %`;

// Visningsnavn for spørgsmålets kilde. Eksamensspørgsmål vises kun med deres emnekategori.
function sourceLabel(scope, ref, area) {
  if (scope === 'module' && MODULE_BY_ID.has(ref)) {
    const m = MODULE_BY_ID.get(ref);
    return `Modul ${m.no} · ${m.title}`;
  }
  if (scope === 'book' && CHAPTER_BY_ID.has(ref)) {
    const c = CHAPTER_BY_ID.get(ref);
    return `Bogen kap. ${c.no} · ${c.title}`;
  }
  if (scope === 'case' && CASE_BY_ID.has(ref)) return `Case · ${CASE_BY_ID.get(ref).title}`;
  return area.name;
}

// ---------- Byg og valider hvert spørgsmål ----------

function buildQuestion(raw, defaults) {
  const meta = { ...defaults, ...raw.meta };
  const where = `${raw.file}:${raw.line} (${raw.id})`;
  const err = (msg) => errors.push(`${where}: ${msg}`);
  const type = (meta.type || 'single').toLowerCase();

  if (!/^[a-z0-9][a-z0-9-]*$/.test(raw.id)) err('id må kun indeholde små bogstaver, tal og bindestreg');
  if (!TYPES.includes(type)) err(`ukendt type "${type}"`);
  if (!meta.area || !AREA_BY_ID.has(meta.area)) err(`ukendt eller manglende area "${meta.area}"`);
  if (!raw.question) err('mangler spørgsmålstekst (Q:)');
  if (raw.explanation.length < 25) err('mangler en forklaring (E:) på mindst 25 tegn');
  const level = Number(meta.level || 2);
  if (![1, 2, 3].includes(level)) err('level skal være 1, 2 eller 3');

  const area = AREA_BY_ID.get(meta.area) || { name: meta.area };
  const scope = (meta.scope || 'exam').toLowerCase();
  let ref = meta.ref ? meta.ref.toUpperCase() : null;
  if (!SCOPES.includes(scope)) err(`ukendt scope "${scope}" (brug ${SCOPES.join(', ')})`);
  if (scope === 'module') {
    ref = ref || area.module || null;
    if (!MODULE_BY_ID.has(ref)) err(`scope module kræver ref ${MODULES.map((m) => m.id).join(', ')} (fik "${ref}")`);
  } else if (scope === 'book') {
    ref = ref || area.chapter || null;
    if (!CHAPTER_BY_ID.has(ref)) err(`scope book kræver ref K1–K7 (fik "${ref}")`);
  } else if (scope === 'case') {
    ref = (meta.ref || 'hvedebro').toLowerCase();
    if (!CASE_BY_ID.has(ref)) err(`ukendt case "${ref}"`);
  } else if (meta.ref) {
    err('ref bruges kun sammen med scope module, book eller case');
  }

  const out = {
    id: raw.id,
    type: type === 'sort' || type === 'match' || type === 'tf' ? type : 'mcq',
    area: meta.area,
    scope,
    ref: scope === 'exam' ? null : ref,
    topic: meta.topic || '',
    level,
    source: sourceLabel(scope, ref, area),
    question: raw.question,
    explanation: raw.explanation,
  };
  if (meta.tags) out.tags = meta.tags.split(',').map((t) => t.trim()).filter(Boolean);

  const allText = [raw.question, ...raw.options.map((o) => o.text), ...raw.items,
    ...raw.pairs.map((p) => `${p.left} ${p.right}`)].join(' ');
  for (const phrase of BANNED_PHRASES) {
    if (norm(allText).includes(phrase)) err(`forbudt formulering "${phrase}"`);
  }
  if (scope === 'exam' && SOURCE_REFERENCE.test(allText)) {
    const hit = allText.match(SOURCE_REFERENCE)[0];
    warnings.push({ code: 'KILDE', id: raw.id, where,
      msg: `eksamensspørgsmål henviser til "${hit}" – omskriv det generelt eller giv det scope module/book/case` });
  }

  if (type !== 'tf' && raw.tf !== null) err('"A:" bruges kun i sand/falsk-spørgsmål (type: tf)');
  if (type === 'tf') {
    if (raw.options.length || raw.items.length || raw.pairs.length) err('sand/falsk-spørgsmål har kun et udsagn (Q:) og "A: sand" eller "A: falsk"');
    if (raw.tf !== 'sand' && raw.tf !== 'falsk') err('sand/falsk-spørgsmål skal have "A: sand" eller "A: falsk"');
    if (/\?\s*$/.test(raw.question)) err('sand/falsk-spørgsmål skal være et udsagn, ikke et spørgsmål');
    // Svarmulighederne står altid i samme rækkefølge: Sand, Falsk.
    out.options = TF_OPTIONS.slice();
    out.correct = [raw.tf === 'falsk' ? 1 : 0];
  } else if (type === 'single' || type === 'multi') {
    if (raw.items.length || raw.pairs.length) err('MC-spørgsmål må kun have "- [x]/- [ ]" svarmuligheder');
    if (raw.options.length < 3) err('MC-spørgsmål skal have mindst 3 svarmuligheder');
    const nCorrect = raw.options.filter((o) => o.correct).length;
    if (type === 'single' && nCorrect !== 1) err(`single skal have præcis 1 rigtigt svar (har ${nCorrect})`);
    if (type === 'multi' && (nCorrect < 2 || nCorrect === raw.options.length)) {
      err(`multi skal have mindst 2 rigtige og mindst 1 forkert svar (har ${nCorrect}/${raw.options.length})`);
    }
    const seen = new Set();
    for (const o of raw.options) {
      if (seen.has(norm(o.text))) err(`dublet-svarmulighed "${o.text}"`);
      seen.add(norm(o.text));
      if (/^[A-ZÆØÅ][.)]\s/.test(o.text)) err(`svarmulighed må ikke starte med bogstav-label: "${o.text}"`);
    }
    // Svarmulighederne blandes stabilt (seed = id), så rigtigt svar ikke ligger fast et bestemt sted.
    const shuffled = seededShuffle(raw.options, hashString(raw.id));
    out.multi = type === 'multi';
    out.options = shuffled.map((o) => o.text);
    out.correct = shuffled.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
    checkGuessability(out, where);
  } else if (type === 'sort') {
    if (raw.options.length || raw.pairs.length) err('sort-spørgsmål må kun have nummererede elementer');
    if (raw.items.length < 3) err('sort skal have mindst 3 elementer');
    if (new Set(raw.items.map(norm)).size !== raw.items.length) err('sort har dublet-elementer');
    out.items = raw.items;
  } else if (type === 'match') {
    if (raw.options.length || raw.items.length) err('match-spørgsmål må kun have "- venstre => højre" par');
    if (raw.pairs.length < 3) err('match skal have mindst 3 par');
    if (new Set(raw.pairs.map((p) => norm(p.left))).size !== raw.pairs.length) err('match har dublet i venstre side');
    if (new Set(raw.pairs.map((p) => norm(p.right))).size !== raw.pairs.length) err('match har dublet i højre side');
    out.pairs = raw.pairs;
  }
  return out;
}

// Advarsler for svarmuligheder, der kan gættes ud fra form frem for indhold.
function checkGuessability(q, where) {
  const warn = (code, msg) => warnings.push({ code, id: q.id, where, msg });
  const lens = q.options.map((o) => o.length);
  const correctSet = new Set(q.correct);
  const correctLens = lens.filter((_, i) => correctSet.has(i));
  const wrongLens = lens.filter((_, i) => !correctSet.has(i));

  if (!q.multi) {
    const c = lens[q.correct[0]];
    const others = wrongLens.slice().sort((a, b) => b - a);
    const longestOther = others[0];
    const shortestOther = others[others.length - 1];
    if (c > longestOther && c > longestOther * 1.12 && c - longestOther >= 8) {
      warn('LÆNGSTE', `rigtigt svar er tydeligt længst (${c} vs. ${longestOther} tegn)`);
    }
    if (c < shortestOther && c < shortestOther * 0.8 && shortestOther - c >= 8) {
      warn('KORTESTE', `rigtigt svar er tydeligt kortest (${c} vs. ${shortestOther} tegn)`);
    }
  } else {
    const mc = mean(correctLens);
    const mw = mean(wrongLens);
    if ((mc > mw * 1.25 || mc < mw * 0.8) && Math.abs(mc - mw) >= 8) {
      warn('MULTI-LÆNGDE', `rigtige svar har gns. ${mc.toFixed(0)} tegn, forkerte ${mw.toFixed(0)} tegn`);
    }
  }
  const max = Math.max(...lens);
  const min = Math.min(...lens);
  if (max > min * 2 && max - min >= 25) warn('SPREDNING', `meget forskellige længder (${min}–${max} tegn)`);

  const absCorrect = q.options.filter((o, i) => correctSet.has(i) && hasWord(o, ABSOLUTE_WORDS)).length;
  const absWrong = q.options.filter((o, i) => !correctSet.has(i) && hasWord(o, ABSOLUTE_WORDS)).length;
  if (absWrong >= 2 && absCorrect === 0) warn('ABSOLUT', `${absWrong} forkerte svar bruger "altid/aldrig/kun…", det rigtige gør ikke`);

  const hedgeCorrect = q.options.filter((o, i) => correctSet.has(i) && hasWord(o, HEDGE_WORDS)).length;
  const hedgeWrong = q.options.filter((o, i) => !correctSet.has(i) && hasWord(o, HEDGE_WORDS)).length;
  if (hedgeCorrect > 0 && hedgeWrong === 0 && !q.multi) warn('FORBEHOLD', 'kun det rigtige svar har "typisk/ofte/primært…"');
}

// ---------- Gætte-strategier (hvor godt kan man score uden at kunne stoffet?) ----------

function strategyScores(list) {
  const singles = list.filter((q) => q.type === 'mcq' && !q.multi && q.options.length >= 2);
  const credit = (q, pick) => (pick.includes(q.correct[0]) ? 1 / pick.length : 0);
  const argBest = (values, better) => {
    const best = values.reduce((b, v) => (better(v, b) ? v : b), values[0]);
    return values.map((v, i) => (v === best ? i : -1)).filter((i) => i >= 0);
  };
  const res = { n: singles.length, chance: 0, longest: 0, shortest: 0, overlap: 0, noAbsolute: 0, correctLongestShare: 0,
    rank: [0, 0, 0, 0], n4: 0 };
  for (const q of singles) {
    const lens = q.options.map((o) => o.length);
    const stem = contentWords(q.question);
    const overlap = q.options.map((o) => [...contentWords(o)].filter((w) => stem.has(w)).length);
    const noAbs = q.options.map((o, i) => (hasWord(o, ABSOLUTE_WORDS) ? -1 : i)).filter((i) => i >= 0);
    res.chance += 1 / q.options.length;
    res.longest += credit(q, argBest(lens, (a, b) => a > b));
    res.shortest += credit(q, argBest(lens, (a, b) => a < b));
    res.overlap += credit(q, argBest(overlap, (a, b) => a > b));
    res.noAbsolute += credit(q, noAbs.length ? noAbs : q.options.map((_, i) => i));
    if (lens[q.correct[0]] === Math.max(...lens)) res.correctLongestShare += 1;
    if (lens.length === 4) {
      // Strategi "vælg altid det r'te længste svar": ved lige lange svar deles pointet.
      const c = lens[q.correct[0]];
      const from = lens.filter((l) => l > c).length;
      const to = lens.filter((l) => l >= c).length;
      for (let r = from; r < to; r++) res.rank[r] += 1 / (to - from);
      res.n4 += 1;
    }
  }
  for (const key of ['chance', 'longest', 'shortest', 'overlap', 'noAbsolute', 'correctLongestShare']) {
    res[key] = singles.length ? res[key] / singles.length : 0;
  }
  res.rank = res.rank.map((v) => (res.n4 ? v / res.n4 : 0));
  res.bestRank = Math.max(...res.rank);
  return res;
}

function loadOldBank(file) {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, { timeout: 2000 });
  const bank = (context.window.EXAM_BANK && context.window.EXAM_BANK.bank) || [];
  return bank
    .filter((q) => q.type !== 'sort' && Array.isArray(q.options))
    .map((q) => ({
      type: 'mcq',
      multi: Boolean(q.multi),
      question: String(q.question || ''),
      options: q.options.map((o) => String(o).replace(/^\s*[A-ZÆØÅ]\.\s*/u, '').trim()),
      correct: q.correct,
    }));
}

// ---------- Rapport ----------

function writeReport(bank, scores, examScores, oldScores) {
  const L = [];
  const count = (pred) => bank.filter(pred).length;
  const exam = (q) => q.scope === 'exam';
  L.push('# Valideringsrapport – spørgsmålsdatabase', '');
  L.push(`Genereret: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`, '');
  L.push(`**${bank.length} spørgsmål** · ${count(exam)} i eksamenspuljen · ${errors.length} fejl · ${warnings.length} advarsler`, '');

  L.push('## Eksamenspuljen (generelle spørgsmål)', '');
  L.push('| Kategori | Enkelt-svar | Flere svar | Sortering | Par | Sand/falsk | I alt |', '|---|---:|---:|---:|---:|---:|---:|');
  for (const a of AREAS) {
    const inArea = (q) => exam(q) && q.area === a.id;
    if (!count(inArea)) continue;
    L.push(`| ${a.name} | ${count((q) => inArea(q) && q.type === 'mcq' && !q.multi)} | ` +
      `${count((q) => inArea(q) && q.multi)} | ${count((q) => inArea(q) && q.type === 'sort')} | ` +
      `${count((q) => inArea(q) && q.type === 'match')} | ${count((q) => inArea(q) && q.type === 'tf')} | ${count(inArea)} |`);
  }
  L.push(`| **I alt** | ${count((q) => exam(q) && q.type === 'mcq' && !q.multi)} | ${count((q) => exam(q) && q.multi)} | ` +
    `${count((q) => exam(q) && q.type === 'sort')} | ${count((q) => exam(q) && q.type === 'match')} | ` +
    `${count((q) => exam(q) && q.type === 'tf')} | ${count(exam)} |`, '');

  L.push('## Kildespecifikke spørgsmål (moduler, bogen og casen)', '');
  L.push('| Kilde | Spørgsmål |', '|---|---:|');
  for (const m of MODULES) L.push(`| Modul ${m.no} · ${m.title} | ${count((q) => q.scope === 'module' && q.ref === m.id)} |`);
  for (const c of CHAPTERS) L.push(`| Bogen kap. ${c.no} · ${c.title} | ${count((q) => q.scope === 'book' && q.ref === c.id)} |`);
  for (const c of CASES) L.push(`| Case · ${c.title} | ${count((q) => q.scope === 'case' && q.ref === c.id)} |`);
  L.push('');
  L.push(`Niveauer i hele banken: 1 (begreber) = ${count((q) => q.level === 1)}, 2 (forståelse) = ${count((q) => q.level === 2)}, ` +
    `3 (anvendelse/case/beregning) = ${count((q) => q.level === 3)}`, '');

  L.push('## Kan svarene gættes uden at kunne stoffet?', '');
  L.push('Forventet score på enkelt-svar-spørgsmål, hvis man bruger en "testteknik" i stedet for viden. ' +
    'Ideelt ligger alle strategier tæt på ren tilfældighed.', '');
  const cols = [['Eksamenspuljen', examScores], ['Hele banken', scores]].concat(oldScores ? [['Gammelt site', oldScores]] : []);
  L.push(`| Strategi | ${cols.map((c) => c[0]).join(' | ')} |`, `|---|${cols.map(() => '---:').join('|')}|`);
  const row = (label, key) => L.push(`| ${label} | ${cols.map((c) => pct(c[1][key])).join(' | ')} |`);
  row('Ren tilfældighed (gæt)', 'chance');
  row('Vælg altid det længste svar', 'longest');
  row('Vælg altid det korteste svar', 'shortest');
  row('Vælg svaret med flest ord fra spørgsmålet', 'overlap');
  row('Undgå svar med "altid/aldrig/kun…"', 'noAbsolute');
  row('Bedste faste længde-rang (længst/næstlængst/…/kortest)', 'bestRank');
  row('Andel hvor rigtigt svar er (delt) længst', 'correctLongestShare');
  L.push('', `Grundlag: ${cols.map((c) => `${c[0].toLowerCase()} ${c[1].n}`).join(', ')} enkelt-svar-spørgsmål.`, '');
  L.push('Hvor ofte det rigtige svar har en given længde-rang (kun spørgsmål med 4 svarmuligheder; ideelt 25 % hver):', '');
  L.push(`| Rang | ${cols.map((c) => c[0]).join(' | ')} |`, `|---|${cols.map(() => '---:').join('|')}|`);
  ['Længst', 'Næstlængst', 'Tredjelængst', 'Kortest'].forEach((label, r) =>
    L.push(`| ${label} | ${cols.map((c) => pct(c[1].rank[r])).join(' | ')} |`));
  L.push('');

  L.push('## Fejl', '');
  L.push(errors.length ? errors.map((e) => `- ${e}`).join('\n') : 'Ingen.', '');
  L.push('## Advarsler', '');
  if (!warnings.length) L.push('Ingen.');
  for (const w of warnings) L.push(`- **${w.code}** ${w.where}: ${w.msg}`);
  L.push('');
  fs.writeFileSync(REPORT_FILE, L.join('\n'), 'utf8');
}

// ---------- Main ----------

function main() {
  const files = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith('.md')).sort();
  const bank = [];
  for (const f of files) {
    const parsed = parseFile(path.join(SRC_DIR, f));
    for (const raw of parsed.questions) bank.push(buildQuestion(raw, parsed.defaults));
  }

  const ids = new Map();
  const stems = new Map();
  for (const q of bank) {
    if (ids.has(q.id)) errors.push(`dublet-id "${q.id}"`);
    ids.set(q.id, q);
    const key = norm(q.question);
    if (stems.has(key)) errors.push(`samme spørgsmålstekst i "${stems.get(key)}" og "${q.id}"`);
    stems.set(key, q.id);
  }

  const examPool = bank.filter((q) => q.scope === 'exam');
  const scores = strategyScores(bank);
  const examScores = strategyScores(examPool);
  let oldScores = null;
  if (COMPARE_FILE) oldScores = strategyScores(loadOldBank(COMPARE_FILE));

  if (!CHECK_ONLY && !errors.length) {
    const data = {
      version: new Date().toISOString().slice(0, 10),
      count: bank.length,
      areas: AREAS.map(({ id, name }) => ({ id, name })),
      modules: MODULES,
      chapters: CHAPTERS,
      cases: CASES,
      questions: bank,
    };
    fs.mkdirSync(DIST_DIR, { recursive: true });
    fs.writeFileSync(path.join(DIST_DIR, 'questions.json'), JSON.stringify(data, null, 2), 'utf8');
    fs.mkdirSync(path.dirname(SITE_DATA_FILE), { recursive: true });
    fs.writeFileSync(SITE_DATA_FILE, JSON.stringify(data), 'utf8');
    writeReport(bank, scores, examScores, oldScores);
  }

  const byCode = warnings.reduce((m, w) => ((m[w.code] = (m[w.code] || 0) + 1), m), {});
  console.log(`${bank.length} spørgsmål fra ${files.length} filer (${examPool.length} i eksamenspuljen) · ` +
    `${errors.length} fejl · ${warnings.length} advarsler`, Object.keys(byCode).length ? JSON.stringify(byCode) : '');
  const summary = (s) => `tilfældighed ${pct(s.chance)}, længste ${pct(s.longest)}, korteste ${pct(s.shortest)}, ` +
    `ord-overlap ${pct(s.overlap)}, undgå-absolutte ${pct(s.noAbsolute)}, længde-rang 1-4: ${s.rank.map(pct).join(' / ')}`;
  console.log(`Gætte-test, eksamenspuljen (n=${examScores.n}): ${summary(examScores)}`);
  console.log(`Gætte-test, hele banken (n=${scores.n}): ${summary(scores)}`);
  if (oldScores) console.log(`Gammelt site (n=${oldScores.n}): ${summary(oldScores)}`);
  // Sand/falsk: fordelingen bør være tæt på 50/50, og ord som "altid/aldrig/kun" må ikke afsløre svaret.
  const tf = examPool.filter((q) => q.type === 'tf');
  if (tf.length) {
    const share = (list) => (list.length ? list.filter((q) => q.correct[0] === 0).length / list.length : 0);
    const absolute = tf.filter((q) => hasWord(q.question, ABSOLUTE_WORDS));
    console.log(`Sand/falsk i eksamenspuljen: ${tf.length} udsagn, ${pct(share(tf))} sande · ` +
      `med "altid/aldrig/kun…": ${absolute.length} udsagn, ${pct(share(absolute))} sande`);
  }
  if (errors.length) {
    console.log('\nFEJL:\n' + errors.map((e) => '  ' + e).join('\n'));
    if (!CHECK_ONLY) console.log('Der er ikke skrevet nogen filer, fordi der er fejl.');
    process.exitCode = 1;
  }
  if (args.includes('--verbose')) for (const w of warnings) console.log(`  ${w.code} ${w.where}: ${w.msg}`);
  if (args.includes('--lengths')) printLengthRanks(args.includes('--exam') ? examPool : bank);
}

// Viser hvor det rigtige svar ligger i længde-rækkefølgen (1 = længst). Målet er en jævn fordeling.
function printLengthRanks(bank) {
  const singles = bank.filter((q) => q.type === 'mcq' && !q.multi);
  const dist = {};
  for (const q of singles) {
    const lens = q.options.map((o) => o.length);
    const c = lens[q.correct[0]];
    const rank = 1 + lens.filter((l) => l > c).length;
    const tiedLongest = rank === 1 && lens.filter((l) => l === c).length > 1;
    const key = rank === 1 ? (tiedLongest ? '1 (delt)' : '1') : rank === lens.length ? `${rank} (kortest)` : String(rank);
    dist[key] = (dist[key] || 0) + 1;
    const others = lens.filter((_, i) => i !== q.correct[0]).sort((a, b) => b - a);
    console.log(`  rang ${String(rank).padEnd(2)} ${q.id.padEnd(10)} rigtigt ${String(c).padStart(3)} · andre ${others.join('/')}`);
  }
  console.log('Fordeling af det rigtige svars længde-rang:', JSON.stringify(dist));
}

main();

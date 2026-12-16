// Indlæser spørgsmålsbanken og vælger spørgsmål til eksamen og træning.
import { shuffle } from './util.js';

export const TYPE_LABELS = {
  single: 'Ét rigtigt svar',
  multi: 'Flere rigtige svar',
  sort: 'Sortering',
  match: 'Par',
  tf: 'Sand/falsk',
};

// Eksamensformatet: multiple choice i forskellige varianter (ét svar, flere svar) plus sorterings-, par- og
// sand/falsk-opgaver, på tid. Den store eksamen svarer til den rigtige eksamen på 2 timer.
// Paropgaverne fylder det samme i eksamen som i eksamenspuljen (ca. 9 %). Sand/falsk fylder det samme som par.
export const EXAM_FORMATS = [
  {
    id: 'stor',
    title: 'Stor eksamen – 130 spørgsmål',
    description: 'Som den rigtige eksamen: 2 timer med multiple choice i forskellige varianter – ét rigtigt svar, flere rigtige svar, sortering, par og sand/falsk.',
    total: 130,
    sortShare: 18 / 130,
    matchShare: 12 / 130,
    tfShare: 12 / 130,
    seconds: 2 * 60 * 60,
  },
  {
    id: 'kort',
    title: 'Kort eksamen – 50 spørgsmål',
    description: 'Samme blanding af spørgsmålstyper og emner, men kortere: 45 minutter.',
    total: 50,
    sortShare: 18 / 130,
    matchShare: 12 / 130,
    tfShare: 12 / 130,
    seconds: 45 * 60,
  },
];
export const EXTRA_TIME_SECONDS = 30 * 60;

export const typeOf = (q) => (q.type === 'mcq' ? (q.multi ? 'multi' : 'single') : q.type);

export async function loadBank() {
  const response = await fetch('data/questions.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Kunne ikke hente spørgsmålene (${response.status}).`);
  const data = await response.json();
  const byId = new Map(data.questions.map((q) => [q.id, q]));
  const areaById = new Map(data.areas.map((a) => [a.id, a]));
  const examPool = data.questions.filter((q) => q.scope === 'exam');
  // Kategorier i eksamenspuljen (casen har sin egen sektion under Moduler).
  const categories = data.areas.filter((a) => examPool.some((q) => q.area === a.id));
  return {
    version: data.version,
    questions: data.questions,
    byId,
    areaById,
    modules: data.modules,
    chapters: data.chapters,
    cases: data.cases,
    examPool,
    categories,
    areaName: (id) => (areaById.get(id) || { name: id }).name,
  };
}

// Fordeler n spørgsmål på kategorierne i forhold til hvor mange spørgsmål hver kategori har, og
// trækker tilfældigt inden for hver kategori. Hver kategori får den hele del af sin andel; de
// resterende pladser lodtrækkes med resten som vægt. Så kan også små kategorier komme med, når n
// er lille (fx 12 paropgaver), og i gennemsnit passer fordelingen stadig med andelene.
function balancedPick(list, n) {
  if (n <= 0 || !list.length) return [];
  if (n >= list.length) return shuffle(list);
  const groups = new Map();
  for (const q of list) {
    if (!groups.has(q.area)) groups.set(q.area, []);
    groups.get(q.area).push(q);
  }
  const quotas = [...groups.values()].map((qs) => {
    const exact = (n * qs.length) / list.length;
    return { qs, weight: exact - Math.floor(exact), n: Math.min(qs.length, Math.floor(exact)) };
  });
  let rest = n - quotas.reduce((s, x) => s + x.n, 0);
  const candidates = quotas.filter((x) => x.n < x.qs.length && x.weight > 0);
  while (rest > 0 && candidates.length) {
    let r = Math.random() * candidates.reduce((s, x) => s + x.weight, 0);
    let k = 0;
    while (k < candidates.length - 1 && (r -= candidates[k].weight) > 0) k += 1;
    const [x] = candidates.splice(k, 1);
    x.n += 1;
    rest -= 1;
  }
  // Sikkerhedsnet mod afrundingsfejl: fyld op fra kategorier, der stadig har spørgsmål tilbage.
  for (const x of shuffle(quotas)) {
    if (rest <= 0) break;
    if (x.n < x.qs.length) { x.n += 1; rest -= 1; }
  }
  return quotas.flatMap((x) => shuffle(x.qs).slice(0, x.n));
}

export function pickExam(bank, format) {
  const ofType = (type) => bank.examPool.filter((q) => q.type === type);
  const mcq = ofType('mcq');
  const sort = ofType('sort');
  const match = ofType('match');
  const tf = ofType('tf');
  const nSort = Math.min(sort.length, Math.round(format.total * format.sortShare));
  const nMatch = Math.min(match.length, Math.round(format.total * (format.matchShare || 0)));
  const nTf = Math.min(tf.length, Math.round(format.total * (format.tfShare || 0)));
  const nMcq = Math.min(mcq.length, format.total - nSort - nMatch - nTf);
  return shuffle([...balancedPick(mcq, nMcq), ...balancedPick(sort, nSort), ...balancedPick(match, nMatch),
    ...balancedPick(tf, nTf)]);
}

// Spørgsmål til et modul, et bogkapitel eller casen. Med "general" kommer også de generelle
// spørgsmål fra emnets kategorier med.
export function sourceQuestions(bank, kind, ref, includeGeneral = false) {
  const scope = { modul: 'module', bog: 'book', case: 'case' }[kind];
  const specific = bank.questions.filter((q) => q.scope === scope && q.ref === ref);
  if (!includeGeneral || kind === 'case') return specific;
  const source = (kind === 'modul' ? bank.modules : bank.chapters).find((s) => s.id === ref);
  const areas = new Set(source ? source.areas : []);
  return specific.concat(bank.examPool.filter((q) => areas.has(q.area)));
}

export function practiceFilter(bank, categoryIds, typeIds) {
  const cats = new Set(categoryIds);
  const types = new Set(typeIds);
  return bank.examPool.filter((q) => cats.has(q.area) && types.has(typeOf(q)));
}

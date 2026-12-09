// Opstart, navigation og styring af eksamens- og træningsforløb.
// Adressen har formen  #/<bruger-uuid>/<side>  – fx #/3f2a…/eksamen.
import { loadBank, EXAM_FORMATS, EXTRA_TIME_SECONDS, pickExam, sourceQuestions, practiceFilter } from './bank.js';
import { Store } from './store.js';
import { el, icon, shuffle, toast, confirmDialog, copyText, UUID_RE } from './util.js';
import { MAX_ANSWERS } from './progress.js';
import { createSession, restoreSession, snapshotSession, isAnswered, QuizView, renderResults, attemptPayload } from './quiz.js';
import { renderEksamen } from './views/eksamen.js';
import { renderTraening } from './views/traening.js';
import { renderModuler, renderBogen } from './views/kilder.js';
import { renderOverblik } from './views/overblik.js';
import { decryptTitle } from './fx.js';
import { introPending, playIntro } from './intro.js';

const TABS = [
  { id: 'eksamen', label: 'Eksamen', icon: 'timer', render: renderEksamen },
  { id: 'traening', label: 'Træning', icon: 'target', render: renderTraening },
  { id: 'moduler', label: 'Moduler', icon: 'layers', render: renderModuler },
  { id: 'bogen', label: 'Bogen', icon: 'book', render: renderBogen },
  { id: 'overblik', label: 'Overblik', icon: 'activity', render: renderOverblik },
];
const HOME_TAB = { eksamen: 'eksamen', traening: 'traening', modul: 'moduler', case: 'moduler', bog: 'bogen' };
const HOME_LABEL = { eksamen: 'Til eksamenssiden', traening: 'Til træning', modul: 'Til modulerne', case: 'Til modulerne', bog: 'Til bogen' };
const THEME_KEY = 'cyber-eksamen:tema';
const WELCOME_KEY = 'cyber-eksamen:velkommen';

const state = { bank: null, store: null, side: 'eksamen', quiz: null, welcome: false };
const mainEl = () => document.getElementById('main');

// ---------- Adresser ----------

function parseHash() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const first = (parts[0] || '').toLowerCase();
  const id = UUID_RE.test(first) ? first : null;
  const side = id ? parts[1] : parts[0];
  return { id, side: TABS.some((t) => t.id === side) ? side : null };
}

const hrefFor = (side) => `#/${state.store.id}/${side}`;
const personalLink = () => `${location.origin}${location.pathname}#/${state.store.id}`;

// ---------- Tema (lyst/mørkt) ----------

function currentTheme() {
  const set = document.documentElement.getAttribute('data-theme');
  return set || 'dark'; // mørkt tema er standard
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch { saved = null; }
  if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);
}

function syncThemeToggle(button) {
  const dark = currentTheme() === 'dark';
  button.querySelector('.tt-label').textContent = dark ? 'Lyst' : 'Mørkt';
  button.setAttribute('aria-label', dark ? 'Skift til lyst tema' : 'Skift til mørkt tema');
}

function themeToggle() {
  const button = el('button', { class: 'theme-toggle', type: 'button', attrs: { 'data-theme-toggle': true } },
    icon('moon'), icon('sun'), el('span', { class: 'tt-label' }));
  button.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignoreres */ }
    document.querySelectorAll('[data-theme-toggle]').forEach(syncThemeToggle);
  });
  syncThemeToggle(button);
  return button;
}

// ---------- Navigation ----------

function buildNav() {
  const nav = el('nav', { class: 'tabs', attrs: { 'aria-label': 'Hovedmenu' } },
    TABS.map((t) => el('a', { class: 'tab', href: hrefFor(t.id), dataset: { tab: t.id } }, icon(t.icon), el('span', { text: t.label }))));
  document.getElementById('navSlot').replaceChildren(nav);
}

function updateNav() {
  document.querySelectorAll('.tabs .tab').forEach((a) => {
    const active = a.dataset.tab === state.side;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
    a.href = hrefFor(a.dataset.tab);
  });
}

function context() {
  return {
    root: mainEl(),
    bank: state.bank,
    store: state.store,
    hrefFor,
    personalLink,
    start,
    pendingExam,
    resumeExam,
    discardExam,
    restart,
  };
}

function route() {
  updateNav();
  const tab = TABS.find((t) => t.id === state.side) || TABS[0];
  document.title = `${tab.label} · Cybersikkerhed eksamen`;
  tab.render(context());
  if (state.welcome) mainEl().prepend(welcomeCard());
}

async function onHashChange() {
  if (location.hash === '#main') { // "Spring til indhold"-linket
    history.replaceState(null, '', hrefFor(state.side));
    mainEl().focus();
    return;
  }
  const { id, side } = parseHash();
  if (id && id !== state.store.id) {
    location.reload(); // et andet brugerlink er indsat i adresselinjen
    return;
  }
  if (state.quiz) {
    // Gå ikke ud af en eksamen/træning ved et uheld (fx tilbage-knappen).
    const target = side || state.side;
    history.pushState(null, '', hrefFor(state.side));
    if (!(await confirmLeave())) return;
    leaveQuiz();
    state.side = target;
    history.replaceState(null, '', hrefFor(state.side));
    route();
    return;
  }
  state.side = side || 'eksamen';
  if (!id || !side) history.replaceState(null, '', hrefFor(state.side));
  route();
  window.scrollTo({ top: 0 });
  mainEl().focus({ preventScroll: true });
}

// ---------- Forløb ----------

function buildConfig(desc) {
  const { bank } = state;
  if (desc.kind === 'eksamen') {
    const format = EXAM_FORMATS.find((f) => f.id === desc.format) || EXAM_FORMATS[0];
    const extra = Boolean(desc.extra);
    return {
      descriptor: { kind: 'eksamen', format: format.id, extra },
      kind: 'eksamen',
      practice: false,
      title: format.title,
      questions: pickExam(bank, format),
      timeLimit: format.seconds + (extra ? EXTRA_TIME_SECONDS : 0),
      extraTime: extra,
    };
  }
  if (desc.kind === 'traening') {
    const list = practiceFilter(bank, desc.categories, desc.types);
    const count = desc.count ? Math.min(desc.count, list.length) : list.length;
    const title = desc.categories.length === 1 ? `Træning: ${bank.areaName(desc.categories[0])}` : 'Træning';
    return { descriptor: desc, kind: 'traening', practice: true, title, questions: shuffle(list).slice(0, Math.min(count, MAX_ANSWERS)) };
  }
  const list = sourceQuestions(bank, desc.kind, desc.ref, desc.general);
  let title;
  if (desc.kind === 'modul') {
    const m = bank.modules.find((x) => x.id === desc.ref);
    title = `Modul ${m.no}: ${m.title}`;
  } else if (desc.kind === 'bog') {
    const c = bank.chapters.find((x) => x.id === desc.ref);
    title = `Bogen kap. ${c.no}: ${c.title}`;
  } else {
    const c = bank.cases.find((x) => x.id === desc.ref);
    title = `Case: ${c.title}`;
  }
  return { descriptor: desc, kind: desc.kind, practice: true, title, kilde: desc.ref, questions: shuffle(list).slice(0, MAX_ANSWERS) };
}

function start(desc) {
  if (state.quiz) return;
  const config = buildConfig(desc);
  if (!config.questions.length) {
    toast('Der er ingen spørgsmål, der passer til dine valg.');
    return;
  }
  openQuiz(createSession(config));
}

function openQuiz(session) {
  state.welcome = false;
  document.body.classList.add('in-quiz');
  state.quiz = new QuizView({
    root: mainEl(),
    bank: state.bank,
    session,
    themeToggle,
    onSave: (s) => { if (!s.practice) state.store.saveSession(snapshotSession(s)); },
    onFinish: (outcome) => finishQuiz(outcome),
  });
  if (!session.practice) state.store.saveSession(snapshotSession(session));
  state.quiz.mount();
}

function leaveQuiz() {
  if (!state.quiz) return;
  state.quiz.destroy();
  state.quiz = null;
  document.body.classList.remove('in-quiz');
}

async function confirmLeave() {
  const exam = state.quiz && !state.quiz.session.practice;
  return confirmDialog(exam
    ? { title: 'Forlad eksamen?', text: 'Din besvarelse gemmes, og du kan fortsætte fra Eksamen-siden – men tiden løber videre.', ok: 'Forlad eksamen', cancel: 'Bliv' }
    : { title: 'Forlad træningen?', text: 'Dine svar i denne træning bliver ikke gemt.', ok: 'Forlad træningen', cancel: 'Bliv' });
}

async function finishQuiz(outcome) {
  const session = outcome.session;
  state.quiz = null;
  document.body.classList.remove('in-quiz');
  if (!session.practice) state.store.clearSession();
  state.side = HOME_TAB[session.kind] || 'eksamen';
  history.replaceState(null, '', hrefFor(state.side));
  updateNav();
  if (!outcome.items.length) {
    toast('Træningen er afsluttet uden besvarede spørgsmål.');
    route();
    return;
  }
  let saved = null;
  try {
    saved = (await state.store.addAttempt(attemptPayload(outcome))).saved;
  } catch (err) {
    saved = false;
    toast(`Resultatet kunne ikke gemmes: ${err.message}`, 'bad');
  }
  renderResults({
    root: mainEl(),
    bank: state.bank,
    outcome,
    saved,
    homeLabel: HOME_LABEL[session.kind] || 'Til forsiden',
    onRetry: () => start(session.descriptor),
    onHome: () => route(),
  });
}

// En eksamen, der blev afbrudt (fx ved genindlæsning), kan fortsættes.
function pendingExam() {
  const snap = restoreSession(state.store.loadSession(), state.bank);
  if (!snap) {
    state.store.clearSession();
    return null;
  }
  const questions = snap.ids.map((id) => state.bank.byId.get(id));
  const answered = questions.filter((q, i) => isAnswered(q, snap.answers[i], snap.touched[i])).length;
  return { session: snap, answered, total: questions.length, secondsLeft: Math.round((snap.deadline - Date.now()) / 1000) };
}

function resumeExam() {
  const pending = pendingExam();
  if (pending) openQuiz(pending.session);
}

async function discardExam() {
  const ok = await confirmDialog({ title: 'Kassér eksamen?', text: 'Dine svar i den igangværende eksamen slettes, og den tæller ikke med i dit overblik.', ok: 'Kassér', cancel: 'Fortryd', danger: true });
  if (!ok) return;
  state.store.clearSession();
  route();
}

// Efter "Slet mine data": start forfra med en ny bruger.
function restart() {
  history.replaceState(null, '', location.pathname);
  location.reload();
}

// ---------- Særlige sider ----------

function welcomeCard() {
  const url = personalLink();
  const server = state.store.server;
  const close = el('button', { class: server ? 'secondary' : 'primary', type: 'button', text: 'Luk', onclick: () => { state.welcome = false; card.remove(); } });
  const card = el('section', { class: 'card welcome-card', attrs: { role: 'region', 'aria-label': 'Velkommen' } },
    el('div', { class: 'label', text: 'Velkommen' }),
    server
      ? [el('h2', { text: 'Du har fået dit eget personlige link' }),
        el('p', {}, 'Dine resultater gemmes under linket i adresselinjen. ', el('strong', { text: 'Gem det som bogmærke' }),
          ', så kan du altid komme tilbage til din egen side – også fra en anden enhed. Du finder det igen under Overblik.')]
      : [el('h2', { text: 'Dine resultater gemmes i denne browser' }),
        el('p', {}, 'Siden kører uden server, så dine resultater og dit overblik ', el('strong', { text: 'gemmes kun i denne browser' }),
          ' på denne enhed. Brug den samme browser, når du vil fortsætte. Resultaterne forsvinder, hvis du rydder browserens data for siden.')],
    el('div', { class: 'actions' },
      server ? el('button', { class: 'primary', type: 'button', onclick: async () => {
        toast(await copyText(url) ? 'Linket er kopieret.' : 'Kunne ikke kopiere – kopiér adressen fra adresselinjen.');
      } }, icon('copy'), 'Kopiér mit link') : null,
      close));
  return card;
}

function renderMissing(id) {
  const last = Store.lastUserId();
  mainEl().replaceChildren(el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Ukendt link' }),
    el('h2', { text: 'Brugeren blev ikke fundet' }),
    el('p', { text: 'Linket peger på en bruger, som ikke findes på serveren. Måske er linket skrevet forkert, eller også er dataene slettet.' }),
    el('div', { class: 'actions' },
      last && last !== id ? el('a', { class: 'secondary button', href: `#/${last}/eksamen`, text: 'Gå til din seneste bruger' }) : null,
      el('button', { class: 'primary', type: 'button', text: 'Opret en ny bruger', onclick: async () => {
        try {
          await state.store.createNew();
          try { sessionStorage.setItem(WELCOME_KEY, state.store.id); } catch { /* ignoreres */ }
          history.replaceState(null, '', `#/${state.store.id}/eksamen`);
          location.reload();
        } catch (err) {
          toast(`Kunne ikke oprette en bruger: ${err.message}`, 'bad');
        }
      } }))));
}

function renderFatal(err) {
  mainEl().replaceChildren(el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Fejl' }),
    el('h2', { text: 'Siden kunne ikke starte' }),
    el('p', { text: err && err.message ? err.message : 'Ukendt fejl.' }),
    el('div', { class: 'actions' }, el('button', { class: 'primary', type: 'button', text: 'Prøv igen', onclick: () => location.reload() }))));
}

// ---------- Opstart ----------

function startApp(side) {
  state.side = side || 'eksamen';
  history.replaceState(null, '', hrefFor(state.side));
  buildNav();
  route();
}

// Velkomsten vises første gang, en bruger oprettes (også når det sker lige før en genindlæsning).
function shouldWelcome() {
  let flagged = null;
  try {
    flagged = sessionStorage.getItem(WELCOME_KEY);
    sessionStorage.removeItem(WELCOME_KEY);
  } catch { flagged = null; }
  return state.store.isNew || flagged === state.store.id;
}

async function main() {
  initTheme();
  const hero = document.getElementById('hero');
  if (introPending()) {
    // Intro'en spiller oven på siden, mens spørgsmålene hentes. Den slutter på sidens titel,
    // så titlen dekrypteres kun igen, hvis intro'en blev sprunget over.
    playIntro().then(({ completed }) => { if (!completed) decryptTitle(hero); });
  } else {
    decryptTitle(hero);
  }
  document.getElementById('replayIntro').addEventListener('click', () => { if (!state.quiz) playIntro(); });
  mainEl().replaceChildren(el('section', { class: 'card loading' }, el('p', { text: 'Henter spørgsmål …' })));
  try {
    state.bank = await loadBank();
    const { id, side } = parseHash();
    state.store = await Store.open(id, new Set(state.bank.questions.map((q) => q.id)));
    document.getElementById('heroToggle').replaceChildren(themeToggle());
    if (state.store.missing) {
      renderMissing(id);
      window.addEventListener('hashchange', () => location.reload(), { once: true });
      return;
    }
    state.welcome = shouldWelcome();
    startApp(side);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('beforeunload', (event) => {
      if (state.quiz && !state.quiz.session.practice) {
        event.preventDefault();
        event.returnValue = '';
      }
    });
  } catch (err) {
    renderFatal(err);
  }
}

main();

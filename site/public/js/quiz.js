// Selve spørgsmålsforløbet: eksamen på tid eller træning med "Tjek svar", og resultatsiden bagefter.
import { el, icon, shuffle, formatClock, formatDuration, confirmDialog, percent, plural } from './util.js';
import { typeOf, TYPE_LABELS } from './bank.js';
import { revealResults } from './fx.js';

const NOTES = {
  single: 'Et rigtigt svar',
  multi: 'Flere rigtige svar',
  sort: 'Træk i rigtig rækkefølge',
  match: 'Par hvert begreb med den rigtige beskrivelse',
  tf: 'Er udsagnet sandt eller falsk?',
};

// ---------- Forberedelse af spørgsmål ----------

function prepare(q) {
  const t = typeOf(q);
  if (t === 'single' || t === 'multi') return { id: q.id, order: shuffle(q.options.map((_, i) => i)) };
  if (t === 'tf') return { id: q.id, order: [0, 1] }; // altid Sand, Falsk
  if (t === 'sort') {
    let order = shuffle(q.items.map((_, i) => i));
    if (order.every((v, i) => v === i)) order = [...order.slice(1), order[0]]; // start aldrig i den rigtige rækkefølge
    return { id: q.id, order };
  }
  return { id: q.id, order: shuffle(q.pairs.map((_, i) => i)), left: shuffle(q.pairs.map((_, i) => i)) };
}

function initialAnswer(q, p) {
  const t = typeOf(q);
  if (t === 'sort') return p.order.slice();
  if (t === 'match') return q.pairs.map(() => -1);
  return [];
}

export function isAnswered(q, answer, touched) {
  const t = typeOf(q);
  if (t === 'sort') return Boolean(touched);
  if (t === 'match') return answer.every((v) => v !== -1);
  return answer.length > 0;
}

export function isCorrect(q, answer) {
  const t = typeOf(q);
  if (t === 'sort' || t === 'match') return answer.length === (t === 'sort' ? q.items.length : q.pairs.length) && answer.every((v, i) => v === i);
  const want = new Set(q.correct);
  return answer.length === want.size && answer.every((v) => want.has(v));
}

// ---------- Session ----------

export function createSession(config) {
  const prepared = config.questions.map(prepare);
  return {
    descriptor: config.descriptor,
    kind: config.kind,
    practice: config.practice,
    title: config.title,
    kilde: config.kilde || null,
    timeLimit: config.timeLimit || null,
    extraTime: Boolean(config.extraTime),
    started: new Date().toISOString(),
    deadline: config.timeLimit ? Date.now() + config.timeLimit * 1000 : null,
    ids: config.questions.map((q) => q.id),
    prepared,
    answers: config.questions.map((q, i) => initialAnswer(q, prepared[i])),
    touched: config.questions.map(() => false),
    checked: config.questions.map(() => false),
    index: 0,
  };
}

// Gemmes i browseren, så en eksamen kan fortsættes efter en genindlæsning.
export const snapshotSession = (s) => JSON.parse(JSON.stringify(s));

export function restoreSession(snap, bank) {
  if (!snap || !Array.isArray(snap.ids) || !snap.ids.length) return null;
  if (!snap.ids.every((id) => bank.byId.has(id))) return null; // banken er ændret siden
  const lengthsOk = snap.ids.every((id, i) => {
    const q = bank.byId.get(id);
    const p = snap.prepared && snap.prepared[i];
    const n = q.options ? q.options.length : q.items ? q.items.length : q.pairs.length;
    return p && Array.isArray(p.order) && p.order.length === n && Array.isArray(snap.answers[i]);
  });
  return lengthsOk ? snap : null;
}

export function sessionQuestions(session, bank) {
  return session.ids.map((id) => bank.byId.get(id));
}

// ---------- Visning af forløbet ----------

export class QuizView {
  constructor({ root, bank, session, onSave, onFinish, onLeave, themeToggle }) {
    this.root = root;
    this.bank = bank;
    this.session = session;
    this.questions = sessionQuestions(session, bank);
    this.onSave = onSave || (() => {});
    this.onFinish = onFinish;
    this.onLeave = onLeave;
    this.themeToggle = themeToggle;
    this.timerId = null;
    this.finished = false;
    this.onVisibility = () => this.updateTimer();
  }

  get total() { return this.questions.length; }

  mount() {
    const s = this.session;
    this.timerEl = el('div', { class: 'timer', attrs: { role: 'timer', 'aria-live': 'off' } });
    this.titleEl = el('div', { class: 'top-title' });
    this.progressFill = el('div', { class: 'progress-fill' });
    const topbar = el('div', { class: 'topbar' },
      el('div', { class: 'topbar-text' },
        el('div', { class: 'label', text: s.practice && !s.title.startsWith('Træning') ? `Træning · ${s.title}` : s.title }),
        this.titleEl),
      this.themeToggle(),
      this.timerEl,
      el('div', { class: 'progress-wrap' }, el('div', { class: 'progress-track' }, this.progressFill)));

    this.sourceEl = el('span', { class: 'question-source' });
    this.noteEl = el('span', { class: 'multi-note' });
    this.questionEl = el('h2', { class: 'question-text', id: 'questionText', attrs: { tabindex: '-1' } });
    this.optionsEl = el('div', { class: 'answer-area' });
    this.feedbackEl = el('div', { class: 'practice-feedback', hidden: true, attrs: { 'aria-live': 'polite' } });
    this.prevBtn = el('button', { class: 'secondary', type: 'button', text: 'Forrige', onclick: () => this.go(this.session.index - 1) });
    this.nextBtn = el('button', { class: 'secondary', type: 'button', text: 'Næste', onclick: () => this.go(this.session.index + 1) });
    this.checkBtn = el('button', { class: 'primary', type: 'button', text: 'Tjek svar', onclick: () => this.check() });
    this.submitBtn = el('button', { class: s.practice ? 'secondary' : 'primary', type: 'button', onclick: () => this.requestSubmit() },
      s.practice ? null : icon('lock'), s.practice ? 'Afslut og se resultat' : 'Aflever eksamen');

    this.answeredEl = el('strong', { text: '0' });
    this.missingEl = el('strong', { text: '0' });
    this.overviewEl = el('div', { class: 'overview', attrs: { 'aria-label': 'Gå til spørgsmål' } });
    this.overviewEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-index]');
      if (btn) this.go(Number(btn.dataset.index));
    });

    const sideTitle = s.practice ? 'Oversigt' : 'Oversigt';
    this.root.replaceChildren(el('section', { class: 'exam' },
      topbar,
      el('div', { class: 'exam-layout' },
        el('section', { class: 'exam-panel question-card' },
          el('div', { class: 'question-meta' }, this.sourceEl, this.noteEl),
          this.questionEl,
          this.optionsEl,
          this.feedbackEl,
          el('div', { class: 'nav-row' }, this.prevBtn, s.practice ? this.checkBtn : null, el('span', { class: 'spacer' }), this.nextBtn, this.submitBtn)),
        el('aside', { class: 'card side' },
          el('h3', { text: sideTitle }),
          el('div', { class: 'counts' },
            el('div', { class: 'count' }, this.answeredEl, el('span', { text: 'Besvaret' })),
            el('div', { class: 'count' }, this.missingEl, el('span', { text: 'Mangler' }))),
          this.overviewEl,
          s.practice ? el('p', { class: 'side-note', text: 'Grøn = rigtigt, rød = forkert, når du har tjekket svaret.' })
            : el('p', { class: 'side-note', text: 'Du kan gå frem og tilbage mellem spørgsmålene, indtil du afleverer.' })))));

    this.render();
    if (s.deadline) {
      this.updateTimer();
      this.timerId = setInterval(() => this.updateTimer(), 1000);
      document.addEventListener('visibilitychange', this.onVisibility);
    } else {
      this.timerEl.textContent = 'Træning';
      this.timerEl.classList.add('practice');
    }
    window.scrollTo({ top: 0 });
  }

  destroy() {
    clearInterval(this.timerId);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  // ----- Navigation og rendering -----

  go(index) {
    if (index < 0 || index >= this.total) return;
    this.session.index = index;
    this.render();
    this.questionEl.focus({ preventScroll: true });
    this.save();
  }

  render() {
    const s = this.session;
    const i = s.index;
    const q = this.questions[i];
    const t = typeOf(q);
    this.titleEl.textContent = `Spørgsmål ${i + 1} ud af ${this.total}`;
    this.sourceEl.textContent = q.source;
    this.noteEl.textContent = NOTES[t];
    this.noteEl.classList.toggle('single', t === 'single');
    this.questionEl.textContent = q.question;
    this.optionsEl.replaceChildren(this.renderAnswer(q, i));
    this.renderFeedback();
    this.prevBtn.disabled = i === 0;
    this.nextBtn.disabled = i === this.total - 1;
    if (s.practice) {
      this.checkBtn.hidden = s.checked[i];
      this.checkBtn.disabled = !isAnswered(q, s.answers[i], true);
    }
    this.renderOverview();
  }

  locked(i) { return this.session.practice && this.session.checked[i]; }

  renderAnswer(q, i) {
    const t = typeOf(q);
    if (t === 'single' || t === 'multi') return this.renderChoices(q, i, t);
    if (t === 'tf') return this.renderChoices(q, i, 'single');
    if (t === 'sort') return this.renderSort(q, i);
    return this.renderMatch(q, i);
  }

  renderChoices(q, i, t) {
    const s = this.session;
    const locked = this.locked(i);
    const selected = new Set(s.answers[i]);
    const correct = new Set(q.correct);
    const group = el('div', { class: 'options' + (locked ? ' locked' : ''),
      attrs: { role: t === 'single' ? 'radiogroup' : 'group', 'aria-labelledby': 'questionText' } });
    for (const oi of s.prepared[i].order) {
      const isSel = selected.has(oi);
      let cls = 'option' + (isSel ? ' selected' : '');
      let mark = '';
      if (locked) {
        if (correct.has(oi)) { cls += ' reveal-correct'; mark = 'Rigtigt'; } else if (isSel) { cls += ' reveal-wrong'; mark = 'Dit valg'; }
      }
      const input = el('input', { type: t === 'single' ? 'radio' : 'checkbox', name: `svar-${i}`, value: String(oi), checked: isSel, disabled: locked });
      input.addEventListener('change', () => this.choose(i, oi, input.checked, t));
      group.append(el('label', { class: cls }, input, el('span', { class: 'opt-text', text: q.options[oi] }), el('span', { class: 'opt-mark', text: mark })));
    }
    return group;
  }

  choose(i, oi, checked, t) {
    const s = this.session;
    if (this.locked(i)) return;
    if (t === 'single') s.answers[i] = [oi];
    else s.answers[i] = checked ? [...new Set([...s.answers[i], oi])] : s.answers[i].filter((v) => v !== oi);
    this.optionsEl.querySelectorAll('.option').forEach((label) => {
      label.classList.toggle('selected', label.querySelector('input').checked);
    });
    if (s.practice) this.checkBtn.disabled = s.answers[i].length === 0;
    this.renderOverview();
    this.save();
  }

  renderSort(q, i) {
    const s = this.session;
    const locked = this.locked(i);
    const order = s.answers[i];
    const list = el('ol', { class: 'options sortable' + (locked ? ' locked' : ''), attrs: { 'aria-labelledby': 'questionText' } });
    order.forEach((itemIndex, pos) => {
      let cls = 'sort-item';
      if (locked) cls += itemIndex === pos ? ' sort-right' : ' sort-wrong';
      const up = el('button', { class: 'sort-move', type: 'button', disabled: pos === 0 || locked,
        attrs: { 'aria-label': `Flyt "${q.items[itemIndex]}" op` }, onclick: () => this.moveSort(i, pos, -1) }, icon('up'));
      const down = el('button', { class: 'sort-move', type: 'button', disabled: pos === order.length - 1 || locked,
        attrs: { 'aria-label': `Flyt "${q.items[itemIndex]}" ned` }, onclick: () => this.moveSort(i, pos, 1) }, icon('down'));
      const item = el('li', { class: cls, draggable: !locked, dataset: { pos: String(pos) } },
        el('span', { class: 'sort-rank', text: String(pos + 1) }),
        el('span', { class: 'sort-text', text: q.items[itemIndex] }),
        el('span', { class: 'sort-moves' }, up, down));
      if (!locked) this.bindDrag(item, i);
      list.append(item);
    });
    return list;
  }

  moveSort(i, pos, dir, focusDir = dir) {
    const order = this.session.answers[i];
    const target = pos + dir;
    if (target < 0 || target >= order.length) return;
    [order[pos], order[target]] = [order[target], order[pos]];
    this.session.touched[i] = true;
    this.render();
    // Behold fokus på samme knap for det flyttede element, så man kan blive ved med tastaturet.
    const items = this.optionsEl.querySelectorAll('.sort-item');
    const moved = items[target];
    if (moved) {
      const btns = moved.querySelectorAll('.sort-move');
      const btn = focusDir < 0 ? btns[0] : btns[1];
      (btn && !btn.disabled ? btn : moved.querySelector('.sort-move:not([disabled])') || moved).focus();
    }
    this.save();
  }

  bindDrag(item, i) {
    item.addEventListener('dragstart', (event) => {
      this.dragFrom = Number(item.dataset.pos);
      item.classList.add('dragging');
      event.dataTransfer.effectAllowed = 'move';
      try { event.dataTransfer.setData('text/plain', item.dataset.pos); } catch { /* ældre browsere */ }
    });
    item.addEventListener('dragend', () => item.classList.remove('dragging'));
    item.addEventListener('dragover', (event) => { event.preventDefault(); item.classList.add('drag-over'); });
    item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
    item.addEventListener('drop', (event) => {
      event.preventDefault();
      const from = this.dragFrom;
      const to = Number(item.dataset.pos);
      if (Number.isInteger(from) && from !== to) {
        const order = this.session.answers[i];
        const [moved] = order.splice(from, 1);
        order.splice(to, 0, moved);
        this.session.touched[i] = true;
        this.render();
        this.save();
      }
      this.dragFrom = null;
    });
  }

  renderMatch(q, i) {
    const s = this.session;
    const locked = this.locked(i);
    const p = s.prepared[i];
    const answer = s.answers[i];
    const list = el('div', { class: 'match-list' + (locked ? ' locked' : '') });
    for (const li of p.left) {
      const select = el('select', { class: 'match-select', disabled: locked, attrs: { 'aria-label': `Vælg beskrivelse til ${q.pairs[li].left}` } },
        el('option', { value: '-1', text: 'Vælg …' }),
        p.order.map((ri) => el('option', { value: String(ri), text: q.pairs[ri].right, selected: answer[li] === ri })));
      select.addEventListener('change', () => this.chooseMatch(i, li, Number(select.value)));
      let cls = 'match-row';
      let hint = null;
      if (locked) {
        const ok = answer[li] === li;
        cls += ok ? ' match-right' : ' match-wrong';
        if (!ok) hint = el('div', { class: 'match-hint', text: `Rigtigt: ${q.pairs[li].right}` });
      }
      list.append(el('div', { class: cls }, el('div', { class: 'match-left', text: q.pairs[li].left }), el('div', { class: 'match-right-col' }, select, hint)));
    }
    return list;
  }

  chooseMatch(i, li, value) {
    if (this.locked(i)) return;
    this.session.answers[i][li] = value;
    if (this.session.practice) this.checkBtn.disabled = !isAnswered(this.questions[i], this.session.answers[i]);
    this.renderOverview();
    this.save();
  }

  check() {
    const s = this.session;
    const i = s.index;
    const q = this.questions[i];
    if (!isAnswered(q, s.answers[i], true)) return;
    s.checked[i] = true;
    s.touched[i] = true;
    this.render();
    this.feedbackEl.focus({ preventScroll: false });
    this.save();
  }

  renderFeedback() {
    const s = this.session;
    const i = s.index;
    if (!s.practice || !s.checked[i]) {
      this.feedbackEl.hidden = true;
      this.feedbackEl.replaceChildren();
      return;
    }
    const q = this.questions[i];
    const ok = isCorrect(q, s.answers[i]);
    this.feedbackEl.hidden = false;
    this.feedbackEl.className = 'practice-feedback ' + (ok ? 'ok' : 'no');
    this.feedbackEl.setAttribute('tabindex', '-1');
    const parts = [el('div', { class: 'pf-head' }, icon(ok ? 'check' : 'cross'), ok ? 'Rigtigt!' : 'Ikke helt')];
    if (!ok) parts.push(el('div', { class: 'pf-correct' }, el('strong', { text: 'Korrekt svar: ' }), correctAnswerNode(q)));
    parts.push(el('div', { class: 'pf-exp' }, el('strong', { text: 'Forklaring: ' }), q.explanation));
    this.feedbackEl.replaceChildren(...parts);
  }

  renderOverview() {
    const s = this.session;
    let answered = 0;
    const buttons = this.questions.map((q, i) => {
      const done = isAnswered(q, s.answers[i], s.touched[i]);
      if (done) answered += 1;
      let cls = 'jump';
      if (i === s.index) cls += ' current';
      if (done) cls += ' answered';
      if (s.practice && s.checked[i]) cls += isCorrect(q, s.answers[i]) ? ' right' : ' wrong';
      return el('button', { class: cls, type: 'button', text: String(i + 1), dataset: { index: String(i) },
        attrs: { 'aria-label': `Spørgsmål ${i + 1}${done ? ', besvaret' : ''}`, 'aria-current': i === s.index ? 'step' : null } });
    });
    this.overviewEl.replaceChildren(...buttons);
    this.answeredEl.textContent = String(answered);
    this.missingEl.textContent = String(this.total - answered);
    this.progressFill.style.setProperty('width', `${percent(answered, this.total)}%`);
    return answered;
  }

  // ----- Timer og aflevering -----

  remaining() { return Math.round((this.session.deadline - Date.now()) / 1000); }

  updateTimer() {
    if (!this.session.deadline || this.finished) return;
    const left = this.remaining();
    this.timerEl.textContent = formatClock(Math.max(left, 0));
    this.timerEl.classList.toggle('warn', left <= 300 && left > 60);
    this.timerEl.classList.toggle('danger', left <= 60);
    if (left === 300) this.timerEl.setAttribute('aria-live', 'polite');
    if (left <= 0) this.finish(true);
  }

  async requestSubmit() {
    const s = this.session;
    const answered = this.renderOverview();
    const missing = this.total - answered;
    const ok = await confirmDialog(s.practice
      ? {
        title: 'Afslut træningen?',
        text: answered ? `Du får dit resultat for de ${answered} spørgsmål, du har besvaret.` : 'Du har ikke besvaret nogen spørgsmål endnu, så der er intet resultat at gemme.',
        ok: 'Afslut nu',
        cancel: 'Fortsæt træningen',
      }
      : {
        title: 'Aflever eksamen?',
        text: missing > 0
          ? `Du har ${plural(missing, 'ubesvaret spørgsmål', 'ubesvarede spørgsmål')}. Vil du aflevere alligevel?`
          : `Du har besvaret alle ${this.total} spørgsmål. Klar til at se resultatet?`,
        ok: 'Aflever nu',
        cancel: 'Fortsæt eksamen',
      });
    if (ok) this.finish(false);
  }

  finish(auto) {
    if (this.finished) return;
    this.finished = true;
    this.destroy();
    const s = this.session;
    const ended = new Date();
    let items = this.questions.map((q, i) => {
      const answered = isAnswered(q, s.answers[i], s.touched[i]);
      return { q, index: i, answer: s.answers[i], answered, correct: answered && isCorrect(q, s.answers[i]) };
    });
    // I træning tæller kun de spørgsmål, man har besvaret. I en eksamen tæller alle.
    if (s.practice) items = items.filter((it) => it.answered);
    const limit = s.timeLimit ? s.timeLimit : null;
    const seconds = Math.round((ended - Date.parse(s.started)) / 1000);
    this.onFinish({
      session: s,
      auto,
      items,
      ended: ended.toISOString(),
      seconds: limit ? Math.min(seconds, limit) : seconds,
      plannedTotal: this.total,
    });
  }

  save() { if (!this.finished) this.onSave(this.session); }
}

// ---------- Svar som tekst/lister (bruges i feedback og gennemgang) ----------

function correctAnswerNode(q) {
  const t = typeOf(q);
  if (t === 'single' || t === 'multi' || t === 'tf') return answerList(q.correct.map((i) => q.options[i]));
  if (t === 'sort') return el('ol', { class: 'answer-list' }, q.items.map((text) => el('li', { text })));
  return el('ul', { class: 'answer-list' }, q.pairs.map((p) => el('li', {}, el('strong', { text: p.left }), ' → ', p.right)));
}

function answerList(texts) {
  if (texts.length === 1) return el('span', { text: texts[0] });
  return el('ul', { class: 'answer-list' }, texts.map((text) => el('li', { text })));
}

function yourAnswerNode(item) {
  const { q, answer, answered } = item;
  const t = typeOf(q);
  if (!answered && t !== 'match') return el('span', { class: 'muted', text: 'Ikke besvaret' });
  if (t === 'single' || t === 'multi' || t === 'tf') return answerList(answer.map((i) => q.options[i]));
  if (t === 'sort') {
    return el('ol', { class: 'answer-list' }, answer.map((itemIndex, pos) =>
      el('li', { class: itemIndex === pos ? 'is-right' : 'is-wrong', text: q.items[itemIndex] })));
  }
  return el('ul', { class: 'answer-list' }, q.pairs.map((p, li) => {
    const chosen = answer[li];
    const ok = chosen === li;
    return el('li', { class: ok ? 'is-right' : 'is-wrong' }, el('strong', { text: p.left }), ' → ',
      chosen === -1 ? el('span', { class: 'muted', text: 'ikke valgt' }) : q.pairs[chosen].right);
  }));
}

// ---------- Resultatside ----------

export function assessment(pct) {
  if (pct >= 90) return 'Fremragende!';
  if (pct >= 70) return 'Godt klaret.';
  if (pct >= 50) return 'Acceptabelt, men du bør øve dig mere.';
  return 'Du skal øve dig meget mere – start med de kategorier, hvor du har flest fejl.';
}

export function renderResults({ root, bank, outcome, saved, onRetry, onHome, homeLabel }) {
  const { session, items, auto, seconds, plannedTotal } = outcome;
  const total = items.length;
  const correct = items.filter((it) => it.correct).length;
  const blank = items.filter((it) => !it.answered).length;
  const wrong = total - correct; // ubesvarede tæller som forkerte
  const pct = percent(correct, total);

  const ring = el('div', { class: 'score-ring' }, el('div', { class: 'score-ring-inner' },
    el('span', { class: 'score', text: `${pct}%` }), el('span', { class: 'score-sub', text: 'korrekt' })));
  ring.style.setProperty('--p', String(pct));
  ring.classList.add(pct >= 70 ? 'good' : pct >= 50 ? 'ok' : 'bad');

  const title = auto ? 'Tiden er gået – eksamen blev afleveret'
    : session.practice ? 'Træning afsluttet' : 'Eksamen afleveret';
  const notes = [];
  if (session.practice && plannedTotal > total) notes.push(`Du besvarede ${total} af ${plannedTotal} spørgsmål – resultatet gælder dem, du besvarede.`);
  if (session.extraTime) notes.push('Med ekstra tid (ordblind).');
  if (saved === false) notes.push('Resultatet kunne ikke gemmes på serveren lige nu. Det gemmes automatisk, næste gang siden indlæses.');

  const scoreCard = el('div', { class: 'card score-card' },
    el('div', { class: 'label', text: 'Resultat · ' + session.title }),
    el('h2', { text: title }),
    el('div', { class: 'score-main' }, ring,
      el('div', { class: 'score-breakdown' },
        chip('good', correct, 'Rigtige'),
        chip('bad', wrong, 'Forkerte'),
        chip('muted', blank, 'Heraf ubesvaret'),
        chip('', session.practice ? formatDuration(seconds) : formatClock(seconds), 'Tid brugt'))),
    el('p', { class: 'assessment', text: `${correct} af ${total} rigtige. ${assessment(pct)}` }),
    notes.map((text) => el('p', { class: 'note', text })),
    el('div', { class: 'actions' },
      el('button', { class: 'secondary', type: 'button', text: session.practice ? 'Træn igen' : 'Ny eksamen', onclick: onRetry }),
      el('button', { class: 'primary', type: 'button', text: homeLabel, onclick: onHome })));

  // Resultat pr. kategori – svageste først.
  const byArea = new Map();
  for (const it of items) {
    const key = it.q.area;
    if (!byArea.has(key)) byArea.set(key, { area: key, items: [] });
    byArea.get(key).items.push(it);
  }
  const rows = [...byArea.values()].map((g) => ({ ...g, right: g.items.filter((it) => it.correct).length }))
    .sort((a, b) => a.right / a.items.length - b.right / b.items.length || b.items.length - a.items.length);
  const categoryCard = el('div', { class: 'card' },
    el('div', { class: 'label', text: 'Pr. kategori' }),
    el('h3', { text: 'Sådan gik det i hver kategori' }),
    el('div', { class: 'bars' }, rows.map((r) => barRow(bank.areaName(r.area), r.right, r.items.length))));

  const wrongItems = items.filter((it) => !it.correct);
  const rightItems = items.filter((it) => it.correct);
  const review = el('div', { class: 'review' },
    reviewSection('Forkerte svar', wrongItems, bank, 'wrong', 'Ingen forkerte svar – flot!',
      blank ? `Heraf ${plural(blank, 'ubesvaret spørgsmål', 'ubesvarede spørgsmål')}. Kategorierne kan foldes ud.` : 'Kategorierne kan foldes ud.'),
    reviewSection('Rigtige svar', rightItems, bank, 'correct', 'Ingen rigtige svar denne gang.'));

  const toolbar = el('div', { class: 'review-toolbar' },
    el('h3', { text: 'Gennemgang af dine svar' }),
    el('div', { class: 'review-filters' },
      el('button', { class: 'review-filter', type: 'button', text: 'Fold alle ud', onclick: () => review.querySelectorAll('details').forEach((d) => { d.open = true; }) }),
      el('button', { class: 'review-filter', type: 'button', text: 'Fold alle sammen', onclick: () => review.querySelectorAll('details').forEach((d) => { d.open = false; }) })));

  const section = el('section', { class: 'results' }, scoreCard, categoryCard, toolbar, review);
  root.replaceChildren(section);
  window.scrollTo({ top: 0 });
  revealResults(section, { pct, timeout: auto });
  scoreCard.querySelector('h2').setAttribute('tabindex', '-1');
  scoreCard.querySelector('h2').focus({ preventScroll: true });
}

function chip(kind, value, label) {
  return el('div', { class: `score-chip ${kind}` }, el('strong', { text: String(value) }), el('span', { text: label }));
}

export function barRow(label, right, total, extra) {
  const pct = percent(right, total);
  const fill = el('div', { class: 'bar-fill ' + (pct >= 70 ? 'good' : pct >= 50 ? 'ok' : 'bad') });
  fill.style.setProperty('width', `${pct}%`);
  return el('div', { class: 'bar-row' },
    el('div', { class: 'bar-label', text: label }),
    el('div', { class: 'bar-track', attrs: { role: 'img', 'aria-label': `${label}: ${pct} procent rigtige` } }, fill),
    el('div', { class: 'bar-value', text: `${pct}% (${right}/${total})` }),
    extra || null);
}

function reviewSection(title, items, bank, kind, emptyText, note) {
  const section = el('section', { class: `review-section ${kind}` },
    el('h3', {}, title, el('span', { class: 'count-badge', text: String(items.length) })),
    note && items.length ? el('p', { class: 'muted small', text: note }) : null);
  if (!items.length) {
    section.append(el('p', { class: 'muted', text: emptyText }));
    return section;
  }
  const groups = new Map();
  for (const it of items) {
    if (!groups.has(it.q.area)) groups.set(it.q.area, []);
    groups.get(it.q.area).push(it);
  }
  const ordered = [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
  for (const [area, list] of ordered) {
    section.append(el('details', { class: 'review-group' },
      el('summary', {}, el('span', { class: 'rg-title', text: bank.areaName(area) }),
        el('span', { class: 'rg-count', text: plural(list.length, 'spørgsmål', 'spørgsmål') })),
      list.sort((a, b) => a.index - b.index).map((it) => reviewItem(it))));
  }
  return section;
}

function reviewItem(item) {
  const { q, correct, answered } = item;
  const t = typeOf(q);
  const tag = correct ? 'Rigtigt' : answered ? 'Forkert' : 'Ubesvaret';
  return el('article', { class: `review-item ${correct ? 'correct' : 'wrong'}` },
    el('div', { class: 'review-head' },
      el('span', { class: 'review-tag', text: tag }),
      el('span', { class: 'review-num', text: `Spørgsmål ${item.index + 1} · ${TYPE_LABELS[t]} · ${q.source}` })),
    el('p', { class: 'rq', text: q.question }),
    el('div', { class: 'answer-line' }, el('strong', { text: t === 'sort' ? 'Din rækkefølge: ' : 'Dit svar: ' }), yourAnswerNode(item)),
    correct ? null : el('div', { class: 'answer-line' }, el('strong', { text: t === 'sort' ? 'Korrekt rækkefølge: ' : 'Korrekt svar: ' }), correctAnswerNode(q)),
    el('div', { class: 'answer-line exp' }, el('strong', { text: 'Forklaring: ' }), q.explanation));
}

// Bygger det, der gemmes om et afsluttet forsøg (1 = rigtig, 0 = forkert, 2 = ubesvaret).
export function attemptPayload(outcome) {
  const s = outcome.session;
  return {
    type: s.kind,
    titel: s.title,
    kilde: s.kilde,
    start: s.started,
    slut: outcome.ended,
    tidsgraense: s.timeLimit,
    ekstraTid: s.extraTime,
    svar: outcome.items.map((it) => [it.q.id, it.correct ? 1 : it.answered ? 0 : 2]),
  };
}

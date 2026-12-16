// Eksamen: vælg format, evt. ekstra tid (ordblind), og start en eksamen på tid.
import { el, mount, icon, toast, formatClock, percent } from '../util.js';
import { EXAM_FORMATS, EXTRA_TIME_SECONDS } from '../bank.js';

export function renderEksamen(ctx) {
  const { bank, store } = ctx;
  let selected = EXAM_FORMATS[0].id;

  const extraCheck = el('input', { type: 'checkbox', id: 'ordblindCheck', checked: store.settings.ordblind });
  const extraToggle = el('label', { class: 'access-toggle' + (extraCheck.checked ? ' is-checked' : ''), htmlFor: 'ordblindCheck' },
    extraCheck,
    el('span', { class: 'access-box', attrs: { 'aria-hidden': 'true' } }),
    el('span', { class: 'access-text' },
      el('strong', { text: 'Ekstra tid (ordblind)' }),
      el('small', { text: 'Lægger 30 minutter til eksamenstiden. Valget huskes på din bruger.' })));
  extraCheck.addEventListener('change', async () => {
    extraToggle.classList.toggle('is-checked', extraCheck.checked);
    updateChoices();
    try {
      await store.setSettings({ ordblind: extraCheck.checked });
    } catch (err) {
      toast(`Valget kunne ikke gemmes: ${err.message}`, 'bad');
    }
  });

  const choiceList = el('div', { class: 'exam-list', attrs: { role: 'radiogroup', 'aria-label': 'Vælg eksamen' } });
  function updateChoices() {
    const extra = extraCheck.checked ? EXTRA_TIME_SECONDS : 0;
    choiceList.replaceChildren(...EXAM_FORMATS.map((f) => {
      const input = el('input', { type: 'radio', name: 'eksamen', value: f.id, checked: f.id === selected });
      input.addEventListener('change', () => { selected = f.id; updateChoices(); });
      return el('label', { class: 'exam-choice' + (f.id === selected ? ' selected' : '') },
        input,
        el('strong', { text: f.title }),
        el('span', { text: f.description }),
        el('span', { class: 'exam-meta', text: `${f.total} spørgsmål · ${formatClock(f.seconds + extra)} ${extra ? '(inkl. ekstra tid)' : ''}`.trim() }));
    }));
  }
  updateChoices();

  const startBtn = el('button', { class: 'primary', type: 'button',
    onclick: () => ctx.start({ kind: 'eksamen', format: selected, extra: extraCheck.checked }) }, icon('play'), 'Start eksamen');

  const pending = ctx.pendingExam();
  const resumeCard = pending ? renderResume(ctx, pending) : null;

  const exams = store.data.historik.filter((h) => h.type === 'eksamen');
  const best = exams.length ? Math.max(...exams.map((h) => percent(h.rigtige, h.antal))) : null;
  const sortMatchCount = bank.examPool.filter((q) => q.type === 'sort' || q.type === 'match').length;

  mount(ctx.root, 
    resumeCard,
    el('section', { class: 'start-grid' },
      el('div', { class: 'card' },
        el('div', { class: 'label', text: 'Eksamen' }),
        el('h2', { text: 'Simulér den rigtige eksamen' }),
        el('ul', { class: 'rules' },
          el('li', {}, 'Den rigtige eksamen er ', el('strong', { text: 'skriftlig og varer 2 timer' }), ' med multiple choice i forskellige varianter. Den store eksamen her følger samme format.'),
          el('li', {}, 'Spørgsmålene ', el('strong', { text: 'trækkes tilfældigt' }), ' fra alle emner og blandes – det samme gør svarmulighederne. To eksamener bliver aldrig ens.'),
          el('li', {}, 'Nogle spørgsmål har ', el('strong', { text: 'flere rigtige svar' }), '. Så skal alle de rigtige vælges. I sorteringsopgaver skal elementerne i rigtig rækkefølge, i paropgaver skal hvert begreb parres med den rigtige beskrivelse, og ved sand/falsk skal du afgøre, om udsagnet er rigtigt.'),
          el('li', {}, 'Timeren starter, når du trykker start, og eksamen ', el('strong', { text: 'afleveres automatisk' }), ', når tiden er gået.'),
          el('li', {}, 'Du kan gå frem og tilbage. Først når du afleverer, ser du resultatet og en gennemgang af alle svar.')),
        choiceList,
        extraToggle,
        el('div', { class: 'actions start-actions' }, startBtn)),
      el('aside', { class: 'card' },
        el('div', { class: 'label', text: 'Overblik' }),
        el('div', { class: 'stat-grid' },
          stat(bank.examPool.length, 'Spørgsmål i eksamenspuljen'),
          stat(bank.categories.length, 'Emnekategorier'),
          stat(sortMatchCount, 'Sorterings- og paropgaver'),
          stat(exams.length, exams.length === 1 ? 'Eksamen taget' : 'Eksamener taget')),
        best !== null
          ? el('p', { class: 'aside-note' }, 'Dit bedste eksamensresultat: ', el('strong', { text: `${best}%` }), '. Se udviklingen under ', el('a', { href: ctx.hrefFor('overblik'), text: 'Overblik' }), '.')
          : el('p', { class: 'aside-note', text: 'Når du har taget en eksamen, kan du følge din udvikling under Overblik.' }),
        el('p', { class: 'aside-note' }, 'Vil du øve et bestemt emne eller en bestemt spørgsmålstype? Brug ', el('a', { href: ctx.hrefFor('traening'), text: 'Træning' }), '.'))));
}

function stat(value, label) {
  return el('div', { class: 'stat' }, el('strong', { text: String(value) }), el('span', { text: label }));
}

function renderResume(ctx, pending) {
  const { session, answered, total, secondsLeft } = pending;
  const expired = secondsLeft <= 0;
  return el('section', { class: 'card resume-card', attrs: { 'aria-live': 'polite' } },
    el('div', { class: 'label', text: 'Igangværende eksamen' }),
    el('h2', { text: session.title }),
    el('p', { text: expired
      ? `Tiden er gået, mens du var væk. Du havde besvaret ${answered} af ${total} spørgsmål.`
      : `Du har besvaret ${answered} af ${total} spørgsmål, og der er ${formatClock(secondsLeft)} tilbage. Tiden løber videre, også når siden er lukket.` }),
    el('div', { class: 'actions' },
      el('button', { class: 'primary', type: 'button', text: expired ? 'Aflever og se resultatet' : 'Fortsæt eksamen', onclick: () => ctx.resumeExam() }),
      el('button', { class: 'secondary', type: 'button', text: 'Kassér eksamen', onclick: () => ctx.discardExam() })));
}

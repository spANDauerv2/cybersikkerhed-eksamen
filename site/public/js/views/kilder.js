// Moduler og Bogen: spørgsmål, der henviser til et bestemt modul, kapitel i bogen eller casen.
// De er baggrundsviden – eksamen bruger de generelle spørgsmål.
import { el, mount, icon, formatDate, relativeTime } from '../util.js';
import { sourceQuestions } from '../bank.js';
import { barRow } from '../quiz.js';

export function renderModuler(ctx) {
  const { bank } = ctx;
  const cards = bank.modules.map((m) => sourceCard(ctx, {
    kind: 'modul',
    ref: m.id,
    label: `Modul ${m.no} · ${formatDate(m.date)}`,
    title: m.title,
    button: 'Træn modulet',
    generalLabel: 'Medtag generelle spørgsmål om modulets emner',
  }));
  for (const c of bank.cases) {
    cards.push(sourceCard(ctx, {
      kind: 'case',
      ref: c.id,
      label: 'Case · bruges gennem hele forløbet',
      title: c.title,
      button: 'Træn casen',
    }));
  }
  mount(ctx.root, 
    intro('Moduler', 'Dyk ned i de enkelte moduler',
      'Her er spørgsmålene, der handler om det, der blev gennemgået i de enkelte moduler – fx eksempler, modeller og øvelser fra undervisningen – samt casen om Hvedebro Maskinfabrik. Det er baggrundsviden: Selve eksamen stiller generelle spørgsmål, som du træner under Eksamen og Træning.'),
    el('section', { class: 'source-grid' }, cards));
}

export function renderBogen(ctx) {
  const { bank } = ctx;
  const cards = bank.chapters.map((c) => sourceCard(ctx, {
    kind: 'bog',
    ref: c.id,
    label: `Kapitel ${c.no}`,
    title: c.title,
    button: 'Træn kapitlet',
    generalLabel: 'Medtag generelle spørgsmål om kapitlets emner',
  }));
  mount(ctx.root, 
    intro('Bogen', 'Cybersikkerhed – helt sikkert!',
      'Spørgsmål til bogens kapitler (Boman & Dirac, 2024): bogens egne modeller, cases, eksempler og citater. Det er baggrundsviden – eksamen stiller generelle spørgsmål, som du træner under Eksamen og Træning.'),
    el('section', { class: 'source-grid' }, cards));
}

function intro(label, title, text) {
  return el('section', { class: 'card intro-card' },
    el('div', { class: 'label', text: label }),
    el('h2', { text: title }),
    el('p', { class: 'lead', text }));
}

function sourceCard(ctx, { kind, ref, label, title, button, generalLabel }) {
  const { bank, store } = ctx;
  const specific = sourceQuestions(bank, kind, ref, false);
  const withGeneral = generalLabel ? sourceQuestions(bank, kind, ref, true) : specific;
  const generalCount = withGeneral.length - specific.length;

  // Fremskridt på alle spørgsmål, der hører til emnet.
  let seen = 0;
  let answers = 0;
  let right = 0;
  let last = 0;
  for (const q of withGeneral) {
    const s = store.data.stats[q.id];
    if (!s) continue;
    seen += 1;
    answers += s[0];
    right += s[1];
    last = Math.max(last, s[2]);
  }

  // Uden egne spørgsmål giver kortet kun mening med de generelle spørgsmål om emnet.
  const onlyGeneral = !specific.length && generalCount > 0;
  const check = generalLabel ? el('input', { type: 'checkbox', checked: onlyGeneral, disabled: onlyGeneral }) : null;
  const meta = [`${specific.length} ${kind === 'case' ? 'spørgsmål til casen' : kind === 'bog' ? 'spørgsmål til kapitlet' : 'modulspørgsmål'}`];
  if (generalLabel) meta.push(`${generalCount} generelle om emnet`);

  return el('article', { class: 'card source-card' },
    el('div', { class: 'source-head' },
      el('span', { class: 'icon-tile' }, icon(kind === 'bog' ? 'book' : kind === 'case' ? 'factory' : 'layers')),
      el('div', { class: 'label', text: label })),
    el('h3', { text: title }),
    el('p', { class: 'source-meta', text: meta.join(' · ') }),
    answers
      ? el('div', { class: 'source-progress' },
        barRow('Rigtige', right, answers),
        el('p', { class: 'muted small', text: `${seen} af ${withGeneral.length} spørgsmål prøvet · senest ${relativeTime(last)}` }))
      : el('p', { class: 'muted small', text: 'Ikke trænet endnu.' }),
    check ? el('label', { class: 'check-line' }, check, el('span', { text: generalLabel })) : null,
    onlyGeneral ? el('p', { class: 'muted small', text: `Der er ingen særskilte spørgsmål til ${kind === 'bog' ? 'kapitlet' : 'modulet'}, så du træner de generelle spørgsmål om emnet.` }) : null,
    el('div', { class: 'actions' },
      el('button', { class: 'primary', type: 'button', text: button, disabled: !specific.length && !generalCount,
        onclick: () => ctx.start({ kind, ref, general: Boolean(check && check.checked) }) })));
}

// Træning: vælg selv kategorier, spørgsmålstyper og antal. Svar og forklaring vises med det samme.
import { el, mount, icon } from '../util.js';
import { TYPE_LABELS, typeOf, practiceFilter } from '../bank.js';

const COUNTS = [10, 20, 40, 0]; // 0 = alle
const TYPE_IDS = ['single', 'multi', 'sort', 'match', 'tf'];

// Valgene huskes, mens siden er åben.
const prefs = { categories: null, types: TYPE_IDS.slice(), count: 20 };

export function renderTraening(ctx) {
  const { bank } = ctx;
  if (!prefs.categories) prefs.categories = bank.categories.map((c) => c.id);

  const summary = el('p', { class: 'match-count', attrs: { 'aria-live': 'polite' } });
  const startBtn = el('button', { class: 'primary', type: 'button',
    onclick: () => ctx.start({ kind: 'traening', categories: prefs.categories.slice(), types: prefs.types.slice(), count: prefs.count }) }, icon('play'), 'Start træning');

  const update = () => {
    const available = practiceFilter(bank, prefs.categories, prefs.types).length;
    const n = prefs.count ? Math.min(prefs.count, available) : available;
    summary.textContent = available
      ? `${available} spørgsmål passer til dine valg – du får ${n === available && prefs.count !== available ? 'dem alle' : n}.`
      : 'Ingen spørgsmål passer til dine valg. Vælg mindst én kategori og én spørgsmålstype.';
    startBtn.disabled = available === 0;
  };

  // Kategorier
  const typeSet = () => new Set(prefs.types);
  const catChips = el('div', { class: 'chips' });
  const renderCats = () => {
    const types = typeSet();
    catChips.replaceChildren(...bank.categories.map((c) => {
      const count = bank.examPool.filter((q) => q.area === c.id && types.has(typeOf(q))).length;
      return chip(c.name, count, prefs.categories.includes(c.id), (on) => {
        prefs.categories = on ? [...prefs.categories, c.id] : prefs.categories.filter((id) => id !== c.id);
        update();
      });
    }));
  };

  // Spørgsmålstyper
  const typeChips = el('div', { class: 'chips' });
  const renderTypes = () => {
    const cats = new Set(prefs.categories);
    typeChips.replaceChildren(...TYPE_IDS.map((t) => {
      const count = bank.examPool.filter((q) => typeOf(q) === t && cats.has(q.area)).length;
      return chip(TYPE_LABELS[t], count, prefs.types.includes(t), (on) => {
        prefs.types = on ? [...prefs.types, t] : prefs.types.filter((x) => x !== t);
        renderCats();
        update();
      });
    }));
  };

  const setAllCats = (on) => {
    prefs.categories = on ? bank.categories.map((c) => c.id) : [];
    renderCats();
    renderTypes();
    update();
  };

  // Antal
  const countSeg = el('div', { class: 'seg', attrs: { role: 'radiogroup', 'aria-label': 'Antal spørgsmål' } });
  const renderCount = () => {
    countSeg.replaceChildren(...COUNTS.map((n) => el('button', {
      class: 'seg-btn' + (prefs.count === n ? ' active' : ''), type: 'button', text: n ? String(n) : 'Alle',
      attrs: { role: 'radio', 'aria-checked': String(prefs.count === n) },
      onclick: () => { prefs.count = n; renderCount(); update(); },
    })));
  };

  renderCats();
  renderTypes();
  renderCount();
  update();

  // Kategorierne skal også genberegne typetallene, når de ændres.
  catChips.addEventListener('change', () => renderTypes());

  mount(ctx.root, el('section', { class: 'card' },
    el('div', { class: 'label', text: 'Træning' }),
    el('h2', { text: 'Vælg selv, hvad du vil fokusere på' }),
    el('p', { class: 'lead', text: 'Træn de generelle eksamensspørgsmål inden for de emner og spørgsmålstyper, du vælger. Der er ingen tid, og når du trykker "Tjek svar", ser du med det samme, om du havde ret – med forklaring.' }),
    el('fieldset', { class: 'filter' },
      el('legend', { text: 'Emnekategorier' }),
      el('div', { class: 'filter-tools' },
        el('button', { class: 'link-btn', type: 'button', text: 'Vælg alle', onclick: () => setAllCats(true) }),
        el('button', { class: 'link-btn', type: 'button', text: 'Fravælg alle', onclick: () => setAllCats(false) })),
      catChips),
    el('fieldset', { class: 'filter' },
      el('legend', { text: 'Spørgsmålstyper' }),
      typeChips),
    el('fieldset', { class: 'filter' },
      el('legend', { text: 'Antal spørgsmål' }),
      countSeg),
    el('div', { class: 'actions start-actions' }, startBtn, summary)));
}

function chip(label, count, on, onChange) {
  const input = el('input', { type: 'checkbox', checked: on });
  const node = el('label', { class: 'chip' + (on ? ' on' : '') + (count ? '' : ' empty') },
    input, el('span', { class: 'chip-text', text: label }), el('span', { class: 'chip-count', text: String(count) }));
  input.addEventListener('change', () => {
    node.classList.toggle('on', input.checked);
    onChange(input.checked);
  });
  return node;
}

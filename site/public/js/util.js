// Små hjælpefunktioner. Al tekst sættes med textContent, så indhold aldrig tolkes som HTML.
import { ICONS } from './icons.js';

// el('div', { class: 'card', onclick: fn, attrs: { 'aria-label': '…' } }, 'tekst', barn, …)
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'attrs') for (const [a, v] of Object.entries(value)) { if (v !== undefined && v !== null && v !== false) node.setAttribute(a, v === true ? '' : String(v)); }
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
    else if (key in node) node[key] = value;
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  append(node, children);
  return node;
}

// Erstatter indholdet af root. Tomme værdier (null/false) springes over, så valgfrie kort kan udelades.
export function mount(root, ...children) {
  root.replaceChildren();
  append(root, children);
}

function append(node, children) {
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    if (Array.isArray(child)) append(node, child);
    else node.append(child instanceof Node ? child : String(child));
  }
}

// SVG-ikoner (Lucide, se icons.js) bygges også som DOM-elementer (ingen innerHTML).
export function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'icon');
  for (const [tag, attrs] of ICONS[name] || []) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    svg.append(node);
  }
  return svg;
}

export function shuffle(list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function randomInt(max) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return buf[0] % max;
}

// UUID v4 med crypto.getRandomValues (crypto.randomUUID findes kun på HTTPS/localhost).
export function uuidv4() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function formatClock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${String(m).padStart(2, '0')}:${sec}`;
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h) return `${h} t ${m} min`;
  if (m) return `${m} min`;
  return `${s} sek`;
}

const dateFormat = new Intl.DateTimeFormat('da-DK', { day: 'numeric', month: 'short', year: 'numeric' });
const dateTimeFormat = new Intl.DateTimeFormat('da-DK', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
export const formatDate = (iso) => dateFormat.format(new Date(iso));
export const formatDateTime = (iso) => dateTimeFormat.format(new Date(iso));

export function relativeTime(ms) {
  const diff = Date.now() - ms;
  const day = 24 * 3600 * 1000;
  if (diff < 60 * 1000) return 'lige nu';
  if (diff < 3600 * 1000) return `for ${Math.round(diff / 60000)} min siden`;
  if (diff < day) return `for ${Math.round(diff / 3600000)} t siden`;
  if (diff < 2 * day) return 'i går';
  if (diff < 30 * day) return `for ${Math.round(diff / day)} dage siden`;
  return formatDate(new Date(ms).toISOString());
}

export const percent = (part, total) => (total ? Math.round((part / total) * 100) : 0);

export function plural(n, one, many) {
  return `${n} ${n === 1 ? one : many}`;
}

// ---------- Toast og bekræft-dialog ----------

let toastTimer = null;
export function toast(message, kind = '') {
  const node = document.getElementById('toast');
  if (!node) return;
  node.textContent = message;
  node.className = `toast show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.className = 'toast'; }, 4200);
}

export function confirmDialog({ title, text, ok = 'OK', cancel = 'Fortryd', danger = false }) {
  const overlay = document.getElementById('confirmOverlay');
  const okBtn = document.getElementById('confirmOk');
  const cancelBtn = document.getElementById('confirmCancel');
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmText').textContent = text;
  okBtn.textContent = ok;
  cancelBtn.textContent = cancel;
  okBtn.className = danger ? 'danger' : 'primary';
  const previousFocus = document.activeElement;
  overlay.hidden = false;
  okBtn.focus();
  return new Promise((resolve) => {
    const close = (result) => {
      overlay.hidden = true;
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      overlay.removeEventListener('click', onOverlay);
      document.removeEventListener('keydown', onKey, true);
      if (previousFocus && previousFocus.focus) previousFocus.focus();
      resolve(result);
    };
    const onOk = () => close(true);
    const onCancel = () => close(false);
    const onOverlay = (event) => { if (event.target === overlay) close(false); };
    const onKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); close(false); }
      if (event.key === 'Tab') { // hold fokus i dialogen
        const focusables = [cancelBtn, okBtn];
        const i = focusables.indexOf(document.activeElement);
        event.preventDefault();
        focusables[(i + (event.shiftKey ? -1 : 1) + focusables.length) % focusables.length].focus();
      }
    };
    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    overlay.addEventListener('click', onOverlay);
    document.addEventListener('keydown', onKey, true);
  });
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback når clipboard-API'et ikke er tilgængeligt (fx over http på en anden maskine).
    const area = el('textarea', { value: text, attrs: { readonly: true, 'aria-hidden': 'true' }, class: 'offscreen' });
    document.body.append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

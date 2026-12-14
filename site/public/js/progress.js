// Fælles regler for en brugers fremskridt. Bruges både i browseren (lokal lagring)
// og på serveren, så data valideres og opdateres på præcis samme måde begge steder.

export const DATA_VERSION = 1;
export const HISTORY_LIMIT = 300; // ældste forsøg slettes, når grænsen nås
export const MAX_ANSWERS = 200; // flest spørgsmål i ét forsøg
export const SESSION_TYPES = ['eksamen', 'traening', 'modul', 'bog', 'case'];

const SOURCE_REF = /^(M\d{1,2}[AB]?|K[1-7]|hvedebro)$/;
const QID = /^[a-z0-9][a-z0-9-]{0,40}$/;
const ATTEMPT_ID = /^[a-f0-9]{12}$/;
const MAX_SECONDS = 24 * 60 * 60;

const isIso = (s) => typeof s === 'string' && s.length <= 40 && !Number.isNaN(Date.parse(s));
const isPlainObject = (o) => Boolean(o) && typeof o === 'object' && !Array.isArray(o);

export function emptyData(now = new Date()) {
  return {
    v: DATA_VERSION,
    oprettet: now.toISOString(),
    opdateret: now.toISOString(),
    indstillinger: { ordblind: false },
    historik: [],
    stats: Object.create(null),
  };
}

// Kontrollerer et afsluttet forsøg. Antal, besvarede og rigtige beregnes ud fra svarene –
// de tal, klienten selv sender, bruges ikke. knownIds = Set med gyldige spørgsmåls-id'er (eller null).
export function validateAttempt(input, knownIds, now = Date.now()) {
  if (!isPlainObject(input)) return { error: 'Ugyldigt format.' };
  const { type, titel, kilde = null, start, slut, tidsgraense = null, ekstraTid = false, svar } = input;
  if (!SESSION_TYPES.includes(type)) return { error: 'Ukendt type.' };
  if (typeof titel !== 'string' || !titel.trim() || titel.length > 120) return { error: 'Ugyldig titel.' };
  if (kilde !== null && (typeof kilde !== 'string' || !SOURCE_REF.test(kilde))) return { error: 'Ugyldig kilde.' };
  if (!isIso(start) || !isIso(slut)) return { error: 'Ugyldige tidspunkter.' };
  let t0 = Date.parse(start);
  let t1 = Date.parse(slut);
  if (t1 < t0 || t1 - t0 > MAX_SECONDS * 1000) return { error: 'Ugyldige tidspunkter.' };
  // Går brugerens ur foran serverens, flyttes forsøget, så det slutter nu. Varigheden bevares.
  if (t1 > now) {
    t0 -= t1 - now;
    t1 = now;
  }
  if (tidsgraense !== null && (!Number.isInteger(tidsgraense) || tidsgraense < 60 || tidsgraense > 6 * 3600)) {
    return { error: 'Ugyldig tidsgrænse.' };
  }
  if (typeof ekstraTid !== 'boolean') return { error: 'Ugyldig ekstra tid.' };
  if (!Array.isArray(svar) || !svar.length || svar.length > MAX_ANSWERS) return { error: 'Ugyldige svar.' };

  const seen = new Set();
  const clean = [];
  for (const entry of svar) {
    if (!Array.isArray(entry) || entry.length !== 2) return { error: 'Ugyldige svar.' };
    const [id, state] = entry;
    if (typeof id !== 'string' || !QID.test(id) || seen.has(id)) return { error: 'Ugyldige svar.' };
    if (knownIds && !knownIds.has(id)) return { error: 'Ukendt spørgsmål.' };
    if (state !== 0 && state !== 1 && state !== 2) return { error: 'Ugyldige svar.' }; // 1 rigtig, 0 forkert, 2 ubesvaret
    seen.add(id);
    clean.push([id, state]);
  }
  return {
    attempt: {
      type,
      titel: titel.trim(),
      kilde,
      start: new Date(t0).toISOString(),
      slut: new Date(t1).toISOString(),
      sekunder: Math.round((t1 - t0) / 1000),
      tidsgraense,
      ekstraTid,
      antal: clean.length,
      besvaret: clean.filter((s) => s[1] !== 2).length,
      rigtige: clean.filter((s) => s[1] === 1).length,
      svar: clean,
    },
  };
}

// Tilføjer et valideret forsøg og opdaterer statistikken pr. spørgsmål:
// stats[id] = [antal besvarelser, antal rigtige, tidspunkt for seneste (ms), seneste rigtig (1/0)].
// I en eksamen tæller et ubesvaret spørgsmål som forkert – som til den rigtige eksamen. (Træning gemmer kun
// de besvarede spørgsmål.)
export function applyAttempt(data, attempt, attemptId) {
  data.historik.push({ id: attemptId, ...attempt });
  if (data.historik.length > HISTORY_LIMIT) data.historik.splice(0, data.historik.length - HISTORY_LIMIT);
  const ts = Date.parse(attempt.slut);
  for (const [qid, state] of attempt.svar) {
    if (state === 2 && attempt.type !== 'eksamen') continue;
    const right = state === 1 ? 1 : 0;
    const s = data.stats[qid] || [0, 0, 0, 0];
    s[0] += 1;
    s[1] += right;
    s[2] = ts;
    s[3] = right;
    data.stats[qid] = s;
  }
  data.opdateret = new Date().toISOString();
  return data;
}

export function validateSettings(input) {
  if (!isPlainObject(input) || typeof input.ordblind !== 'boolean') return { error: 'Ugyldig indstilling.' };
  return { settings: { ordblind: input.ordblind } };
}

// Renser data, der læses fra disk eller browseren. Alt, der ikke passer til formatet, fjernes.
export function normalizeData(raw) {
  const out = emptyData();
  if (!isPlainObject(raw)) return out;
  if (isIso(raw.oprettet)) out.oprettet = raw.oprettet;
  if (isIso(raw.opdateret)) out.opdateret = raw.opdateret;
  out.indstillinger.ordblind = isPlainObject(raw.indstillinger) && raw.indstillinger.ordblind === true;
  if (Array.isArray(raw.historik)) {
    for (const h of raw.historik.slice(-HISTORY_LIMIT)) {
      if (!isPlainObject(h) || typeof h.id !== 'string' || !ATTEMPT_ID.test(h.id)) continue;
      const { attempt } = validateAttempt(h, null, Number.MAX_SAFE_INTEGER);
      if (attempt) out.historik.push({ id: h.id, ...attempt });
    }
  }
  if (isPlainObject(raw.stats)) {
    for (const [qid, s] of Object.entries(raw.stats)) {
      const ok = QID.test(qid) && Array.isArray(s) && s.length === 4 && s.every((n) => Number.isFinite(n) && n >= 0) &&
        s[1] <= s[0] && (s[3] === 0 || s[3] === 1);
      if (ok) out.stats[qid] = s.slice();
    }
  }
  return out;
}

// Tilfældigt id til et forsøg (12 hex-tegn). Virker både i browseren og i Node.
export function newAttemptId() {
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

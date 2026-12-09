// Brugeridentitet og lagring af fremskridt.
// Med serveren gemmes data pr. bruger-UUID på serveren, så linket virker fra enhver enhed.
// Uden server (fx ren statisk hosting) gemmes data kun i denne browser.
import { emptyData, validateAttempt, applyAttempt, validateSettings, normalizeData, newAttemptId } from './progress.js';
import { uuidv4, UUID_RE } from './util.js';

const LAST_USER_KEY = 'cyber-eksamen:bruger';
const dataKey = (id) => `cyber-eksamen:data:${id}`;
const pendingKey = (id) => `cyber-eksamen:afventer:${id}`;
const sessionKey = (id) => `cyber-eksamen:igang:${id}`;

function lsGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
function lsSet(key, value) { try { localStorage.setItem(key, value); return true; } catch { return false; } }
function lsRemove(key) { try { localStorage.removeItem(key); } catch { /* ingen adgang til localStorage */ } }
function parse(text) { try { return JSON.parse(text); } catch { return null; } }

async function api(method, url, id, body) {
  const headers = { Accept: 'application/json' };
  if (id) headers.Authorization = `Bearer ${id}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
    credentials: 'omit',
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error((data && data.fejl) || `Serveren svarede ${res.status}.`);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function serverAvailable() {
  if (!/^https?:$/.test(location.protocol)) return false;
  try {
    const res = await fetch('api/status', { cache: 'no-store', credentials: 'omit' });
    if (!res.ok) return false;
    const body = await res.json();
    return body && body.ok === true;
  } catch {
    return false;
  }
}

export class Store {
  constructor(server, knownIds) {
    this.server = server;
    this.knownIds = knownIds;
    this.id = null;
    this.data = null;
    this.isNew = false;
    this.missing = false; // linket peger på en bruger, serveren ikke kender
  }

  static async open(requestedId, knownIds) {
    const store = new Store(await serverAvailable(), knownIds);
    await store.load(requestedId);
    return store;
  }

  static lastUserId() {
    const id = lsGet(LAST_USER_KEY);
    return id && UUID_RE.test(id) ? id : null;
  }

  async load(requestedId) {
    const wanted = requestedId && UUID_RE.test(requestedId) ? requestedId : null;
    let id = wanted || Store.lastUserId();
    if (this.server) {
      if (id) {
        try {
          this.setFrom(await api('GET', 'api/mig', id));
        } catch (err) {
          if (err.status !== 404) throw err;
          if (wanted) {
            this.id = wanted;
            this.missing = true;
            return;
          }
          id = null; // den gemte bruger findes ikke længere – opret en ny
        }
      }
      if (!id) {
        this.setFrom(await api('POST', 'api/brugere'));
        this.isNew = true;
      }
    } else {
      if (!id) {
        id = uuidv4();
        this.isNew = true;
      }
      this.id = id;
      const raw = parse(lsGet(dataKey(id)));
      this.data = raw ? normalizeData(raw) : emptyData();
      if (!raw) this.saveLocal();
    }
    lsSet(LAST_USER_KEY, this.id);
    await this.flushPending();
  }

  async createNew() {
    this.missing = false;
    if (this.server) {
      this.setFrom(await api('POST', 'api/brugere'));
    } else {
      this.id = uuidv4();
      this.data = emptyData();
      this.saveLocal();
    }
    this.isNew = true;
    lsSet(LAST_USER_KEY, this.id);
  }

  setFrom(response) {
    this.id = response.id;
    this.data = normalizeData(response);
  }

  saveLocal() {
    if (!lsSet(dataKey(this.id), JSON.stringify(this.data))) {
      throw new Error('Browseren tillader ikke, at siden gemmer data.');
    }
  }

  get settings() { return this.data.indstillinger; }

  // Gemmer et afsluttet forsøg. Returnerer { saved: false }, hvis serveren ikke kunne nås –
  // så gemmes forsøget lokalt og sendes, næste gang siden indlæses.
  async addAttempt(payload) {
    const { attempt, error } = validateAttempt(payload, this.knownIds);
    if (error) throw new Error(error);
    if (this.server) {
      try {
        this.setFrom(await api('POST', 'api/mig/forsoeg', this.id, payload));
        return { saved: true };
      } catch (err) {
        if (err.status && err.status < 500 && err.status !== 429) throw err;
        const pending = parse(lsGet(pendingKey(this.id))) || [];
        pending.push(payload);
        lsSet(pendingKey(this.id), JSON.stringify(pending.slice(-20)));
        applyAttempt(this.data, attempt, newAttemptId());
        return { saved: false };
      }
    }
    applyAttempt(this.data, attempt, newAttemptId());
    this.saveLocal();
    return { saved: true };
  }

  async flushPending() {
    if (!this.server) return;
    const pending = parse(lsGet(pendingKey(this.id)));
    if (!Array.isArray(pending) || !pending.length) return;
    const rest = [];
    for (const payload of pending) {
      try {
        this.setFrom(await api('POST', 'api/mig/forsoeg', this.id, payload));
      } catch (err) {
        if (!err.status || err.status >= 500 || err.status === 429) rest.push(payload); // prøv igen senere
      }
    }
    if (rest.length) lsSet(pendingKey(this.id), JSON.stringify(rest));
    else lsRemove(pendingKey(this.id));
  }

  async setSettings(settings) {
    const { settings: clean, error } = validateSettings(settings);
    if (error) throw new Error(error);
    if (this.server) {
      this.setFrom(await api('PUT', 'api/mig/indstillinger', this.id, clean));
    } else {
      this.data.indstillinger = clean;
      this.saveLocal();
    }
  }

  async deleteAll() {
    if (this.server) await api('DELETE', 'api/mig', this.id);
    lsRemove(dataKey(this.id));
    lsRemove(pendingKey(this.id));
    lsRemove(sessionKey(this.id));
    if (lsGet(LAST_USER_KEY) === this.id) lsRemove(LAST_USER_KEY);
  }

  // En igangværende eksamen gemmes i browseren, så den kan fortsættes efter en genindlæsning.
  saveSession(snapshot) { lsSet(sessionKey(this.id), JSON.stringify(snapshot)); }
  loadSession() { return parse(lsGet(sessionKey(this.id))); }
  clearSession() { lsRemove(sessionKey(this.id)); }
}

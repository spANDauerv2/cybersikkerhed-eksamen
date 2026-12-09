// Server til eksamenstræningen: statiske filer fra public/ og et lille API, der gemmer hver brugers
// fremskridt i en fil pr. bruger. Ingen eksterne pakker – kræver kun Node.js 20+.
//
// Brugere identificeres af et tilfældigt UUID (v4), som serveren udsteder. UUID'et står i linket
// (efter #, så det aldrig sendes med i almindelige sideforespørgsler) og sendes til API'et som
// "Authorization: Bearer <uuid>". Der er ingen admin-funktioner, og ingen kan liste andres data.

import http from 'node:http';
import { promises as fsp } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { emptyData, validateAttempt, applyAttempt, validateSettings, normalizeData, newAttemptId } from './public/js/progress.js';

const envInt = (name, fallback) => {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value > 0 ? value : fallback;
};

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const USERS_DIR = path.join(DATA_DIR, 'brugere');
const PORT = envInt('PORT', 8080);
const HOST = process.env.HOST || '127.0.0.1';
// Sæt TRUST_PROXY=1 bag én reverse proxy. Klientens adresse tages så fra den sidste værdi i
// X-Forwarded-For – den, proxyen selv har tilføjet – så en klient ikke kan forfalske sin adresse.
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const HSTS = process.env.HSTS === '1'; // sæt til 1, når siden kun kører over HTTPS
const MAX_USERS = envInt('MAX_USERS', 20000);
// Grænser pr. IP-adresse. En hel klasse på samme netværk deler ofte én adresse, så de er rummelige.
const RATE_API_PER_MIN = envInt('RATE_API_PER_MIN', 600);
const RATE_WRITES_PER_MIN = envInt('RATE_WRITES_PER_MIN', 120);
const RATE_NEW_USERS_PER_10MIN = envInt('RATE_NEW_USERS_PER_10MIN', 100);
const MAX_BODY_BYTES = 64 * 1024;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

// ---------- Opstart ----------

await fsp.mkdir(USERS_DIR, { recursive: true });
let userCount = (await fsp.readdir(USERS_DIR)).filter((f) => f.endsWith('.json')).length;

// Spørgsmålsbanken læses igen, når filen ændres (fx efter "node build.js"), så nye spørgsmål kan gemmes.
const BANK_FILE = path.join(PUBLIC_DIR, 'data', 'questions.json');
let bank = { mtimeMs: -1, version: '', count: 0, ids: new Set() };
async function currentBank() {
  const { mtimeMs } = await fsp.stat(BANK_FILE);
  if (mtimeMs !== bank.mtimeMs) {
    const data = JSON.parse(await fsp.readFile(BANK_FILE, 'utf8'));
    bank = { mtimeMs, version: data.version, count: data.count, ids: new Set(data.questions.map((q) => q.id)) };
  }
  return bank;
}
await currentBank();

// ---------- Hjælpefunktioner ----------

function setSecurityHeaders(res) {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  // Uden includeSubDomains, så andre (evt. http-)tjenester på underdomæner ikke påvirkes.
  if (HSTS) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
}

function sendJson(res, status, body) {
  const data = Buffer.from(JSON.stringify(body));
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': data.length,
    'Cache-Control': 'no-store',
  });
  res.end(data);
}

const fail = (res, status, message) => sendJson(res, status, { fejl: message });

function clientIp(req) {
  if (TRUST_PROXY) {
    const forwarded = String(req.headers['x-forwarded-for'] || '').split(',').map((s) => s.trim()).filter(Boolean);
    if (forwarded.length) return forwarded[forwarded.length - 1];
  }
  return req.socket.remoteAddress || 'ukendt';
}

// Enkel rate limiting med faste tidsvinduer pr. IP og formål.
const rateWindows = new Map();
function rateLimited(ip, purpose, limit, windowMs) {
  const key = `${purpose}|${ip}`;
  const now = Date.now();
  const entry = rateWindows.get(key);
  if (!entry || now - entry.start >= windowMs) {
    rateWindows.set(key, { start: now, count: 1, windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateWindows) if (now - entry.start >= entry.windowMs) rateWindows.delete(key);
}, 60 * 1000).unref();

function bearerId(req) {
  const match = /^Bearer\s+(\S+)$/i.exec(String(req.headers.authorization || ''));
  const id = match ? match[1].toLowerCase() : '';
  return UUID_RE.test(id) ? id : null;
}

async function readJsonBody(req) {
  const type = String(req.headers['content-type'] || '');
  if (!/^application\/json(\s*;|$)/i.test(type)) throw Object.assign(new Error('Forkert indholdstype.'), { status: 415 });
  const declared = Number(req.headers['content-length'] || 0);
  if (declared > MAX_BODY_BYTES) throw Object.assign(new Error('For store data.'), { status: 413 });
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw Object.assign(new Error('For store data.'), { status: 413 });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw Object.assign(new Error('Ugyldig JSON.'), { status: 400 });
  }
}

// ---------- Brugerdata (én fil pr. bruger, skrives atomisk) ----------

const userFile = (id) => path.join(USERS_DIR, `${id}.json`);

async function readUser(id) {
  try {
    return normalizeData(JSON.parse(await fsp.readFile(userFile(id), 'utf8')));
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

async function writeUser(id, data) {
  const tmp = `${userFile(id)}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fsp.writeFile(tmp, JSON.stringify(data), { mode: 0o600 });
  await fsp.rename(tmp, userFile(id));
}

// Skrivninger til samme bruger køres efter hinanden, så to samtidige forespørgsler ikke overskriver hinanden.
const userLocks = new Map();
function withUserLock(id, task) {
  const previous = userLocks.get(id) || Promise.resolve();
  const next = previous.then(task, task);
  const tail = next.catch(() => {});
  userLocks.set(id, tail);
  tail.then(() => { if (userLocks.get(id) === tail) userLocks.delete(id); });
  return next;
}

const publicUser = (id, data) => ({ id, ...data });

// ---------- API ----------

async function handleApi(req, res, pathname) {
  const ip = clientIp(req);
  if (rateLimited(ip, 'api', RATE_API_PER_MIN, 60 * 1000)) return fail(res, 429, 'For mange forespørgsler. Vent lidt, og prøv igen.');

  if (pathname === '/api/status' && req.method === 'GET') {
    const { version, count } = await currentBank();
    return sendJson(res, 200, { ok: true, version, antal: count });
  }

  if (pathname === '/api/brugere' && req.method === 'POST') {
    if (rateLimited(ip, 'opret', RATE_NEW_USERS_PER_10MIN, 10 * 60 * 1000)) return fail(res, 429, 'Der er oprettet for mange brugere herfra. Prøv igen senere.');
    if (userCount >= MAX_USERS) return fail(res, 503, 'Der kan ikke oprettes flere brugere lige nu.');
    const id = crypto.randomUUID();
    const data = emptyData();
    await writeUser(id, data);
    userCount += 1;
    return sendJson(res, 201, publicUser(id, data));
  }

  if (pathname === '/api/mig' || pathname === '/api/mig/forsoeg' || pathname === '/api/mig/indstillinger') {
    const id = bearerId(req);
    if (!id) return fail(res, 401, 'Mangler eller ugyldigt bruger-id.');

    if (pathname === '/api/mig' && req.method === 'GET') {
      const data = await readUser(id);
      return data ? sendJson(res, 200, publicUser(id, data)) : fail(res, 404, 'Brugeren findes ikke.');
    }

    if (pathname === '/api/mig' && req.method === 'DELETE') {
      return withUserLock(id, async () => {
        try {
          await fsp.unlink(userFile(id));
          userCount = Math.max(0, userCount - 1);
        } catch (err) {
          if (err.code !== 'ENOENT') throw err;
        }
        res.writeHead(204, { 'Cache-Control': 'no-store' });
        res.end();
      });
    }

    if (pathname === '/api/mig/forsoeg' && req.method === 'POST') {
      if (rateLimited(ip, 'skriv', RATE_WRITES_PER_MIN, 60 * 1000)) return fail(res, 429, 'For mange gemninger. Vent lidt, og prøv igen.');
      const body = await readJsonBody(req);
      const { attempt, error } = validateAttempt(body, (await currentBank()).ids);
      if (error) return fail(res, 400, error);
      return withUserLock(id, async () => {
        const data = await readUser(id);
        if (!data) return fail(res, 404, 'Brugeren findes ikke.');
        applyAttempt(data, attempt, newAttemptId());
        await writeUser(id, data);
        return sendJson(res, 200, publicUser(id, data));
      });
    }

    if (pathname === '/api/mig/indstillinger' && req.method === 'PUT') {
      if (rateLimited(ip, 'skriv', RATE_WRITES_PER_MIN, 60 * 1000)) return fail(res, 429, 'For mange gemninger. Vent lidt, og prøv igen.');
      const body = await readJsonBody(req);
      const { settings, error } = validateSettings(body);
      if (error) return fail(res, 400, error);
      return withUserLock(id, async () => {
        const data = await readUser(id);
        if (!data) return fail(res, 404, 'Brugeren findes ikke.');
        data.indstillinger = settings;
        data.opdateret = new Date().toISOString();
        await writeUser(id, data);
        return sendJson(res, 200, publicUser(id, data));
      });
    }
    return fail(res, 405, 'Metoden er ikke tilladt.');
  }

  return fail(res, 404, 'Ukendt adresse.');
}

// ---------- Statiske filer ----------

const staticCache = new Map(); // filsti -> { mtimeMs, size, etag, body, gzip }

async function loadStatic(filePath) {
  const stat = await fsp.stat(filePath);
  if (!stat.isFile()) return null;
  const cached = staticCache.get(filePath);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) return cached;
  const body = await fsp.readFile(filePath);
  const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
  const compressible = /^(text\/|application\/(json|manifest)|image\/svg)/.test(type) && body.length > 1024;
  const entry = {
    mtimeMs: stat.mtimeMs,
    size: stat.size,
    type,
    etag: `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`,
    body,
    gzip: compressible ? zlib.gzipSync(body, { level: 9 }) : null,
  };
  staticCache.set(filePath, entry);
  return entry;
}

async function handleStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return fail(res, 405, 'Metoden er ikke tilladt.');
  }
  let relative;
  try {
    relative = decodeURIComponent(pathname);
  } catch {
    return fail(res, 400, 'Ugyldig adresse.');
  }
  if (relative.includes('\0') || relative.split('/').some((part) => part.startsWith('.'))) return notFound(res);
  if (relative.endsWith('/')) relative += 'index.html';
  const filePath = path.resolve(PUBLIC_DIR, '.' + path.posix.normalize(relative));
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) return notFound(res);

  let entry;
  try {
    entry = await loadStatic(filePath);
  } catch (err) {
    if (err.code === 'ENOENT' || err.code === 'ENOTDIR' || err.code === 'EISDIR') return notFound(res);
    throw err;
  }
  if (!entry) return notFound(res);

  const headers = { 'Content-Type': entry.type, 'Cache-Control': 'no-cache', ETag: entry.etag, Vary: 'Accept-Encoding' };
  if (req.headers['if-none-match'] === entry.etag) {
    res.writeHead(304, headers);
    return res.end();
  }
  const useGzip = entry.gzip && /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
  const body = useGzip ? entry.gzip : entry.body;
  if (useGzip) headers['Content-Encoding'] = 'gzip';
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

function notFound(res) {
  const body = Buffer.from('Siden findes ikke.');
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': body.length });
  res.end(body);
}

// ---------- Server ----------

const server = http.createServer(async (req, res) => {
  setSecurityHeaders(res);
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (pathname.startsWith('/api/')) await handleApi(req, res, pathname);
    else await handleStatic(req, res, pathname);
  } catch (err) {
    if (err.status) {
      if (!res.headersSent) fail(res, err.status, err.message);
      return;
    }
    console.error('Fejl ved forespørgsel:', err.message);
    if (!res.headersSent) fail(res, 500, 'Der opstod en fejl på serveren.');
    else res.end();
  }
});

server.headersTimeout = 15 * 1000;
server.requestTimeout = 30 * 1000;
server.keepAliveTimeout = 5 * 1000;
server.maxHeadersCount = 50;

server.listen(PORT, HOST, () => {
  console.log(`Eksamenstræningen kører på http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}/`);
  console.log(`${bank.count} spørgsmål indlæst · brugerdata gemmes i ${DATA_DIR}`);
  if (HOST === '127.0.0.1' || HOST === 'localhost') console.log('Kun tilgængelig fra denne computer. Sæt HOST=0.0.0.0 for at åbne for andre.');
});

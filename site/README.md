# Exam practice site – Forretningsforståelse (cybersikkerhed)

A Danish practice site for the written exam in *Forretningsforståelse*. The exam is 2 hours of multiple choice in different variants. The questions come from `../database` (see its README).

## What is on the site

| Tab | What it does |
|---|---|
| **Eksamen** | Simulates the exam in the old site's format. You get 130 random questions in 2 hours, or a short version with 50 questions in 45 minutes. Questions are single answer, multiple answer, ordering, matching (*Par*) or true/false (*Sand/falsk*): 18 ordering, 12 matching and 12 true/false per 130 questions (7, 5 and 5 in the short exam). The matching share is the same as in the exam pool. They are drawn from the 819 general questions, with the topics balanced in proportion to their size. There is a timer, an overview grid, free navigation and automatic hand-in when time runs out. An exam survives a page reload. |
| **Ekstra tid (ordblind)** | A checkbox on the Eksamen tab that adds 30 minutes to the exam. The choice is remembered for the user. |
| **Træning** | Practise the general questions by topic category and question type (single answer, multiple answer, ordering and *Par*, the matching type), 10/20/40/all questions. "Tjek svar" shows right or wrong and the explanation straight away. |
| **Moduler** | The questions tied to a specific module (M1–M10, M8A/M8B and M13–M17) and the Hvedebro case. A checkbox adds the general questions on the module's topics. |
| **Bogen** | The same for the textbook's chapters 1–7. |
| **Overblik** | The personal link, totals, categories sorted weakest first (each with a "Træn" button), accuracy per question type and per module/chapter, exam history (chart and table), the questions most often answered wrong, recent activity, and "Slet mine data". |

After every exam or practice session the results page shows the score, the correct/wrong/unanswered counts, time used and a bar per category. Below that, a **Forkerte svar** section and a **Rigtige svar** section are each folded per category, with your answer, the correct answer and the explanation for every question.

All text on the site is in Danish.

## Running it

```bash
node site/server.js
```

Then open <http://localhost:8080>. It needs Node.js 20 or newer and has no packages to install. By default the server only listens on 127.0.0.1. Settings are environment variables:

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `8080` | Port to listen on. |
| `HOST` | `127.0.0.1` | Set to `0.0.0.0` to accept connections from other machines. |
| `DATA_DIR` | `site/data` | Where user files are stored (`brugere/<uuid>.json`). Back this folder up. |
| `TRUST_PROXY` | off | Set to `1` behind exactly one reverse proxy. Rate limiting then uses the last address in `X-Forwarded-For`, which is the one the proxy added, so clients can't fake it. |
| `HSTS` | off | Set to `1` when the site is only served over HTTPS. The header has no `includeSubDomains`, so other subdomains are not affected. |
| `MAX_USERS` | `20000` | Upper limit on the number of users. |
| `RATE_API_PER_MIN` | `600` | API calls per minute per IP address. |
| `RATE_WRITES_PER_MIN` | `120` | Saved sessions and settings per minute per IP address. |
| `RATE_NEW_USERS_PER_10MIN` | `100` | New users per 10 minutes per IP address. A whole class on the school network shares one address, which is why the limits are generous. |

**Deploying:** use any host that runs Node, such as a small VPS, Render, Fly.io or Railway. Put it behind HTTPS, for example with Caddy or nginx as a reverse proxy, and set `TRUST_PROXY=1` and `HSTS=1`. Only the `site/` folder is needed in production.

**Static hosting** (for example GitHub Pages) also works if you upload `site/public/`. Without the server, results are kept only in that browser, and the personal link will not work on other devices. The Overblik tab says so.

## How users are identified

- On the first visit the server issues a random UUID v4 (122 random bits). The page moves it into the link, `https://…/#/<uuid>/eksamen`, and also remembers it in the browser, so the same device goes straight back to it.
- The link is the user's only key, with no names, e-mails or passwords. Anyone who has a link can see and change that user's results. The site tells users to bookmark the link and not share it.
- The UUID sits after the `#`, so browsers never send it with page requests and it does not appear in access logs or `Referer` headers. API calls send it in an `Authorization: Bearer` header.
- There is no admin panel and no endpoint that lists users or shows other users' data.

## Security measures

| Area | Measure |
|---|---|
| Browser | Strict Content Security Policy: same-origin scripts, styles and requests only, no inline code, no framing. Also `nosniff`, `Referrer-Policy: no-referrer`, COOP/CORP, `Permissions-Policy` and optional HSTS. No external fonts, scripts or trackers. |
| XSS | Every piece of text is inserted with `textContent` or DOM APIs. `innerHTML` is never used with data. |
| API input | JSON only, at most 64 KB. A finished attempt is validated field by field (types, lengths, timestamps, known question ids, no duplicates). Scores are recomputed on the server rather than trusted from the client. |
| CSRF | The API requires `Content-Type: application/json` and the `Authorization` header, and CORS is not enabled, so other sites cannot send requests on a user's behalf. |
| Abuse | Rate limits per IP (600 API calls/min, 120 saves/min, 100 new users per 10 min by default), a global user cap and request/header timeouts. |
| Storage | One file per user, written atomically (temp file + rename) with mode 0600. Writes for the same user are serialised. "Slet mine data" deletes the file. |
| Static files | Served only from `public/`. Dotfiles and path traversal (`..`, encoded or with backslashes) return 404. Only GET and HEAD are allowed. |

## API

| Method and path | Purpose |
|---|---|
| `GET /api/status` | Lets the page detect the server (`{ ok, version, antal }`). |
| `POST /api/brugere` | Creates a user and returns `{ id, … }`. |
| `GET /api/mig` | The caller's own data. |
| `POST /api/mig/forsoeg` | Saves a finished exam or practice session. |
| `PUT /api/mig/indstillinger` | Saves settings (`{ "ordblind": true }`). |
| `DELETE /api/mig` | Deletes the caller's data. |

All `/api/mig` calls need `Authorization: Bearer <uuid>`. A user file looks like this:

```json
{
  "v": 1,
  "oprettet": "2026-10-22T08:00:00.000Z",
  "opdateret": "2026-10-22T09:12:00.000Z",
  "indstillinger": { "ordblind": false },
  "historik": [
    { "id": "c14d5ccf93ef", "type": "eksamen", "titel": "Stor eksamen – 130 spørgsmål", "kilde": null,
      "start": "…", "slut": "…", "sekunder": 6120, "tidsgraense": 7200, "ekstraTid": false,
      "antal": 130, "besvaret": 128, "rigtige": 97, "svar": [["gb-001", 1], ["risk-019", 0], ["lov-008", 2]] }
  ],
  "stats": { "gb-001": [3, 2, 1761124320000, 1] }
}
```

In `svar`, 1 means right, 0 wrong and 2 unanswered. `stats[id]` holds the number of answers, the number right, the time of the last answer (ms) and whether the last answer was right. The history keeps the latest 300 sessions. The rules live in `public/js/progress.js`, which both the browser and the server use.

## Updating the questions

Edit `database/questions/*.md` and run:

```bash
node database/build.js
```

The build validates everything and writes `site/public/data/questions.json`. A running server picks up the new file automatically. Saved results keep working, because questions are referenced by id.

## Files

| Path | Content |
|---|---|
| `server.js` | The server: static files, API, security headers, rate limits. |
| `public/index.html` | Page shell. |
| `public/css/app.css` | Layout and light/dark theme. It recreates the old site's exam and practice layout, because the old site's `theme.css` was not in the folder. |
| `public/js/app.js` | Start-up, routing (`#/<uuid>/<tab>`), starting, resuming and leaving sessions. |
| `public/js/quiz.js` | The exam and practice screen, plus the results page. |
| `public/js/bank.js` | Loads the questions and picks questions for an exam or practice session. |
| `public/js/store.js` | Talks to the API, or falls back to browser storage without a server. |
| `public/js/progress.js` | Shared validation and statistics rules. |
| `public/js/views/` | The Eksamen, Træning, Moduler/Bogen and Overblik tabs. |

## Limitations

- Anyone with a user's link has full access to that user's results. That is the price of logging in with only a link.
- A lost link cannot be recovered, except from the same browser, which remembers the last user.
- Rate limits are kept in memory per server process.

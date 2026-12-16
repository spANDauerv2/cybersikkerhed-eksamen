# Question database – Forretningsforståelse (cybersikkerhed)

Practice questions for the exam in *Forretningsforståelse* (Professionsbachelor i cybersikkerhed, Erhvervsakademi Aarhus). The questions are in Danish. They were written from the course material in `../Data`: the slides for all modules (1–7, 8A, 8B, 9, 10 and 13–17), the teachers' multiple-choice sets, the Hvedebro case and the module cases, the guides in the supplementary material (SAMSIK, CFCS, Digitaliseringsstyrelsen), the Datatilsynet leaflet, the curriculum and the textbook *Cybersikkerhed – helt sikkert!* (Boman & Dirac, 2024). The website in `../site` uses them.

The bank has **1071 questions**: 726 single-answer, 127 multiple-answer, 59 ordering, 90 matching and 69 true/false. They are split into two kinds:

- **819 general questions (the exam pool).** These test the topics themselves, in the style of the old site, and never refer to a module, the book or a case. The exam simulation, the Træning tab and all guessing statistics use these.
- **252 source-specific questions.** These are about a module's own examples, exercises and cases (92), the book's cases, quotes, models and standards (chapters 1–7: 94), or the Hvedebro case (66). They are background knowledge, so the site shows them under Moduler and Bogen and not in the exam.

`rapport.md` has the breakdown by category, type, source and level.

## Files

| Path | What it is |
|---|---|
| `questions/*.md` | **The source.** One Markdown file per topic. Edit these, never the generated files. |
| `build.js` | Validates the source and generates the output. Plain Node.js, no packages. |
| `dist/questions.json` | The complete bank, pretty-printed. |
| `../site/public/data/questions.json` | The same data, minified, for the website. |
| `rapport.md` | Validation report: counts, errors and warnings, and how well "test-taking tricks" score. |

## Building

```bash
node build.js
```

That command validates everything and writes the two JSON files and `rapport.md`. Nothing is written if there are errors. Other options:

| Option | Effect |
|---|---|
| `--check` | Validate only, write nothing. |
| `--verbose` | Print every warning with file and line. |
| `--lengths [--exam]` | For each single-answer question (or only those in the exam pool), print the length rank of the correct option (1 = longest). |
| `--compare <file.js>` | Score the same guessing strategies on the old site's data, e.g. `"../Data/Old Site/quiz-data.js"`. |

## Source format

```text
# Title of the file (free text, ignored)

@area: grundbegreber

### gb-001
type: single
level: 1
topic: Forretningsforståelse
Q: Hvad er formålet med forretningsforståelse i en cybersikkerhedskontekst?
- [x] At se, hvor værdien skabes, så sikkerheden prioriteres dér
- [ ] At sikre, at virksomheden overholder de gældende lovkrav
- [ ] At kortlægge alle IT-systemer, så de beskyttes lige godt
- [ ] At vælge de mest avancerede tekniske sikkerhedsløsninger
E: Forretningsforståelse handler om at se, hvad der skaber værdi …

### str-014
type: sort
scope: book
ref: K1
Q: Sortér etagerne i bogens Sikkerhedshus …
```

- `@key: value` lines before the first `###` are defaults for the whole file. A question's own `key: value` lines override them.
- `### <id>` starts a question. Ids use lowercase letters, digits and hyphens, and must be unique. Each file has its own prefix (`gb-`, `bmc-`, `proc-`, `org-`, `oko-`, `rol-`, `lov-`, `str-`, `std-`, `risk-`, `lev-`, `ber-`, `adf-`, `trus-`, `mod-`, `prj-`, `hve-`).
- Metadata keys:

  | Key | Meaning |
  |---|---|
  | `type` | `single`, `multi`, `sort`, `match` or `tf` (true/false) |
  | `level` | 1 for concepts, 2 for understanding, 3 for application (case questions and calculations) |
  | `topic` | Free text |
  | `area` | One of the categories in `AREAS` at the top of `build.js` |
  | `tags` | Comma-separated |
  | `scope` | `exam` (the default), `module`, `book` or `case` |
  | `ref` | A module id from `MODULES` in `build.js` (`M1`–`M10`, `M8A`, `M8B`, `M13`–`M17`), `K1`–`K7` or `hvedebro` |

- `Q:` is the question text and `E:` the explanation. Both can continue on the following lines. Lines starting with `//` are comments.
- Write the correct option first if you like. The build shuffles the options with a fixed seed per id.

A `scope: module` question gets `ref` from its category if you leave it out (for example `organisation` → `M4`). A `scope: book` question needs `ref` when its category spans several chapters (`strategi` is chapters 1 and 2). `17-hvedebro.md` sets `@scope: case` for the whole file.

The answer lines depend on the type:

| `type` | Answer lines | Rules |
|---|---|---|
| `single` | `- [x] …` once, `- [ ] …` for the rest | At least 3 options, exactly 1 correct. |
| `multi` | `- [x] …` / `- [ ] …` | At least 2 correct and at least 1 wrong. Add "(Vælg alle rigtige)" to the question. |
| `sort` | `1. …`, `2. …` in the **correct** order | At least 3 unique items. Do not put numbers or times in the items that give the order away. |
| `match` | `- left => right` | At least 3 pairs, with unique left and right sides. |
| `tf` | `A: sand` or `A: falsk` | The `Q:` line is a statement, not a question. The site always shows the options "Sand" and "Falsk" in that order. Keep the bank close to 50/50, and use words like "kun" or "alle" in true statements as well as false ones; the build prints both shares. |

## Output format

```json
{ "version": "…", "count": 892, "areas": [ { "id": "grundbegreber", "name": "Grundbegreber i cybersikkerhed" } ],
  "modules": [ { "id": "M1", "no": 1, "title": "Intro til faget", "date": "2026-09-01", "areas": ["grundbegreber", "trusler", "projekter"] } ],
  "chapters": [ { "id": "K1", "no": 1, "title": "Strategi og Sikkerhedshuset", "areas": ["strategi", "modenhed"] } ],
  "cases": [ { "id": "hvedebro", "title": "Hvedebro Maskinfabrik" } ],
  "questions": [ … ] }
```

Every question has `id`, `type` (`mcq`, `sort`, `match` or `tf`), `area`, `scope`, `ref`, `topic`, `level`, `source`, `question`, `explanation` and optionally `tags`.

- `source` is the label the site shows above a question. For exam questions it is only the category name. For the others it is the module, chapter or case, for example "Modul 4 · Organisation".
- `mcq` questions also have `multi`, `options` and `correct` (indexes into `options`).
- `sort` questions have `items` in the correct order.
- `match` questions have `pairs`.
- `tf` questions have `options` (always `["Sand", "Falsk"]`) and `correct` (`[0]` for true, `[1]` for false).

The `areas` lists on modules and chapters say which categories' general questions belong to that module or chapter. The site uses them for the "Medtag generelle spørgsmål" checkbox.

## How guessing is prevented

The old bank could be passed by test-taking tricks: the correct answer was the longest option in 77 % of its single-answer questions. For every question, `build.js` now checks:

| Check | Flags a question when |
|---|---|
| `LÆNGSTE` / `KORTESTE` | The correct option is clearly the longest or the shortest (by more than 12 % / 20 % and at least 8 characters). |
| `MULTI-LÆNGDE` | In a multi-answer question, the correct options are on average much longer or shorter than the wrong ones. |
| `SPREDNING` | The longest option is more than twice as long as the shortest. |
| `ABSOLUT` | Two or more wrong options use absolute words (*altid, aldrig, kun, alle, ingen …*) and the correct one does not. |
| `FORBEHOLD` | Only the correct option is hedged (*typisk, ofte, primært …*). |
| `KILDE` | A general exam question mentions a module, the book, the case or its people. Rewrite it in general terms, or give it `scope: module/book/case`. |

The report also shows, for the exam pool and for the whole bank, where the correct answer falls in the length ranking of the options. The target is about 25 % per rank. The build also bans "alle ovenstående"-style options, duplicate options and leftover "A." labels.

Results for single-answer questions (from `rapport.md`):

| Strategy | Exam pool | Old site |
|---|---:|---:|
| Random guess | 25.0 % | 25.3 % |
| Always pick the longest option | 23.1 % | 76.7 % |
| Always pick the shortest option | 26.1 % | 6.4 % |
| Pick the option sharing most words with the question | 23.7 % | 27.4 % |
| Avoid options with absolute words | 25.8 % | 31.0 % |

When you add questions:

- **Wrong options must be plausible.** Use the same topic, a neighbouring concept, a reversed relationship, the wrong step of a model, or a calculation with a typical mistake. For calculations, the explanation says which mistake each wrong number comes from.
- **Keep the lengths even**, and vary which option is longest. Check with `node build.js --check --lengths --exam`.
- **Do not let tone give the answer away.** Avoid putting absolute words only in wrong options, and hedges only in the correct one.
- **Explain the wrong options too.** Explanations of exam questions may still say where a topic is covered (e.g. "Modul 4 …") as a study aid, but they should not depend on the case.

## Content decisions

- **Exam pool vs. background.** The real exam asks general questions, so references such as "ifølge bogen" or "Modul 3 nævner" were removed wherever the knowledge is general. Questions that only make sense with the slide, the book or the case were kept as `module`, `book` or `case` questions.
- **Ordering tasks.** 27 general ordering tasks were added (e.g. login steps, ROSI steps, NIS2 reporting, BIA, ransomware phases), so the exam can use about 18 ordering tasks per 130 questions, as the old site's big exam did. The exam also draws 12 matching tasks per 130 questions, the same share as in the exam pool.
- **ISO/IEC 27002:2022** has 93 controls in 4 themes. One of the teachers' older documents says 99; the bank uses 93.
- **SikkerDigital's "7 råd"**, which the old site used, have been replaced by the "9 råd om digital sikkerhed". The bank never asks about the numbered list.
- **NIS2.** The Danish NIS2 law took effect on 1 July 2025. Whether Hvedebro is covered directly is left open on purpose, as in the course exercise.
- **ROSI** follows module 5: `ROSI = (ALE × mitigeringsgrad − investering) / investering`, with `ALE = SLE × ARO`.
- **Only models that were taught.** Every name and term in the exam pool was checked against the course text (all slides, guides, the book and the curriculum). Questions on models the course never covered were removed: Lewin, ADKAR, Scrum roles and events, Kanban, PRINCE2, the V-model, the SANS incident-response phases, the CFCS threat-level scale, whaling, tailgating and credential stuffing. Change management uses Kotter's 8 steps, and the maturity scale is the course's own: begyndende, delvis, defineret, styret, optimeret.
- **No case or real-world details in the exam.** Exam questions use general situations. Questions that retell the Hvedebro case (e.g. the consulting firm monitoring the robots) or a real incident (e.g. the 27 schools) were moved to the case or module sections. The module cases (EAAA Robotics, TechSafe, Nordtek, COMTEK, SkyHost) are only used for module questions.
- **No paragraph or article numbers.** Exam questions ask about the content of a rule, not where it stands: no "§ 6, stk. 1", "GDPR art. 30", "bilag 1" or ISO clause numbers. Questions that only tested such numbers (matching GDPR article numbers, Annex A control numbers) were removed. Explanations may still mention the reference as a study aid.
- **Standards: only ISO 27001, ISO 27002 and NIS2 in the exam.** The class worked mainly with ISO 27001 and NIS2 and a little with ISO 27002. Questions about other specific standards (ISO 27005, 27701, 27017, 22301, 22317, 31000, 9001, IEC 62443, NSIS, COBIT, ITIL) were moved to the book chapter or module they come from, or reworded so they test the taught concept without the standard's name (e.g. the risk-assessment activities from Modul 13). Distractors don't name such standards either.
- **CIS18 only in Modul 8B.** CIS18 was not worked with in class, so its questions (controls, safeguards, implementation groups) are under Modul 8B and not in the exam pool.
- **Ordering tasks must not give the order away.** Items carry no numbers, tier labels or words like "tidlig"/"endelig" that reveal their position (calculation tasks keep the numbers they need).
- The teachers have not reviewed the questions. If a question conflicts with what is taught, the teaching wins.

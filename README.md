# Cybersikkerhed eksamen – Forretningsforståelse

A Danish practice website for the written exam in *Forretningsforståelse* (Professionsbachelor i cybersikkerhed). It has an exam simulation on time (130 questions in 2 hours, or 50 in 45 minutes), training by topic and question type, sections for the modules, the book and the Hvedebro case, and a personal overview. All text on the site is in Danish.

## Two ways to run it

| | GitHub Pages | Your own server (`node site/server.js`) |
|---|---|---|
| Setup | Push the repository; GitHub publishes it. | Node.js 20+ on your own computer. |
| Where results are saved | Only in the visitor's browser, on that device. | On the server, under a personal link that works on every device. |
| Cost | Free (public repository). | Your own hardware. |

The site works out which mode it is in. If the server API doesn't answer, it saves results in the browser and says so on the page.

## Publish on GitHub Pages

1. Create a new repository on GitHub, e.g. `cybersikkerhed-eksamen`. On a free account, GitHub Pages needs it to be **public**.
2. Push this folder to the repository's `main` branch. The commands are in the next section.
3. On GitHub, go to **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Go to the **Actions** tab. If the run *Udgiv på GitHub Pages* failed because Pages wasn't enabled yet, open it and click **Re-run all jobs**.
5. When the run is green, the site is at `https://<your-username>.github.io/<repository-name>/`. The link is also shown in **Settings → Pages**.

Every later push to `main` rebuilds the question bank (`node database/build.js`) and publishes the site again. The run fails, and the old version stays online, if the question bank has errors.

### Push the folder with git

Run these in this folder (replace `<your-username>` and `<repository-name>`):

```sh
git init -b main
git add .
git commit -m "Første version"
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

If you upload with the web page instead (**Add file → Upload files**), make sure the hidden folder `.github` comes along. Without it, GitHub has no instructions for publishing the site.

## Run it locally

```sh
node site/server.js
```

Then open <http://localhost:8080>. It needs Node.js 20 or newer and has no packages to install. Results are saved in `site/data/`, which git ignores. See [site/README.md](site/README.md) for settings.

## Change the questions

The questions are Markdown files in `database/questions/`. After a change:

```sh
node database/build.js --check --verbose
node database/build.js
```

The first command validates the bank, including the anti-guessing checks. The second writes `site/public/data/questions.json`, which the site loads. The format and the content rules are described in [database/README.md](database/README.md).

## What is in the repository

| Path | Content |
|---|---|
| `site/` | The website and its server (Node.js 20+, no packages). `site/public/` is what GitHub Pages publishes. |
| `database/` | Question sources, the build script and the validation report (`rapport.md`). |
| `.github/workflows/pages.yml` | Builds the question bank and publishes `site/public/` to GitHub Pages. |

The course materials (slides, book extracts, Canvas files) and any user data are not part of the repository.

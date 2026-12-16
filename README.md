# Shaheen Ismail: Portfolio

Personal portfolio built with **React + Vite + TypeScript + Tailwind CSS v4 + Motion + Lucide**.
Live site: https://shaheenismail.github.io/

## Deploy to GitHub Pages (no local setup needed)

1. Create a **public** repository named exactly `shaheenismail.github.io` on GitHub.
2. Upload all files from this folder to the repo's `main` branch.
3. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" workflow runs on every push to `main`.
   When it turns green, the site is live at https://shaheenismail.github.io/.

During each deploy the workflow runs `scripts/fetch-icons.mjs`, which downloads the official
app icons from the public App Store and Google Play listings. If an icon can't be fetched, the
site shows a branded placeholder, so the build never breaks.

> Using a different repo name (for example `portfolio`)? Change `base` in `vite.config.ts` to
> `'/portfolio/'` and update the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Editing content

All content lives in `src/data/`:

| File | What it controls |
|---|---|
| `profile.ts` | Name, contact details, links, nav |
| `skills.ts` | Skill groups (mark in-progress items with `learning: true`) |
| `experience.ts` | Roles and education |
| `projects.ts` | Project names, descriptions, featured flag |
| `stores.json` | App Store, Google Play and web URLs (one entry per app) |

To add an app: add its links to `stores.json` and an entry to `projects.ts` with the same `id`.

## Optional: run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run icons    # fetch official app icons into public/app-icons
```

## Structure

```
src/
  components/  layout/ ui/ sections/ projects/
  data/        typed content + stores.json
  hooks/       useActiveSection
  lib/         cn(), asset()
public/        favicon, og-image, CV PDF, 404.html, robots, sitemap
scripts/       fetch-icons.mjs
.github/workflows/deploy.yml
```

# Portfolio docs guide

**Last Updated:** 2026-11-28

<!-- fleet:node-26-13-1 v1 --> Node 26.13.1 LTS (.nvmrc), packages latest — 2026-11-16

This public Docusaurus repository is the docs and comparison surface of the portfolio at `https://aoneahsan.com`. The app's approved Comparison Hub wording in `../aoneahsan-portfolio/src/i18n/locales/en.json` and its Story Bible govern the case pages. Verify facts and checked dates before revising them.

Source is on `main`; the static build is published manually to `gh-pages` on GitHub Pages. No GitHub Actions, Firebase hosting or force pushes. `docs.aoneahsan.com` has verified DNS, HTTPS and live pages; verify the published output again after each deployment.

Use Node 26.13.1 LTS (`.nvmrc`), Yarn 4, `yarn install --immutable`, `yarn typecheck` and warning-free `yarn build`. The site has local search and both light and dark themes. Keep all public pages, their descriptions, the sitemap, feed and `llms.txt` aligned. Do not commit secrets, `.env`, `node_modules`, `.docusaurus`, or `build/` to `main`. Root guidance and public source files live in their fixed paths. The owner works on `main` directly; other contributors use pull requests.

## Context optimization record

| Field | Value |
|---|---|
| Last optimized | 2026-11-28 |
| Next routine optimization eligible | 2026-12-28 |
| Guide bytes | 1,643 B |
| Covered subtree | This docs repository; the app and parent kit have separate stamps |
| Method | Verified the guide pair, current live domain and bounded startup routing |
| Fleet record | `/home/ahsan/Documents/01-code/docs/tracking/project-context-budget-tracker.json` |

## Ten languages (2026-12-23)

English is the source; the other nine live in `i18n/<code>/`, written by hand (glossary: `../aoneahsan-portfolio/docs/i18n/GLOSSARY.md`), never by a translation service.

- Change an English page, `src/i18n/en.json`, a nav or footer label, or a product's `card` or `question` in `src/data/ecosystem.json` → change all nine in the same commit. `yarn seo:contract` fails on a missing string, page, placeholder or `hreflang`, or a long line left in English.
- Translated pages keep the English page's line count and its heading anchors: `<!-- #slug -->` in `.md`, `{/* #slug */}` in `.mdx`.
- The languages are listed in `src/i18n/languages.json`. `yarn build` builds each in its own process, because the search plugin keeps the first language's rules for a whole process; `plugins/locales-finish.mts` then joins them into one `sitemap.xml`.
- `future.v4.useCssCascadeLayers` stays `false`: with it on, `custom.css` and the site's fonts lose to the theme.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |

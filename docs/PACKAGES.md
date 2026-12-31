# Packages — aoneahsan.com docs

Last Updated: 2027-01-01

Node 26.13.1 LTS (`.nvmrc`, `engines.node >=26.13.1`), Yarn 4.18.1 (`packageManager`), `node-modules` linker,
`npmMinimalAgeGate: 0`. Upgraded with `npx -y npm-check-updates -u`, latest stable. This file is excluded from the
published site (`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-content-docs`, `preset-classic`, `theme-common` | 3.10.2 | runtime | The site generator, Rspack build, docs and theme |
| `@docusaurus/plugin-client-redirects` | 3.10.2 | runtime | 301-equivalent pages for the retired `/tags/*` addresses (`plugins/seo-redirects.mts`, aoneahsan-portfolio-docs#1) |
| `@easyops-cn/docusaurus-search-local` | 0.55.3 | runtime | Offline search, no third-party service |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `react` / `react-dom` | ^19.3.1 | runtime | The UI runtime |
| `@docusaurus/module-type-aliases`, `theme-classic`, `tsconfig`, `types` | 3.10.2 | dev | Types and the base tsconfig for `yarn typecheck` |
| `@types/node` | ^26.6.12 | dev | Node types for the config and the feed plugin |
| `@types/react` | ^19.3.4 | dev | React types |
| `typescript` | 7.1.2 checks, 6.0.2 beside it for the linter | 2026-12-31: `@typescript/native` is TypeScript 7; `typescript` is the 6.0 package `typescript-eslint` and `cap` still load. One TypeScript again when `typescript-eslint` runs on 7 |  |

## 2027-01-01: every package at its latest

- **`package.json`:** 4 updated; majors: `typescript` ~6.0.3 → ~7.1.2.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- Packages on the latest versions of 31 December 2026: TypeScript 7 for checking.
- This section replaces older notes below that say otherwise.

## Pins and workarounds

- `typescript ~6.0.3`: the fleet holds TypeScript 6 (ledger `~/.claude/rules-detail/package-version-known-issues.md`).
- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.

## History

- 2026-12-23 — `@types/node` 26.6.12 and `@types/react` 19.3.4. Removed `prism-react-renderer` and `@docusaurus/theme-mermaid`: no page
  has a code block to colour or a diagram. The theme still depends on the highlighter, so `docusaurus.config.ts` leaves its start-up module
  out and `src/theme/CodeBlock` draws a plain block. The first script fell from 552 to 440 KB. If a page ever needs coloured code, remove both.
- 2026-12-02 — Direct dependency audit found only the two type-package patch updates above. Forced TypeScript build and Docusaurus build passed; the SEO contract verified 44 pages, 35 sitemap URLs and 7 redirects. Added `typecheck:clean` and `gates` so dependency changes cannot pass on stale TypeScript build state. Browser render and publication remain pending the controlled browser gate.
- 2026-11-27 — `@docusaurus/plugin-client-redirects` 3.10.2 added (same release as core) for the retired tag pages; `build` now ends with `yarn seo:contract`.
- 2026-11-16 — Node 26.13.1 LTS pass: `.nvmrc` created at 26.13.1, `engines.node` `>=22` → `>=26.13.1`,
  `@types/node` ^24.10.0 → ^26.6.6. Every other package was already on its latest stable.

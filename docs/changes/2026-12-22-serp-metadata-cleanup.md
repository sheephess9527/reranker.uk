# 2026-12-22 — Full-Site SERP Title/Description Tightening & Automated `check:meta` Gate

## Motivation (Google Search Console Diagnostics)
- `reranker.uk` average Google position improved from `#15–28` to `#6–9`, yet high-impression model pages had near-zero CTR:
  - `/models/qwen-reranker`: `589` impressions, `2` clicks (`0.34%` CTR)
  - `qwen reranker` & `bge reranker` queries: `70+` impressions each, `0` clicks
- Baseline audit across all `72` built pages (`36` EN + `36` ZH) found **92 metadata problems**: `29` EN titles `>60` chars, `30` EN descriptions `>160` chars (up to `269` chars, truncating `sentence-transformers quick start`, `vs bge`, and benchmark highlights), plus oversized ZH titles/descriptions and duplicate `| reranker.uk` suffixes on `privacy`.

## Changes Made
1. **Rewrote EN (`src/pages/**/*.meta.json`) & ZH (`src/i18n/*.js`) titles and meta descriptions across 35 page pairs**:
   - Priority CTR upgrades:
     - `/models/qwen-reranker`: leads with `0.6B/4B/8B`, `Benchmarks & Code`, the verified `4B beats 8B on English (MTEB-R {{fact:qwen3-reranker-4b.mteb_r}})` takeaway, `vs bge-v2-m3`, and Python quick start.
     - `/models/bge-reranker`: puts `bge-reranker-v2-m3` directly in the title and surfaces CPU readiness + sourced BEIR scores (`{{fact:bge-reranker-v2-m3.beir}}` / `{{fact:bge-reranker-v2-gemma.beir}}`), Python code, and `vs Qwen3`.
     - `/models/qwen3-vl-reranker`, `/guides/compare-rerankers`, `/models/`, `/`, and all remaining model, tool, and guide pages brought cleanly inside `<=60` title width and `60–160` description width without dropping keywords (`百炼`, `Cohere`, `Voyage`, etc.) or hardcoding unverified figures.
   - Fixed duplicate brand suffix on `privacy` (`Privacy — reranker.uk | reranker.uk` → `Privacy | reranker.uk`, `隐私说明 | reranker.uk`).
2. **Added `scripts/check-meta.mjs` and wired `check:meta` into `package.json` (`npm run check`)**:
   - Enforces non-empty, unique per-locale titles (`<=60` display width, CJK=2 / ASCII=1) and descriptions (`60–160` display width), no duplicate brand suffix, and no unresolved `{{fact:...}}` tokens across all built HTML files in `public/`.
3. **Regenerated OG cards & updated changelog/RSS**:
   - Rebuilt `public/`, ran `npm run og` (`scripts/og-images.mjs` + rebuild) so `data/og-images.json` and `public/assets/og/*.jpg` stay in sync with the new descriptions.
   - Added `2026-12-22-serp-meta` entry in `src/pages/changelog.html`, `src/i18n/changelog.js`, and `public/changelog.rss`.

## Verification
- `npm run build && npm run og`
- `npm run check` (`build` + `check:links` + `check:ld` + `check:meta`): `0` errors across `72` HTML files and `106` JSON-LD blocks
- `npm run check:og`, `npm run check:zh`, `npm run check:i18n`
- `npm test` (full Playwright suite)

## Handoff Notes
- **Done:** All 72 EN/ZH pages pass `check:meta`, `check:ld`, `check:links`, `check:og`, and `npm test`.
- **Traps to avoid:** Whenever editing any page's `meta.description` or `src/i18n/*.js` `_desc`, always run `npm run build && npm run og` so `data/og-images.json` and `public/assets/og/*.jpg` stay synchronized for `npm run check:og`. Keep all benchmark numbers in descriptions backed by `{{fact:...}}` tokens from `data/models.json`.

# reranker.uk

Educational resource on rerankers for retrieval and RAG, with a live in-browser cross-encoder demo.

- **Live site:** https://reranker.uk
- **Chinese:** https://reranker.uk/zh/
- **Repository:** https://github.com/sheephess9527/reranker.uk
- **Workers preview:** https://reranker.sheephess44.workers.dev

---

## Build

```bash
npm install                     # node-html-parser, used to pre-render /zh/
npm run build                   # assemble public/ (36 en + 36 zh pages) + sitemap
npm run dev                     # rebuild on src/ changes
npm run check                   # build, then verify no internal link is broken
npm run check:i18n              # legacy: report untranslated model-page strings
node scripts/check-zh-coverage.mjs   # report English prose left on /zh/ pages
```

**Rule:** edit `src/` only. Everything in `public/*.html`, `public/sitemap.xml`
and `public/llms.txt` is generated — hand edits are overwritten on the next
build. Static assets under `public/assets/`, plus `robots.txt` and
`changelog.rss` and `news.rss`, are the exception and are edited directly.

CI rebuilds the site and rejects changes to committed generated HTML, search
index, `llms.txt` or `_headers`. Commit the build outputs with their source edits:
otherwise the test build can pass while a static deployment still serves old
pages. `sitemap.xml` is excluded from this drift check because its dates depend
on checkout history; it is still built and checked for valid internal links.

### How a page is assembled

```
src/
  partials/
    head-open.html       # DOCTYPE + shared <head>, locale-aware
    nav.html             # Sticky nav + Search + Day/Night/Auto controls
    footer.html          # 4-column footer + script injection
  pages/
    *.html               # <main>…</main> only
    *.meta.json          # title, description, canonical, head_extra, page_scripts
  i18n/
    shared.js            # nav/footer keys
    <page>.js            # per-page Chinese dictionary (build input, not shipped)
scripts/
  build.mjs              # assemble → public/ + public/zh/ + sitemap.xml + sticky 2-col TOC
  check-links.mjs        # broken internal links
  check-zh-coverage.mjs  # untranslated prose on /zh/
```

For each source page the build emits **two** pages — English at `/x` and Chinese
at `/zh/x` — and per page it:

1. pre-renders the Chinese copy by applying `src/i18n/` dictionaries (keyed
   lookups first, then the legacy innerHTML map), the same order the old runtime
   engine used;
2. prefixes internal links with `/zh` and rewrites absolute `reranker.uk` URLs
   inside JSON-LD;
3. sets a self-referencing canonical plus `en` / `zh-Hans` / `x-default`
   hreflang;
4. injects a `BreadcrumbList` when the page's meta doesn't already declare one;
5. marks the active nav item, points the locale toggle at the counterpart URL,
   and wraps any `<article class="article">` with a `.toc` into a two-column
   desktop layout with a sticky table of contents (`applyDocLayout`);
6. records a sitemap entry, with `lastmod` read from the file's last commit.

The run also emits `public/llms.txt`, a plain-text map of the site for
assistants that read one before citing a source. It is generated from the same
page tree, so it cannot drift; adding a page to `src/pages/` is enough.

A file that exists once for the whole site rather than per locale — `sitemap.xml`,
`robots.txt`, `changelog.rss`, `llms.txt`, anything under `/assets/` — must be
listed in `LOCALE_NEUTRAL` in `scripts/build.mjs`, or links to it from a Chinese
page get rewritten to a `/zh/` path that does not exist.

### Interactive pages

Four pages carry their own client-side logic and are not just prose:

| Page | Script | Notes |
|------|--------|-------|
| `/demo` | `public/assets/js/demo.js` | Cross-encoder in the browser. Deep links: `?s=<preset>` for a built-in scenario, `?q=&docs=` for literal contents, `?m=`/`?m2=` for models, `?z=` for gzipped state. An untouched preset shares as the short `?s=` form. |
| `/reranker-picker` | `public/assets/js/picker.js` | Four-question scenario matcher; narrows pre-rendered recommendation blocks client-side and degrades to the full list without JS. |
| `/rerank-cost-calculator` | `public/assets/js/cost-calculator.js` | Per-token, per-search and per-query pricing across USD and CNY vendors, driven by `{{fact:...}}` attributes from `data/models.json`. |
| `/ndcg-calculator` | `public/assets/js/ndcg-calculator.js` | Client-side NDCG@k, MRR and Hit@1 calculator with per-query table. |

### Bilingual (EN / 中文)

Language is decided by the **URL**, not by `localStorage`. `/x` is English,
`/zh/x` is Chinese, the nav toggle is a real `<a>` between the two, and both
carry hreflang pointing at each other.

Because translation happens at build time, the dictionaries never reach the
browser. When you change an English string you orphan its translation — run
`node scripts/check-zh-coverage.mjs` after content edits and add the missing
key to the relevant `src/i18n/<page>.js`. It reports long English prose,
and any table cell, heading, pill or list item that reads the same as on
the English page and still has a plain English word in it; a name that
should stay English is marked by mapping it to itself in the dictionary. The dictionary key is the element's
**normalised inner HTML** from the English build.

Changing only a link *target* is handled for you: the build retries the lookup
with hrefs blanked out and repoints the links inside the translation. It gives
up if the two sides carry a different number of links, so a restructured
paragraph still shows up in the coverage report rather than silently acquiring
the wrong targets.

---

## Maintaining benchmarks

Review the models table each quarter (target: **Nov 2026**, then Feb/May/Aug):

1. Run `npm run check:sources` (or read the daily workflow's `sources` job) and
   re-read the two figures it can't check (BAAI's, published only as an image).
2. Where a vendor publishes no comparable figure, write **not published** — do
   not substitute a number from a different protocol without marking it `*`.
   There is no common BEIR protocol to fall back on: BAAI average 15 datasets
   over bge-large-en-v1.5's top 100. Jina's 2026 table 6 uses 13 datasets
   and jina-embeddings-v5-text-small's top 100; its older v3 experiment uses
   jina-embeddings-v3 (and v1 used 17 datasets). Keep each experiment's
   attribution and protocol separate, including mixedbread's own set.
3. Spot-check pricing and billing units against the current model's source:
   Cohere Rerank 5 and Voyage bill per token. Cohere Rerank 4's per-search
   quotation (one query + up to 100 docs) is historical, not current pricing.
4. Update the checked facts’ `verified_on` in `data/models.json`, add a
   changelog entry and an item in `public/changelog.rss`.

### `data/models.json` — sourced numbers, not hand-typed ones

The models table indexes sourced facts with a `protocol_id` and a
`language_key`. Shared settings live under `_benchmark_protocols`. Use
separate protocol IDs for different candidate pools, dataset subsets, language
directions, metrics, or aggregation rules, even when the benchmark names match.
A language filter matches a published split or aggregate. Model language
support is maintained separately. Fill `evaluated_on` only when the original
source discloses the test date, and use `source_revision` for a known source
revision. Add a scoped `check_pattern` for new numeric results.

A benchmark number that's typed directly into a page drifts silently: a model
gets superseded, the page doesn't, and nothing notices (this happened —
`mxbai-rerank-large-v1`'s BEIR figure sat at an unsourced ~62.1 for months;
mixedbread's own numbers put it at 49.32). Any number that's been through this
once goes in `data/models.json` instead — `{value, source_url, protocol_note?,
verified_on}` per fact — and pages reference it with a `{{fact:<model
id>.<field>}}` token that `scripts/build.mjs` resolves at build time:

- No `source_url` → the build throws. A number with nowhere to point doesn't
  ship.
- `verified_on` older than 6 months → a build-time console warning (not a
  failure — it's a nudge for the next quarterly review, not a gate).
- `protocol_note` present → the rendered number always gets a trailing `*`,
  so a reader can't miss that it isn't the same protocol as its neighbours.

`scripts/check-sources.mjs` closes the other half of the loop: the build knows
a source exists, not what it says. The script fetches every `source_url` (or
`check_url`, e.g. a raw README) and fails if the value no longer appears there
as a standalone number — or, with `check_pattern`, if a regex pinning the value to
its row no longer matches (a bare "0.05" proves nothing on a price list).
`check_raw` matches against the raw HTML instead, for pages that ship their
numbers as embedded JSON and render them client-side. It needs open internet, so it runs in the daily
real-network workflow, not on PRs. A figure that only exists in an image is
marked `check: "manual"` with a `check_note` saying where to look; the script
prints it on every run so the skip is never silent.

**When a vendor withdraws a published figure.** On 30 December 2026
`contextual.ai/pricing` and `docs.contextual.ai/api-reference/rerank/rerank`
began redirecting to a contact-only page at `contextual.ai` (HTTP 307, no
prices or documentation; re-checked 31 December 2026) and
`api.contextual.ai/v1/rerank` answered 503. No vendor announcement was found,
so current terms are unconfirmed and the site makes no shutdown claim. The
four `contextual-rerank-api` facts (v2 and v2-mini rates, 8,000
tokens for the query, instruction and document combined, 400,000 request
tokens) are `check: "manual"` with a `check_note`, and
their `source_url` is the Wayback copy that still shows the figure — the
pricing page (8 December 2026) or the API reference (6 November 2026). The
model guide, comparison table and cost calculator show a bilingual notice
that these are the last documented figures. Keep them manual until the
vendor publishes a live page again; do not point the machine check at the
redirecting URLs.

Every number in the `/models/` BEIR column now comes from here (as of Oct
2026). Other hand-typed figures elsewhere on the site still follow the
quarterly-review process above.
Migrating a row: add its facts to `data/models.json`, replace the literal in
`src/pages/` with the token, rebuild, and confirm the number renders
unchanged (or corrects, if that's why you're touching it).

### Measuring the demo

`npm run measure:latency` (after `npm run build`) loads the live demo in
Chromium and times each browser model: the cold first run (download + 10
passages), then the median of 5 warm runs at 10 and 30 passages, plus the
download size the demo reports. It needs open internet, so run it from a
`workflow_dispatch` of the real-network workflow (add it as a step) or a
machine with access. The figures the site quotes live in `data/models.json`
(`browser_*` fields, `check: "manual"`) with the run URL as their source —
update them from a new run rather than editing pages.

`ISOLATION=both` runs every model twice on the same machine, once as served
and once with COOP/COEP stripped from the page response, to measure what
cross-origin isolation buys (Oct 2026: ~1.9x on 4 vCPU).

### Cross-origin isolation on the demo

`/demo` and `/zh/demo` send `Cross-Origin-Opener-Policy: same-origin` and
`Cross-Origin-Embedder-Policy: credentialless`, so ONNX Runtime Web can use
SharedArrayBuffer and score on several threads. `credentialless` needs nothing
from jsDelivr or HuggingFace; a browser that doesn't support it stays
single-threaded. The threaded runtime loads through a `blob:` URL, so those
two pages replace the site-wide CSP with one that adds `blob:` to
`script-src`, using Cloudflare's `! Header-Name` detach syntax in `_headers`
(`scripts/serve.mjs` mirrors it). The daily `headers` job checks both on the
live site.

### Verified October 2026

Checked against the primary sources on a GitHub runner (this sandbox can't
reach HuggingFace or arXiv), via `check-sources.mjs --verbose`.

| Model | What was confirmed |
|-------|--------------------|
| bge-reranker-v2-m3 | BEIR corrected from an untraceable ~60.1 to BAAI's own 55.36 (FlagEmbedding `research/llm_reranker`, image table `BEIR-bge-en-v1.5.png`) |
| bge-reranker page | Whole benchmark table rebuilt: v2-m3 55.36 and v2-gemma 60.71 BEIR; base 65.42 and large 66.10 C-MTEB reranking (BAAI publish no BEIR for v1). The old MS MARCO column had no source and is gone. Sizes were parameter counts written as MB |
| jina-reranker-v3 | 61.94 confirmed on the model card, arXiv abstract and jina.ai; the arXiv v4 full text says 61.85. Protocol: 13 BEIR datasets, top 100 from jina-embeddings-v3 |
| jina-reranker-v1-tiny-en | 48.54 on 17 BEIR datasets (model card). The table's sort key had carried an unsourced 55 |
| ms-marco-MiniLM-L-6-v2 | 48.64, third-party — Jina's v1 model card measured it; its own authors publish no BEIR average |
| jina-reranker-v3.5 | Added. 0.6B (596.8M), CC BY-NC 4.0, announced Aug 2026; 63.20 BEIR on Jina's 2026 protocol (13 datasets, top 100 from jina-embeddings-v5-text-small). Same run: v3 62.10, Qwen3-Reranker-4B 62.28 — so "v3 beats Qwen3-4B" (from the 2025 run: 61.94 vs 61.16) was withdrawn |
| Jina licences | v2-base-multilingual, v3, v3.5, m0: CC BY-NC 4.0; v1 tiny/turbo: Apache 2.0 (HF API `cardData.license` and jina.ai FAQ). `jina-reranker-v1-base-en` returns 401 on the HF API — no longer public |
| Jina pricing | Only what jina.ai serves as text: free trial tokens on new keys, then packages; new pricing model since 6 May 2025; rate limits 100/500/5,000 RPM. Package prices render client-side, so none are quoted |
| Other licences | bge-reranker-base/large MIT; bge v2, Qwen3-Reranker, mxbai v1/v2, gte-modernbert, ms-marco MiniLM Apache 2.0; nemotron-rerank "other" (NVIDIA licence) |
| mxbai-rerank-large-v1 | 435M parameters per HF safetensors metadata; mixedbread's README says 1.5B |
| Cohere pricing | $2.50 / $2 per 1K searches (Pro / Fast), 32,768 context — from the JSON embedded in cohere.com/pricing (the price cards render client-side, hence `check_raw`). Search unit per the same page's FAQ: 1 query + up to 100 docs, docs over 500 tokens incl. query split and counted per chunk. **Reverses the Sep 2026 "chunking myth" note.** Trial keys: 1,000 calls/month, not for production (docs/rate-limits) |
| Voyage rerankers | rerank-3 / -lite are current and recommended (docs/reranker), $0.05 / $0.02 per 1M tokens with 200M free each; rerank-2.5 / -lite are "older models", same price, no free tokens per the price table (one stale sentence on the same page still says otherwise). Batch API 33% off, listed for rerank-2.5 / -lite only; instructions documented for 2.5 only |
| Qwen3-Reranker | MTEB-R 65.80 / 69.76 / 69.02 (0.6B / 4B / 8B), Qwen's own, top 100 from Qwen3-Embedding-0.6B; 8B leads CMTEB-R, MMTEB-R, MLDR, Code; 4B leads FollowIR. Instruction-aware; CrossEncoder-loadable. The old "~0.48 on BEIR" had no source |
| gte-reranker-modernbert-base | 149M, 8192 context, Apache 2.0, English; BEIR 56.19 on its card (protocol unstated). "Ties nemotron on Hit@1" had no source |
| llama-nemotron-rerank-1b-v2 | 1.2B, 8192 tokens, 26 languages evaluated, OpenMDW-1.1 + Llama 3.2 licence, commercial use allowed. Card reports pipeline Recall@5 only; the old "Hit@1 83.0" had no source |
| Contextual AI Rerank v2 | Open weights since Aug 2025: 1B / 2B / 6B, CC BY-NC-SA 4.0, 100+ languages, 32K context, instruction-following. The table had it as an English-only hosted API |

### Verified September 2026

| Model | What was confirmed |
|-------|--------------------|
| mxbai-rerank-large-v1 | BEIR figure corrected from an unsourced ~62.1 to mixedbread's own 49.32 (their cross-generation comparison table); confirmed English-only |
| mxbai-rerank-base-v2 / large-v2 | New generation, Qwen2.5-based, Apache 2.0, 0.5B/1.5B, 100+ languages incl. Chinese, BEIR 55.57/57.49 — added to the table, which previously carried only the v1 family |

### Verified August 2026

| Model | What was confirmed |
|-------|--------------------|
| Cohere Rerank 4 | `rerank-v4.0-pro` / `rerank-v4.0-fast`, released Apr 2026, 32k context, 100+ languages, $0.0025 / $0.002 per search |
| Voyage rerank-2.5 | `rerank-2.5` / `-lite`, 32k context, instruction following, $0.05 / $0.02 per 1M tokens, first 200M free |
| Jina Reranker v3 | 0.6B listwise on Qwen3-0.6B, 61.94 BEIR nDCG@10, 64 docs in a 131K context (superseded Oct 2026 — see above) |
| llama-nemotron-rerank-1b-v2 | 1.2B, 83.0 Hit@1 / 88.3 Hit@10 on NVIDIA's QA protocol |
| gte-reranker-modernbert-base | ~149M, ties nemotron-1b on Hit@1 |
| Qwen3-Reranker | Apache 2.0, 0.6B/4B/8B, 32K context; 4B reported ~0.48 ahead of 8B on BEIR |

---

## Testing

`npm test` runs a Playwright smoke test of the live demo (`tests/demo.smoke.spec.js`)
against a fake `transformers.js` module — no real download, so it runs in every
PR (see `.github/workflows/ci.yml`) and only proves the demo's own load →
score → render wiring still works.

`npm run test:real` (`tests/demo.smoke.real.spec.js`) runs the same
interaction against the real jsDelivr / HuggingFace / hf-mirror.com chain,
once per model in the demo's picker, with real model downloads and real ONNX
Runtime Web inference, and asserts a relevant passage outranks an unrelated
one. This is what would actually catch one of those three dependencies
breaking, which the mocked test cannot — it's the site's answer to "the demo
could go dark and nobody would know." It also logs every redirect it sees
(HF 302s model weights to CDN hosts), since a CSP violation on a redirect
names the wrong host. It's slow and depends on infrastructure this repo
doesn't control, so it isn't run on every PR: `.github/workflows/demo-smoke-daily.yml`
runs it once a day on a schedule instead. Both need `npx playwright install
--with-deps chromium` first if you don't already have a Chromium Playwright
can drive.

**Before merging anything that touches the demo's dependencies** (a
transformers.js bump, a CSP change), run the daily workflow on the branch
from the Actions tab ("Run workflow", `workflow_dispatch`) — that's the only
check in this repo that exercises real model loading. The Sep 2026
transformers.js 3.5.1 → 4.3.0 upgrade was verified that way, and the run
found a CSP break the mocked test couldn't have seen.

`npm test` also runs `tests/a11y.spec.js`: axe-core's WCAG 2.1 A/AA rules
against every built page in **both** themes (contrast is entirely different
between them), with reduced motion so fading-in demo results aren't measured
mid-fade. `npm run test:a11y` runs just that; `node tests/helpers/axeAudit.mjs`
(with `node scripts/serve.mjs` running) prints a full report grouped by rule.
One axe quirk worth knowing: its link check treats *any* differing
`text-decoration-*` property as a visual cue, so a link with
`text-decoration-thickness` set but no underline drawn still passes. The
underline on prose links in `style.css` is the actual requirement.

## Social preview cards

Every page except the 404 has its own 1200×630 card at
`public/assets/og/<page>.jpg` (Chinese pages under `og/zh/`), drawn from
the page's `<h1>`, description and section by `scripts/og-images.mjs` in
Chromium; the build points `og:image` at it. Cards are committed, because
rendering Chinese needs a CJK font the CI runner may not have. After
changing a page's title or description, run `npm run og` (renders the
changed cards, then rebuilds); CI's `npm run check:og` fails when a card
no longer matches its page.

## Release watch

`.github/workflows/release-watch.yml` runs `scripts/watch-releases.mjs`
every morning (07:47 Beijing). It looks for reranker releases the site
doesn't cover yet, from official channels only:

- **new on Hugging Face** — anything the organisations in
  `data/release-watch.json` (`hf_authors`) publish, and any model tagged
  `text-ranking` (the Hub's task tag for rerankers) with at least
  `hf_new_min_likes` likes **or** `hf_new_min_downloads` downloads, whoever
  published it (a reranker nobody had starred yet, hs-rerank-1, was
  downloaded 600,000 times in two weeks and sat under the likes bar alone);
  community GGUF/MLX/AWQ copies of other people's models are left out;
- **catch-up** — `text-ranking` models with at least `hf_catchup_min_likes`
  likes, however old, that no page on the site mentions. Until 9 Oct 2026
  the watch only looked at 14 organisations and names containing
  "rerank", and missed Contrastive-LM/CLM-v0.1-8B (21 Sept, by then the
  most-liked reranker on the Hub) and zerank-2;
- **hosted APIs** — new model IDs on the model pages of Cohere, Voyage, Jina,
  ZeroEntropy, Mixedbread, Alibaba Cloud Model Studio, SiliconFlow, Pinecone,
  Contextual AI, Amazon Bedrock, Google Vertex AI and NVIDIA NIM (`pages`);
- **libraries** — a new stable GitHub release of the libraries the demo and
  guides use (`libraries`, with the release the site was last checked
  against).

Anything new goes into a GitHub issue labelled `release-watch`.

A scheduled Claude task (08:54 Beijing) dispatches the watcher itself and
waits for it — GitHub's own schedule can start hours late — then reads each
vendor's own announcement or model card, updates the site (facts in
`data/models.json` with sources, both languages, changelog and RSS),
runs every check, and merges if they all pass. Releases it handles —
added, or judged out of scope — go into `hf_seen` or a page's `known`
list in `data/release-watch.json`, so they aren't reported again.
The review often runs where huggingface.co and vendor sites are blocked,
so it never needs raw workflow logs: the watcher attaches each Hugging Face
find's metadata (licence, base model, whether weights are included) and
model card to the issue; `.github/workflows/fetch-for-review.yml` fetches
any other official page from a runner and posts its text on an issue; and
`check-sources.mjs` reports every miss as a GitHub annotation
(`check-runs/<job id>/annotations` in the REST API).

A page entry can also watch the other way: `expect` lists models the site
recommends that must stay on that page, and `retired` is a pattern
(`{id}` stands for each ID in `retired_ids`, or in `expect`) that finds
one next to "deprecated", "retired" or "end of life". Either opens an
issue; once the site is updated, take the model out of those lists. The
Pinecone entries use both — `pinecone-rerank-v0` had already left
Pinecone's models overview on 1 Nov 2026. The changelog entry is marked
`current_year`: it watches `/release-notes`, the undated entry point that
Pinecone redirects to the current year's page (checked 20 Nov 2026: a 308 to
`/release-notes/2026`), so January needs no edit, and a redirect that ever
settles on another year is reported as a warning instead of quietly reading
last year's notes.

`node scripts/watch-releases.mjs --baseline` prints what each vendor page
lists today (and, for pages with `expect` or `retired_ids`, which are
missing or marked retired); `RELEASE_WATCH_SINCE=2026-06-01T00:00:00Z` looks further
back on Hugging Face.

`npm run check:external` fetches every external link in `src/pages` and
`src/partials` (vendor docs, model cards, papers — 22 of them in Oct
2026) and fails on any that no longer resolves; a 429 or 5xx is retried
first, and a link that only works by redirecting elsewhere is reported
without failing. It needs open internet, so it runs in the daily
workflow's `sources` job rather than in PR CI. A link still answering
5xx / 429 / nothing after the retries is a warning, not a failure, until
it has done so on every run for three days (`TRANSIENT_DAYS`): on 1 Nov
2026 one vendor's docs host returned 502 for hours and held up an
unrelated merge. The workflow keeps the first-failure dates in
`.link-health.json` (`LINK_HEALTH_FILE`) in the Actions cache; a 404 or
other 4xx still fails at once.

`npm run check:ld` checks the JSON-LD in every built page: it parses, has
no FAQPage/HowTo (the FAQs were never visible on the page and had gone
stale), declares the page's language, and on /zh/ is in Chinese. The
fields that restate the page — description, language, and on /zh/ the
headline and breadcrumbs — are filled in by `syncJsonLd()` in
`build.mjs` from the page's own title and description, so editing
`head_extra` by hand can't make them drift. CI runs it after the link
check.

Both smoke tests, and the a11y run on every page, also assert zero
`securitypolicyviolation` events (see `tests/helpers/csp.mjs`) — the one
way this repo can check the CSP below against something other than a hand
read of the policy string.

---

## Security headers

`public/_headers` (Cloudflare Workers Static Assets' header mechanism, same
syntax as Cloudflare Pages) is generated by `scripts/build.mjs`'s
`writeHeadersFile()`, not hand-maintained — editing it directly gets
overwritten on the next build. It sets `X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and an
enforcing Content-Security-Policy.

It ran report-only from 27 Sep to 15 Oct 2026. `scripts/serve.mjs` (what
the Playwright tests run against) applies `_headers`, and both smoke tests
assert no violations; the daily real-network one is the check that
matters, since it loads real models through real WASM. While report-only
it caught two gaps that would have broken every model download:

- HuggingFace 302s model weights from `huggingface.co` to CDN hosts
  (`cas-bridge.xethub-eu.hf.co`, `us.aws.cdn.hf.co` — region-dependent),
  hence the `*.hf.co` wildcard in `connect-src`.
- transformers.js 4 imports ONNX Runtime's WASM factory from a `blob:` URL
  by default; the demo sets `env.useWasmCache = false` so `script-src`
  doesn't need `blob:`.

The one path CI can't exercise is **hf-mirror.com** as visitors in
mainland China see it: from anywhere else it 308-redirects every file to
huggingface.co without CORS headers. The demo copes with the mirror
winning the host race anyway (`getReranker` in `demo.js` retries a
network-level failure once on the other host, and the daily test checks
that fallback). Before promoting, the demo was loaded from a network in
mainland China (15 Oct 2026): it loaded, with no CSP or CORS errors in the
console.

Two daily checks in `demo-smoke-daily.yml` watch the live policy: the
`headers` job confirms production sends exactly one enforcing CSP on the
demo pages (with `blob:`) and on `/models/` (without), and `live-csp`
(`npm run test:live`) loads every page in the sitemap from reranker.uk and
fails on any violation — the only way to see something Cloudflare injects
that the policy would block. Its first run against production did
exactly that: Cloudflare Web Analytics, which Cloudflare injects on
reranker.uk but not on previews, was blocked on every page, so
`script-src` now allows `static.cloudflareinsights.com` (the injected
beacon reports to this origin, which `connect-src 'self'` already covers). Pass `headers_base` to point both at a
preview deployment before merging a `_headers` change.

The CSP's `script-src` includes a `sha256-...` hash instead of
`'unsafe-inline'`, computed at build time from the literal content of the
one inline `<script>` the site ships (`src/partials/head-open.html`'s
early theme-detection snippet). Change that script and the hash updates
with it automatically — nothing to keep in sync by hand.

## Caching

Every `/assets/` URL a built page references carries `?v=<content hash>`,
added by `versionAssets()` in `scripts/build.mjs`; nothing in the HTML
sources needs to change. That lets `_headers` cache CSS, JS and preview
cards for a year (`immutable`): an edited file gets a new URL, and the
HTML itself is never cached, so it always names the current one. Images
under `/assets/img/` get a day, because `public/site.webmanifest` names
its icons without a version. Before this, every page view re-asked
Cloudflare whether each file had changed, which costs a round trip per file
and a long one from mainland China.

`tests/asset-cache.spec.js` fails if a page references an `/assets/` URL
without a version. The daily `headers` job checks the live Cache-Control
header. Scripts must not load files from `/assets/` themselves: those URLs
would carry no version.

## Related RAG tools

The shared footer links to the same-owner quantized.uk VRAM calculator. EN/ZH
pages target the matching language. Public UTM labels identify reranker.uk as the
referring tool, without user IDs. The destination sizes the **LLM** in the RAG
pipeline; reranker batch/sequence activation memory requires a separate check.

See [the change record](docs/changes/2026-11-16-cross-links.md).

## Deploy (Cloudflare Workers)

```bash
npm run build
npx wrangler deploy                    # → reranker.uk
# npx wrangler versions upload         # preview only
```

`wrangler.jsonc`: `assets.directory = ./public`, `not_found_handling = 404-page`.

### Authenticate (once per machine)

```bash
npx wrangler login
# If the browser shows "localhost refused connection":
npx wrangler login --callback-host 127.0.0.1 --callback-port 8976
```

**Alternative — API token** (no localhost callback):
[create a token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)
from the **Edit Cloudflare Workers** template, then:

```powershell
$env:CLOUDFLARE_API_TOKEN = "your-token"
```

---

## Demo architecture

`demo.js` (ES module) loads cross-encoders from HuggingFace via
[transformers.js](https://github.com/huggingface/transformers.js). Scoring runs
in-browser (WASM or WebGPU). No server, API key, or outbound query data.

Demo models: `Xenova/ms-marco-MiniLM-L-6-v2`,
`jinaai/jina-reranker-v1-tiny-en`, `mixedbread-ai/mxbai-rerank-xsmall-v1` —
transformers.js 4.3.0, ONNX q8, browser cache.

---

## Changelog

Release notes live on [/changelog](https://reranker.uk/changelog) and
in [`src/pages/changelog.html`](src/pages/changelog.html). Older entries that
used to be duplicated here were removed in favour of that single source.

---

## Licence & affiliation

Open educational resource · not affiliated with any model vendor.

### Scheduled maintenance records

Source checks, reviewed candidates and deployment evidence for scheduled reranker patrols are recorded in `docs/changes/YYYY-MM-DD-patrol.md`. The [16 November 2026 patrol](docs/changes/2026-11-16-patrol.md) adds the previously missed Ettin 17M English CPU option; it is not a new November model release. The [30 December 2026 patrol](docs/changes/2026-12-30-patrol.md) records the withdrawn Contextual AI pricing and documentation pages; its four `contextual-rerank-api` facts are manual against archived copies (see above).

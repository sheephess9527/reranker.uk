# Changelog

Repository and tooling changes. Site-facing data updates live on the public
changelog page (src/pages/changelog.html).

## 2026-12-31

- Contextual AI's pricing page and API documentation were withdrawn: by 30 December 2026 `contextual.ai/pricing` and `docs.contextual.ai/api-reference/rerank/rerank` redirected (HTTP 307) to a contact-only page, with no prices or documentation; `api.contextual.ai/v1/rerank` answered 503 on 31 December. The four `contextual-rerank-api` facts (v2 and v2-mini USD per 1M tokens, 8,000 tokens for the query, instruction and document combined, 400,000 request tokens) keep their last documented values and are now `check: "manual"` with a `check_note`; their `source_url` points to the Wayback copies of the pricing page (8 Dec 2026) and API reference (6 Nov 2026). No vendor announcement was found and no shutdown is claimed. The model guide, comparison table and cost calculator carry the bilingual notice added in #103; README, site changelog and `docs/changes/2026-12-30-patrol.md` record the source treatment.

## 2026-12-01

- Cost calculator: both languages use one per-query feasibility assessment for monthly quotes, cheapest badges, paid CNY recommendations and self-host break-even. Client batches have a separate price when the billing rule is known. A missing quote is never zero. Self-host equipment, electricity, indexing, rebuilding and capacity formulas are unchanged.
- Calculations assume equally long passages with the supplied token estimates. A production corpus needs its actual token-length distribution. The comparison uses default truncation settings and a single ranking of all candidates. Separate calls can require merging scores. No live API or quality measurements.

| Endpoint checked | Workload and billing basis |
| --- | --- |
| [Jina v3.5](https://jina.ai/reranker/) | 131,072 shared tokens, automatic truncation, no separate document-count cap. [Model-specific request schema](https://github.com/jina-ai/meta-prompt/blob/main/api-docs/api.md) sets 8,192 tokens per document for v3.5. Count the query once. Never merge split lists into a purported full-list quote. |
| [Google standalone Ranking API](https://docs.cloud.google.com/generative-ai-app-builder/docs/ranking) | Version 004 processes long records in segments. The final truncation cutoff is unspecified. The [RPC](https://docs.cloud.google.com/python/docs/reference/discoveryengine/latest/google.cloud.discoveryengine_v1.types.RankRequest) accepts 200 records, [list pricing](https://cloud.google.com/generative-ai-app-builder/pricing) counts each started 100. Long queries above the documented record window are conservatively marked unverified. |
| [Voyage 3 and 3-lite](https://docs.voyageai.com/docs/reranker) | 8,000 query, 32,000 per pair, 1,000 candidates, 600,000 pair tokens per call. Truncation defaults on. Token billing repeats the query for each candidate. |
| [Cohere 5 and 4](https://docs.cohere.com/v2/docs/reranking-best-practices) | v5 defaults to 4,096 tokens per document and accepts 10,000 documents. Query lengths beyond the 2,048 guidance are unverified. The calculator estimates token charges using its existing repeated-query assumption. v4 default one processing chunk, 32,764 usable pair tokens, up to 16,384 query tokens. Its historical 500-token billing chunks and 100-chunk search units are distinct from processing chunks. |
| [Alibaba Singapore](https://www.alibabacloud.com/help/en/model-studio/text-rerank-api) and [Beijing](https://help.aliyun.com/zh/model-studio/text-rerank-api) | 500 candidates. Qwen3 has a 4,000 per-item limit and a 120,000 repeated-query token budget. Beijing's 3.7 supports 30,000 per item, while its generic query parameter says 4,000; larger queries remain unverified. Its 120,000 request target is recommended. Preserve model identity when only 3.7 fits. |
| [Bedrock Amazon Rerank](https://aws.amazon.com/bedrock/pricing/) | 100 billable chunks per search unit. The reranking pricing note counts 512 tokens including the query. [Rerank API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_Rerank.html) accepts 1,000 sources. With multiple chunks per document, actual chunk counts determine the bill; suppress a quote based only on the number of source documents. |
| [Pinecone BGE](https://docs.pinecone.io/models/bge-reranker-v2-m3) | 100 candidates per request, 1,024 tokens per pair. NONE rejects oversize pairs by default; END truncates them. Current BGE applicability is separate from deprecated v0, which [most projects cannot access](https://sdk.pinecone.io/python/reference/pinecone.html). |
| [SiliconFlow BGE, both tiers](https://docs.siliconflow.cn/docs/api/rerank-post) | Takes the highest chunk score; default maximum 1,024 chunks per document, optional 0–80 token overlap. The checked endpoint does not establish the complete text coverage and request budget needed for a comparable price. |
| [Contextual v2 and mini](https://docs.contextual.ai/api-reference/rerank/rerank) | Hosted request schema lists both models and requires at least one document. Per-item, total and truncation limits insufficiently specified. Do not substitute open-weight limits. |
| ZeroEntropy | Hosted endpoint closed according to the archived source record in data/models.json. No current workload quote. |

## 2026-11-27

- Full site visual & layout redesign: replaced pitch-black + indigo gradient tokens with **B4-3 Fog-White Royal Deep Sapphire (`#f5f7fa` / `#1e40af`)** light theme and **B1 GitHub Dark Dimmed (`#1c2128` / `#22272e` / `#58a6ff`)** night theme, plus `#theme-auto` in the header to clear stored overrides and follow `prefers-color-scheme`.
- Reorganized the homepage (`src/pages/index.html`) into 5 balanced full-width sections (split hero with first-screen pipeline diagram, 4-column interactive tools bench, reading path, job shortcuts, model matrix + vendor `/news` strip); expanded top nav (`Picker`, `Cost`, `News`, labeled `Search /` pill) and split the footer into 4 columns.
- Added `applyDocLayout()` in `scripts/build.mjs` so all 25 guides and model reviews render a desktop two-column layout with a sticky table of contents (`> 1020px`), styled `/reranker-picker` options as selectable cards, regenerated stale OG preview cards, and updated bilingual changelog + `changelog.rss`. Details in `docs/changes/2026-11-27-redesign.md`.

## 2026-11-21

- The Jina model page links its BEIR comparison to the original experiment and describes the candidate pool. Removed broad equivalence claims from the home, comparison and cost pages in both languages.

## 2026-11-20

- The cost calculator's "Compare rerank models" card no longer quotes a model
  count. It read "across 16 models" while the table has carried 38 rows since
  (five of them hosted platforms); the line now names no number, so adding a
  model cannot make it stale again.

- `data/release-watch.json`: the Pinecone changelog entry watches the undated
  `https://docs.pinecone.io/release-notes`, which 308-redirects to the current
  year's page (`/release-notes/2026` when checked on 2026-11-20), instead of
  `/release-notes/2026`, which needed a hand edit every January. The new
  `current_year` flag makes `scripts/watch-releases.mjs` warn when that
  address lands on a year other than this one, so a redirect that stops
  following the calendar is reported rather than silently watching old notes.

## 2026-11-16

- Recorded the scheduled source/candidate patrol and added sourced Ettin 17M
  coverage to the bilingual model table and self-hosting guide. The May release
  is labelled as a catch-up; no full BEIR score or new-release news was invented.

- Added bilingual quantized.uk LLM-memory handoff to the shared footer, with
  explicit reranker-memory scope and public referral labels. Source, public
  changelog, Chinese text, RSS and generated pages are kept together.

## 2026-11-13

### scripts/check-sources.mjs: transient fetch errors no longer fail the run

- **Why:** the daily real-network run 42471623555 (2026-11-08) failed only
  because github.com/mixedbread-ai/mxbai-rerank returned HTTP 504. An outage
  says nothing about whether a figure is still correct.
- **What changed:**
  - When `fetchPage` gives up it throws an `Error` with a `transient` flag:
    `true` for 429/5xx, `false` for other non-OK statuses (404 etc.).
  - Transient errors, and network errors with no flag (DNS, reset, refused),
    are logged as `⚠ … could not fetch …; skipped`, emitted as a
    `::warning title=check-sources::` annotation in GitHub Actions, and
    counted separately. They do **not** cause exit 1.
  - Non-transient fetch errors (e.g. 404) and "not found" misses still fail
    with exit 1, as before.
  - A one-line summary of skipped facts is printed at the end.
  - Default `RETRY_WAITS_MS` is now `5000,20000,60000` (third, longer retry).
- **Opt-out:** set `STRICT_FETCH=1` to treat transient errors as failures
  again (old behaviour).


## 2026-11-22 patrol

- Regenerated the missing public benchmark-filter/evidence pages and added a CI
  check for committed build-output drift, with checkout-dependent sitemap dates
  excluded. Added sourced Horizon-Labs small catch-up and bilingual split-filter
  regression coverage; detailed evidence is in docs/changes/2026-11-22-patrol.md.

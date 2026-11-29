# BreadBowl research option — 2026-11-29

## Scope

User explicitly requested implementing the reviewed proposal: place BreadBowl beside ColBERT as a research architecture option, with clear timing, storage and evaluation conditions. Baseline main `260dd2cc96fc5e61ac04b25f9b26589169ac800e` was clean and synchronized before edits; no newer remote main change was repeated.

- Late-interaction guide: architecture-table row, TOC anchor and a sourced research case study distinguishing routing/value slots from ColBERT token MaxSim and cross-encoder rescoring. The model still has retrieval and reranking steps; it shares the encoder and cached document representations.
- Comparison guide: short-answer entry; scenario matrix: English/index-rebuild research row. Both lead to the detailed case study, not an unconditional recommendation.
- EN/ZH synchronized, updated page dates, product changelog and RSS. Build generates public pages and search index.
- No main model-table row/score/latency insertion, picker algorithm change, model inference/demo support, framework/dependency change or new external service. Existing 39 model rows stay intact. This is user-directed research coverage, not a claim of popularity-based admission or an independently validated production default.

## Primary evidence

Re-read original card, API metadata and paper. HF model-card revision `8b80d18e1abcce4ab60356e646e99bc5380fb133`; repository created November 15, public weights metadata, Apache-2.0, English, 6 likes / 171 downloads observed. Do not equate repository creation with a newly verified release announcement. No vendor news dated today was invented for older research coverage.

- Card: https://huggingface.co/dotproductx/breadbowl-embed-v1.3/blob/8b80d18e1abcce4ab60356e646e99bc5380fb133/README.md
- Paper: https://huggingface.co/dotproductx/breadbowl-embed-v1.3/blob/8b80d18e1abcce4ab60356e646e99bc5380fb133/paper/breadbowl-embed-v1.3.pdf
- Toolkit/evaluation notes revision `e66d7b7301960a893acc24a51fdc96d7192d26fb`: https://github.com/BreadBowlAI/breadbowl-embed/blob/e66d7b7301960a893acc24a51fdc96d7192d26fb/docs/model-details-v1.3.md

Downloaded paper SHA-256: `003dba5a356152502d1bd15c6f53cf6a3591886797b8e21fb78a7d64e0b9f27a`. Text was extracted for cross-checking; no model code or inference was executed.

Six numeric facts in data/models.json have original URLs, verification date, revision and scoped live check patterns: nominal 0.8B backbone, 16 slots, int4 4,160 bytes per passage, 2.9ms rerank, 150ms comparison and separate 43ms end-to-end experiment. No general BEIR or latency fact for another model was overwritten.

## Conditions preserved in public content

- Publisher comparison, not this site's benchmark: no significant difference versus the Qwen3 0.6B embedding-plus-reranker pipeline on MS MARCO dev/DL19, higher DL20; no claim of universal equivalence. Larger 4B reranker leads on MS MARCO dev.
- Warm-cache 2.9ms versus 150ms uses BreadBowl's own candidates on RTX 5090; cross-encoder time derives from measured batch throughput. The separate approximate-index end-to-end 43ms includes query encoding and retrieval. Neither is relabeled as a standard 50-document batch.
- Int4 bytes include routing and value vectors but exclude index structures and metadata. Approximate-search timing was not measured on this int4 store. Fixed-slot indexing requires re-encoding the corpus; no drop-in compatibility with a single-vector index is promised.
- English-only, one seed, MS MARCO in training, small TREC sets, publisher tests. Apache-2.0 weights do not replace training-data terms, including MS MARCO non-commercial research terms.
- Toolkit has no approximate index, metadata filtering or server; CUDA remains unvalidated in the toolkit. The paper's GPU experiment is not proof of out-of-the-box serving maturity.

## Validation and delivery

Initial build, internal links, 106 JSON-LD blocks, Chinese coverage and 70 social cards pass. Source checker: 277 automatic facts match, same 17 explicit manual/historical exceptions, zero failed source matches or skips. External checker: 69 URLs resolve; the pre-existing ZeroEntropy Wayback announcement returns transient HTTP 503 under the unchanged persistence rule. New card/paper/toolkit/details links resolve. No old historical evidence was rewritten to silence this warning.

Full repository browser suite: **284 passed (2.7 minutes)**. EN/ZH at **390px and 1440px** pass scenario/comparison entry clicks, localized destination/anchor, both TOCs, all six displayed facts, no page overflow or errors, and unchanged 39-row main model table. A temporary smoke assertion initially expected two anchor links; the responsive layout correctly has separate desktop/mobile TOCs plus the table link, so the assertion was corrected without changing site behavior.

Independent branch/PR; required CI before authorized merge, then existing Cloudflare deployment and real-domain verification. Final PR description records SHA/build/version and live result; do not claim publication from local build alone.

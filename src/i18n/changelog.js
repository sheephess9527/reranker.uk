window.I18N_PAGE = { zh: {
  "31 Dec 2026 — Contextual AI rates and limits kept as last documented figures": "2026 年 12 月 31 日 —— Contextual AI 的费率与上限保留为最后公布数值",
  "Contextual AI’s pricing page and API reference now redirect to a contact-only page, so the <a href=\"/models/contextual-rerank.html\">Rerank v2 guide</a>, the <a href=\"/models/\">comparison table</a> and the <a href=\"/rerank-cost-calculator.html\">cost calculator</a> note that the listed rates (${{fact:contextual-rerank-api.v2_usd_per_m}} and ${{fact:contextual-rerank-api.v2_mini_usd_per_m}} per 1M tokens) and limits ({{fact:contextual-rerank-api.max_tokens_per_doc}} tokens for the query, instruction and document combined, {{fact:contextual-rerank-api.max_request_tokens}} per request) are the last documented figures. The daily source check lists them as manual, citing archived copies of the pricing page and API reference; current terms are unconfirmed.": "Contextual AI 的定价页和接口文档现在跳转到只留联系方式的页面，所以<a href=\"/models/contextual-rerank.html\">Rerank v2 模型页</a>、<a href=\"/models/\">模型对比表</a>和<a href=\"/rerank-cost-calculator.html\">成本计算器</a>都注明：所列费率（每 100 万 token ${{fact:contextual-rerank-api.v2_usd_per_m}} 和 ${{fact:contextual-rerank-api.v2_mini_usd_per_m}}）与限制（查询、指令与文档合计 {{fact:contextual-rerank-api.max_tokens_per_doc}} token，每次请求 {{fact:contextual-rerank-api.max_request_tokens}} token）是最后公布的数值。每日来源核对将其列为人工项，引用定价页与接口文档的存档副本；现行条款尚未确认。",
  "22 Dec 2026 — Preserve the ZeroEntropy shutdown notice": "2026 年 12 月 22 日 —— 补存 ZeroEntropy 停服公告摘录",
  "The news and zerank-2 pages now include a bilingual excerpt from the original licensing and shutdown notice.": "新闻和 zerank-2 模型页增加了公告中关于许可和停服的原文摘录及中译。",
  "22 Dec 2026 — Tighten search titles, descriptions and social cards across all 72 pages": "2026 年 12 月 22 日 —— 收紧全站 72 页搜索标题、摘要与社交卡片",
  "Shortened English and Chinese page titles (≤60 display width) and meta descriptions (≤160) across all 36 page pairs so key model names, sourced benchmarks and Python examples are no longer truncated in search snippets, regenerated social preview cards, and added an automated <code>check:meta</code> gate.": "全面收紧全站 36 组中英文页面的搜索标题（显示宽度 ≤60）与摘要（≤160），让核心模型名、有出处基准分数与 Python 示例不再被搜索引擎截断；同步重新生成社交预览卡片，并新增 <code>check:meta</code> 自动校验门禁。",

  "18 Dec 2026 — Add Tencent Yuanbao v1.5-2B and update NIM deployment": "2026 年 12 月 18 日 —— 收录腾讯元宝 v1.5-2B，更新 NIM 部署说明",
  "The comparison table now includes Tencent’s open-weight text reranker. The NVIDIA guide identifies the default NIM model and how to select another supported checkpoint.": "模型对比表新增腾讯开放权重的文本重排模型。NVIDIA 指南补充 NIM 默认模型及切换受支持权重的方法。",

  "2 Dec 2026 — NVIDIA 1B NVFP4 deployment": "2026 年 12 月 2 日 —— NVIDIA 1B NVFP4 部署说明",
  "Added the official 1B NVFP4 weights and the documented image request endpoint to the NVIDIA guide.": "NVIDIA 指南补充官方 1B NVFP4 权重与模型卡指定的图片请求接口。",

  "2 Dec 2026 — Chinese support retrieval experiment": "2026 年 12 月 2 日 —— 中文客服检索对照实验",
  "The evaluation guide includes all eight query outcomes, the BM25 baseline, reranking time and a reproducible CPU script.": "评测指南新增八条查询的逐条结果、BM25 基线、重排耗时及可复跑的 CPU 脚本。",

  "2 Dec 2026 — Compare a shortlist of models": "2026 年 12 月 2 日 —— 并排对比候选模型",
  "Select up to three candidates to compare deployment, inputs and pricing. Shared evaluation protocols have sourced scores. Other evaluations list their datasets and candidate pools.": "最多可选择三个候选，对比部署、输入与价格。同一评测协议下的分数附有来源，其他评测可展开查看数据集与候选集。",
  "2 Dec 2026 — Share model comparison filters": "2026 年 12 月 2 日 —— 分享模型对比表的筛选条件",
  "Copy the model table URL to share its dropdown filters. The Chinese table now opens the demo in Chinese.": "复制模型表网址即可分享下拉框中的筛选条件。现在从中文模型表进入演示也会保留中文界面。",
  "1 Dec 2026 — Add Nemotron-3.5 1B and document official 8B quantization": "2026 年 12 月 1 日 —— 收录 Nemotron-3.5 1B 与官方 8B 量化说明",
  "Added <a href=\"/models/nvidia-rerank.html#nemotron-1b\">Nemotron-3.5-Rerank-1B</a> to the model comparison and NVIDIA guide, with sourced size, context, language coverage and separate ViDoRe/MIRACL-VISION input results. Documented the official 8B NVFP4 weight format and deployment limits. English, Chinese and vendor news are synchronized; no latency, API rate or BEIR score is inferred.": "将 <a href=\"/models/nvidia-rerank.html#nemotron-1b\">Nemotron-3.5-Rerank-1B</a> 收录到模型对比与 NVIDIA 指南，参数量、上下文、语言覆盖及不同输入方式的 ViDoRe/MIRACL-VISION 结果均有来源。补充官方 8B NVFP4 权重格式和部署限制。中英文及厂商动态同步；不推断延迟、API 报价或 BEIR 分数。",

  "29 Nov 2026 — BreadBowl research option in architecture selection": "2026 年 11 月 29 日 —— 架构选型增加 BreadBowl 研究方案",
  "Added <a href=\"/guides/late-interaction-rerank.html#breadbowl\">BreadBowl-Embed v1.3</a> beside ColBERT in the architecture guide, with entry points in the comparison and scenario guides. It is a research option for English corpora that can be re-indexed. Rerank-only timing, end-to-end timing and int4 vector storage are kept separate, with original sources and toolkit, training-data and evaluation limits. Existing model-table scores and latency columns are unchanged.": "在架构指南中将 <a href=\"/guides/late-interaction-rerank.html#breadbowl\">BreadBowl-Embed v1.3</a> 放到 ColBERT 旁，并在对比与场景选型指南增加入口。它适合可重建索引的英文语料研究；重排阶段耗时、端到端耗时和 int4 向量存储分开说明，附原始来源及工具库、训练数据与评测限制。既有模型表的分数和延迟列未改。",

  "27 Nov 2026 — Fog-white &amp; dimmed-slate themes, two-column reading layout, and direct tool access":
    "2026 年 11 月 27 日 —— 雾白皇家深蓝与柔和炭灰双主题、双栏吸顶目录与全站工具直达",
  "Replaced the near-black indigo palette with a glare-free fog-white and deep-sapphire light theme alongside a dimmed-slate dark theme, with an Auto control in the header to return to your system setting. The <a href=\"/\">homepage</a> now puts the two-stage pipeline diagram in the first screen next to a four-tool bench (<a href=\"/demo.html\">live demo</a>, <a href=\"/reranker-picker.html\">reranker picker</a>, <a href=\"/rerank-cost-calculator.html\">cost calculator</a> and <a href=\"/ndcg-calculator.html\">NDCG calculator</a>) and recent <a href=\"/news.html\">vendor news</a>. Every guide and model review now keeps a sticky table of contents in a second column on wide screens, and the header and four-column footer link directly to the picker, cost calculator and news feed.":
    "告别近纯黑与蓝紫渐变配色：白天采用清爽雾白配皇家深海蓝主题，夜间升级为柔和不刺眼的炭灰蓝暗色主题，并在顶部导航新增「自动」按钮随时恢复跟随系统。重构<a href=\"/\">首页</a>版式：首屏直接并排展示两阶段重排序流水线图，第二屏集中铺开四大交互工具（<a href=\"/demo.html\">实时 Demo</a>、<a href=\"/reranker-picker.html\">选型向导</a>、<a href=\"/rerank-cost-calculator.html\">成本计算器</a>、<a href=\"/ndcg-calculator.html\">NDCG 计算器</a>），底部新增<a href=\"/news.html\">厂商动态</a>速览。全部指南与模型评测页在宽屏下升级为右侧吸顶目录双栏排版，顶部导航与四栏页脚补齐工具与动态直达入口。",
  "22 Nov 2026 — Publish benchmark filters and add Horizon-Labs small":
    "2026 年 11 月 22 日 —— 发布评测筛选页面并补录 Horizon-Labs small",
  "The benchmark-task and evaluation-language filters were in the source but missing from the deployed model table. Rebuilt the English and Chinese pages, including their expandable benchmark evidence and the BGE detail page. CI now checks that committed generated pages match the source build, so passing tests cannot hide stale deployment files. Also added Horizon-Labs multilingual-reranker-small as a CPU candidate with sourced size, training length and its own sampled MIRACL protocol. This is older-model coverage catch-up, not a new release.":
    "基准任务与评测语言筛选已在源码中实现，但线上模型表仍缺少这些控件。现已重新构建中英文页面，包括可展开的评测依据和 BGE 详情页。CI 增加了生成页面与已提交文件的一致性检查，避免测试通过却仍发布旧文件。另补录 Horizon-Labs multilingual-reranker-small 作为 CPU 候选，规模、训练长度和独立的 MIRACL 抽样协议均有来源。这是旧模型补录，不是新发布。",
  "22 Nov 2026 — Benchmark filters on the models table": "2026 年 11 月 22 日 —— 模型对比表新增评测筛选",
  "Filter the <a href=\"/models/\">models table</a> by benchmark and evaluation language. Expand a result to see its source, dataset, protocol and verification date. Chinese → English and English → Chinese have separate filters.": "<a href=\"/models/\">模型对比表</a>可按基准任务和评测语言筛选。展开成绩可查看来源、数据集、评测口径和核验日期。中→英与英→中可分别筛选。",
  "22 Nov 2026 — Current rates first in the cost calculator": "2026 年 11 月 22 日 —— 成本计算器优先显示当前报价",
  "The <a href=\"/rerank-cost-calculator.html\">cost calculator</a> keeps historical rates below current rates and leaves them out of the cheapest estimate. Links in the Chinese results now open Chinese pages. Going back from a link recalculates the estimate using the restored inputs.":
    "<a href=\"/rerank-cost-calculator.html\">成本计算器</a>把历史报价列在当前报价下方，且不计入最低成本估算。中文版结果中的链接现在会打开中文页面。点击链接后返回时，会按恢复的输入重新计算。",
  "21 Nov 2026 — Jina benchmark attribution": "2026 年 11 月 21 日 —— 补充 Jina 评测出处",
  "The Jina model page links its BEIR comparison to the original experiment and describes the candidate pool.": "Jina 模型页补充 BEIR 对比的原始论文链接及候选集设置。",
  "20 Nov 2026 — ZeroEntropy’s API is gone, and the site said it was still selling":
    "2026 年 11 月 20 日 —— ZeroEntropy 的 API 已经没了，而本站还写着它在卖",
  "<strong><a href=\"/models/zerank.html\">zerank-2</a> is described as weights, not as a live API</strong> — ZeroEntropy joined Notion on 24 July 2026, kept its products up until 4 September 2026 and then sunset them. <code>zeroentropy.dev</code> and <code>docs.zeroentropy.dev</code> no longer resolve — the domain’s nameservers refuse queries (SERVFAIL at Cloudflare’s and Google’s resolvers, 20 November 2026). The page, the models table and the home card now say the API closed and the Apache 2.0 weights on Hugging Face are how to run the model":
    "<strong><a href=\"/models/zerank.html\">zerank-2</a> 现在写的是权重，而不是一个在卖的 API</strong> —— ZeroEntropy 于 2026 年 7 月 24 日并入 Notion，产品维持到 2026 年 9 月 4 日之后下线。<code>zeroentropy.dev</code> 和 <code>docs.zeroentropy.dev</code> 已经解析不了：域名的名称服务器直接拒绝查询（2026 年 11 月 20 日，Cloudflare 和 Google 的解析器都返回 SERVFAIL）。模型页、对比表和首页卡片都已改为：API 已关停，能跑这个模型的是 Hugging Face 上的 Apache 2.0 权重",
  "<strong>The licence caveat is settled, not just removed</strong> — the same announcement relicensed every ZeroEntropy model to Apache 2.0, so the “model card and docs disagree” warning is replaced by what the vendor announced and what the model card says":
    "<strong>许可证的疑点是有了结论，而不只是删掉</strong> —— 同一份公告把 ZeroEntropy 的全部模型改为 Apache 2.0，所以“模型卡和文档说法不一”的提醒换成了厂商公告和模型卡的原话",
  "<strong>The last listed price stays, labelled</strong> — ${{fact:zerank-2.api_usd_per_m}} per 1M tokens remains in the <a href=\"/rerank-cost-calculator.html\">cost calculator</a> and the <a href=\"/guides/compare-rerankers.html\">hosted-API comparison</a> marked as closed, so the comparison is not quietly rewritten. The daily source check treats it as a manual fact whose reference is the archived docs page":
    "<strong>最后公布的价格保留，但标清楚</strong> —— 每 100 万 token ${{fact:zerank-2.api_usd_per_m}} 仍留在<a href=\"/rerank-cost-calculator.html\">成本计算器</a>和<a href=\"/guides/compare-rerankers.html\">托管 API 横向对比</a>里，并注明已关停，免得对比被偷偷改写。每日来源核对把它当作人工核对项，参照存档的文档页",
  "<strong>The release watch drops the two dead vendor pages</strong> — with no DNS there is nothing to fetch; new models from the zeroentropy account on Hugging Face are still reported by the author watch. The retirement is on <a href=\"/news#2026-09-04-zeroentropy\">/news</a> too":
    "<strong>发布监控去掉了两个已失效的厂商页</strong> —— 没有 DNS 就无从抓取；Hugging Face 上 zeroentropy 账号出的新模型仍由作者监控覆盖。这次下线也写进了<a href=\"/news#2026-09-04-zeroentropy\">重排序动态</a>",
  "20 Nov 2026 — A stale count on the cost calculator, and a watch that outlasts the year":
    "2026 年 11 月 20 日 —— 成本计算器上的过期数字，以及能跨年的发布监控",
  "<strong>The models card under the <a href=\"/rerank-cost-calculator.html\">cost calculator</a> stops counting models</strong> — it read <em>across 16 models</em>, a figure from when the table was smaller. The table has 38 rows now, five of them hosted platforms rather than models, so no fixed number stays right for long: the line now sends you to the table without naming one":
    "<strong><a href=\"/rerank-cost-calculator.html\">成本计算器</a>下方的模型卡片不再写模型数量</strong> —— 原来写的是<em>16 个模型</em>，那是表格还小的时候的数字。现在表格有 38 行，其中五行是托管平台而不是模型，写死任何一个数字很快就会对不上：这句话改为直接指向表格，不再报数",
  "<strong>The release watch follows Pinecone’s notes without a yearly edit</strong> — that entry watched <code>/release-notes/2026</code>, which had to be moved to <code>/release-notes/2027</code> every January. It now uses the undated <code>/release-notes</code>, which redirects to the current year’s page, and the watch warns when that address lands on another year instead of quietly reading last year’s announcements":
    "<strong>发布监控盯 Pinecone 公告不用每年改链接了</strong> —— 这条原来盯 <code>/release-notes/2026</code>，每年 1 月都得换成 <code>/release-notes/2027</code>。现在改用不带年份的 <code>/release-notes</code>，它会跳转到当年的页面；万一这个地址落到别的年份，监控会报警，而不是默默去读去年的公告",
  "16 Nov 2026 — Catching up on a small English CPU reranker":
    "2026 年 11 月 16 日 —— 补录小型英文 CPU 重排序模型",
  "Added <a href=\"/models/#ettin-reranker-17m-v1\">ettin-reranker-17m-v1</a> to the comparison table and <a href=\"/guides/self-host-reranker.html#ettin\">self-hosting guide</a>. This fills an older coverage gap, not a new release: the official announcement is from May 2026. The model size and input limit are sourced, no full BEIR score is inferred from NanoBEIR, and hs-rerank-1 is now described as a compact multilingual option rather than the smallest CPU model.":
    "<a href=\"/models/#ettin-reranker-17m-v1\">ettin-reranker-17m-v1</a> 已加入模型对比表和<a href=\"/guides/self-host-reranker.html#ettin\">自建指南</a>。这是补上历史遗漏，不是新发布：官方公告发表于 2026 年 5 月。参数规模与输入上限均有来源，没有从 NanoBEIR 推算完整 BEIR 分数；hs-rerank-1 的描述也从最小 CPU 模型改为紧凑的多语言选择。",

  "16 Nov 2026 — LLM memory planning alongside reranker selection": "2026 年 11 月 16 日 —— 选择 reranker 时也能规划生成模型显存",
  "The site footer links to quantized.uk’s VRAM calculator for the LLM in a RAG pipeline. Chinese pages link to its Chinese calculator. Reranker activation memory still needs a separate check.": "网站页脚新增 quantized.uk 显存计算器入口，用于规划 RAG 中生成模型的显存。中文页链接至中文计算器；reranker 的激活内存仍需单独核实。",

  "14 Nov 2026 — Search recovery and keyboard-friendly mobile navigation": "2026 年 11 月 14 日 —— 搜索失败可重试，手机菜单支持键盘操作",
  "Search now distinguishes a loading failure from an empty result and retries when you edit the query or reopen the panel. The mobile menu closes with Escape, a click outside, or keyboard focus moving away; opening search closes it too.": "搜索现在会区分加载失败与没有匹配结果，修改搜索词或重新打开面板即可重试。手机菜单支持按 Escape 关闭，点击菜单外部或将键盘焦点移出菜单也会关闭；打开搜索时同样会收起菜单。",
  "14 Nov 2026 — Filters for input and licence, Jina's price, and two Chinese-side gaps":
    "2026 年 11 月 14 日 —— 按输入类型和许可证筛选、Jina 的价格，以及中文侧补上的两处缺口",
  "<strong>Two more filters on the <a href=\"/models/\">models table</a></strong> — one for what a model ranks (<em>text only</em>, or <em>text + images</em>: Qwen3-VL-Reranker, LightOn-rerank, Nemotron-3.5-Rerank-8B, llama-nemotron-rerank-vl-1b-v2, and Alibaba Cloud's hosted qwen3-vl-rerank), one for what an open-weights licence allows, which separates the Apache 2.0 / MIT / OpenMDW rows from Jina v3.5, v3 and Contextual AI's CC BY-NC weights. Hosted-only rows answer neither licence, because a hosted API has no weights to licence. LightOn's row also answers both architecture filters now — it reranks pointwise or listwise, and only appeared under cross-encoder":
    "<strong><a href=\"/models/\">模型对比表</a>多了两个筛选</strong> —— 一个是按模型打分的输入类型（<em>仅文本</em>，或<em>文本 + 图片</em>：Qwen3-VL-Reranker、LightOn-rerank、Nemotron-3.5-Rerank-8B、llama-nemotron-rerank-vl-1b-v2，以及阿里云托管的 qwen3-vl-rerank），一个是按开源权重的许可证：把 Apache 2.0 / MIT / OpenMDW 的行与 Jina v3.5、v3 和 Contextual AI 的 CC BY-NC 权重区分开。纯托管行在两个许可证下都不出现，因为托管 API 没有可授权的权重。LightOn 那一行现在两个架构筛选都能命中 —— 它既能逐点也能列表式排序，过去只出现在 cross-encoder 下",
  "<strong>Jina in the <a href=\"/rerank-cost-calculator.html\">cost calculator</a>, at ${{fact:jina-reranker-v3.5.api_usd_per_m}} per 1M tokens</strong> — jina.ai itself quotes no figure (its token packages render client-side), but its model-discovery API lists the rate per token, and that is what the daily source check follows. v3.5 is listwise, so the calculator counts the query once per request rather than once per document as Voyage does":
    "<strong><a href=\"/rerank-cost-calculator.html\">成本计算器</a>加了 Jina，每 100 万 token ${{fact:jina-reranker-v3.5.api_usd_per_m}}</strong> —— jina.ai 自己的页面不写数字（token 包价格在前端渲染），但它的模型发现接口按每个 token 列出了单价，每日来源核对跟的就是这个。v3.5 是 listwise，所以计算器按每次请求只算一遍 query，而不是像 Voyage 那样每篇文档算一遍",
  "<strong>bce-reranker-base_v1 in the <a href=\"/models/#bce-reranker-base_v1\">table</a> and the <a href=\"/guides/rerank-in-china.html#bce\">mainland China guide</a></strong> — NetEase Youdao's Chinese-first XLM-R cross-encoder: {{fact:bce-reranker-base_v1.params}}, {{fact:bce-reranker-base_v1.max_pair_tokens}} tokens per pair, Apache 2.0, CPU-capable, and trained for Chinese, English, Japanese and Korean plus the pairs between them. Its scores are absolute, so {{fact:bce-reranker-base_v1.filter_threshold}} works as a cut-off. Scores it {{fact:bce-reranker-base_v1.rerank12_avg}} on the 12 Reranking datasets of MTEB / C-MTEB in the multilingual setting — Youdao's own run, not BEIR or CMTEB-R, so the table marks it as such":
    "<strong>bce-reranker-base_v1 进了<a href=\"/models/#bce-reranker-base_v1\">模型对比表</a>和<a href=\"/guides/rerank-in-china.html#bce\">国内指南</a></strong> —— 网易有道面向中文的 XLM-R cross-encoder：{{fact:bce-reranker-base_v1.params}}，每对 query 加文档 {{fact:bce-reranker-base_v1.max_pair_tokens}} token，Apache 2.0，CPU 就能跑，训练覆盖中文、英文、日文、韩文以及它们之间的跨语种组合。分数是绝对值，可以拿 {{fact:bce-reranker-base_v1.filter_threshold}} 当过滤阈值。它在 MTEB / C-MTEB 的 12 个 Reranking 数据集、多语种设置下得 {{fact:bce-reranker-base_v1.rerank12_avg}} —— 这是有道自己的测试，既不是 BEIR 也不是 CMTEB-R，表里因此标注了协议",
  "<strong>hs-rerank-1 in the <a href=\"/guides/self-host-reranker.html\">self-hosting guide</a></strong> — the pick-a-model table now names the lightest CPU option: {{fact:hs-rerank-1.params}} in total, of which {{fact:hs-rerank-1.transformer_params}} is the transformer, {{fact:hs-rerank-1.context_tokens}} tokens, MIT, with an int8 ONNX build and a Text Embeddings Inference config":
    "<strong>hs-rerank-1 进了<a href=\"/guides/self-host-reranker.html\">自建指南</a></strong> —— 选型表现在点出了最轻的 CPU 方案：总共 {{fact:hs-rerank-1.params}}，其中 transformer 只有 {{fact:hs-rerank-1.transformer_params}}，{{fact:hs-rerank-1.context_tokens}} token，MIT 许可，带 int8 ONNX 版本和 Text Embeddings Inference 的部署配置",
  "13 Nov 2026 — An NDCG and MRR calculator":
    "2026 年 11 月 13 日 —— NDCG 与 MRR 计算器",
  "<strong><a href=\"/ndcg-calculator.html\">Did the reranker help?</a></strong> — paste the relevance labels of each query’s candidates before and after reranking and read off NDCG@k, MRR and Hit@1, with a per-query table. It runs in the browser and sends nothing anywhere, and the <a href=\"/guides/evaluate-reranker.html\">evaluation guide</a> links to it":
    "<strong><a href=\"/ndcg-calculator.html\">reranker 有没有帮上忙？</a></strong> —— 粘贴每条查询候选在重排序前后的相关度标签，就能读出 NDCG@k、MRR 和 Hit@1，还有逐条查询的表。全部在浏览器里计算，不发送任何数据；<a href=\"/guides/evaluate-reranker.html\">评测指南</a>里有它的入口",
  "12 Nov 2026 (night) — Copy buttons on code":
    "2026 年 11 月 12 日（夜）—— 代码块加了复制按钮",
  "<strong>Every code block has a Copy button</strong> — the snippets in the guides and model pages can be copied in one click, without selecting around the line wraps":
    "<strong>每个代码块都有复制按钮</strong> —— 指南和模型页里的代码片段可以一键复制，不用再绕着换行去选",
  "12 Nov 2026 (later) — A four-question reranker picker":
    "2026 年 11 月 12 日（稍后）—— 四个问题的 reranker 选型向导",
  "<strong><a href=\"/reranker-picker.html\">Which reranker should I use?</a></strong> — say what you are ranking, where it will run, which languages and whether you need instructions, and the page narrows this site’s recommendations to the ones that fit, each linked to the review or guide behind it. It is the <a href=\"/guides/choose-reranker-scenario.html\">scenario guide</a> as a tool, and works without JavaScript as a plain list":
    "<strong><a href=\"/reranker-picker.html\">我该用哪个 reranker？</a></strong> —— 说明你要排序什么、在哪里运行、哪些语言、要不要指令，页面就把本站的推荐缩小到符合的那几条，每条都链到背后的评测或指南。它就是<a href=\"/guides/choose-reranker-scenario.html\">场景指南</a>的工具版，不开 JavaScript 时是一份普通列表",
  "12 Nov 2026 — Reranker news, on its own page":
    "2026 年 11 月 12 日 —— 重排序动态，单独一页",
  "<strong>A <a href=\"/news.html\">news page</a> for what the vendors do</strong> — new rerankers, price changes and retirements, one short entry each with the vendor’s own page as the source, starting from Voyage rerank-3 in September. It has its own <a href=\"/news.rss\">RSS feed</a>, separate from this changelog, which stays about the site itself":
    "<strong>新增<a href=\"/news.html\">动态页</a>，记录厂商的动作</strong> —— 新 reranker、调价和下线，每条一小段，以厂商自己的页面为出处，从 9 月的 Voyage rerank-3 开始。它有单独的 <a href=\"/news.rss\">RSS</a>，和这份更新日志分开；更新日志仍然只讲本站自己",
  "10 Nov 2026 — A small multilingual reranker, and a hole in the release watch":
    "2026 年 11 月 10 日 —— 一个小型多语言 reranker，和发布监控的一个漏洞",
  "<strong>hs-rerank-1 in the <a href=\"/models/#hs-rerank-1\">models table</a> and the <a href=\"/guides/compare-rerankers.html\">comparison guide</a></strong> — Hindsight’s cross-encoder is {{fact:hs-rerank-1.params}} (a {{fact:hs-rerank-1.transformer_params}}-parameter transformer on top of a {{fact:hs-rerank-1.embedding_params}} embedding table), takes {{fact:hs-rerank-1.context_tokens}} tokens, covers English, Spanish, French, German, Portuguese, Chinese, Japanese and Korean, is MIT-licensed and ships an int8 ONNX file for CPUs. Its model card shows results only as an image, so the site quotes no scores for it":
    "<strong>hs-rerank-1 进了<a href=\"/models/#hs-rerank-1\">模型对比表</a>和<a href=\"/guides/compare-rerankers.html\">横向对比指南</a></strong> —— Hindsight 的 cross-encoder 是 {{fact:hs-rerank-1.params}}（{{fact:hs-rerank-1.embedding_params}} 的词嵌入表上只有 {{fact:hs-rerank-1.transformer_params}} 参数的 transformer），支持 {{fact:hs-rerank-1.context_tokens}} token，覆盖英、西、法、德、葡、中、日、韩八种语言，MIT 许可证，还提供给 CPU 用的 int8 ONNX 文件。它的模型卡只以图片展示结果，所以本站不引用它的分数",
  "<strong>The release watch had missed it</strong> — hs-rerank-1 came out on 28 October and had 600,000 downloads within two weeks, but only 5 likes, under the bar of 10 for models from organisations we don’t track. The watch now also reports any new reranker with 5,000 or more downloads. Two other new models were read and left out: a non-commercial 4B reranker with 28 downloads, and a research LoRA adapter that isn’t a standalone model":
    "<strong>发布监控当时漏掉了它</strong> —— hs-rerank-1 在 10 月 28 日发布，两周内下载了 60 万次，却只有 5 个赞，没达到「不在跟踪名单里的机构要 10 个赞」的门槛。监控现在也会报告下载量达到 5,000 的新 reranker。另外两个新模型读过后没收录：一个下载只有 28 次的非商用 4B reranker，和一个不能单独使用的研究用 LoRA 适配器",
  "5 Nov 2026 — Vendor docs reorganised: Pinecone and Cohere":
    "2026 年 11 月 5 日 —— 厂商文档改版：Pinecone 和 Cohere",
  "<strong>Pinecone moved every reranker’s limits onto its own page</strong> — the figures are unchanged ({{fact:pinecone-rerank.v0_max_tokens}} tokens per pair for <code>pinecone-rerank-v0</code>, {{fact:pinecone-rerank.bge_max_tokens}} for <code>bge-reranker-v2-m3</code>, {{fact:pinecone-rerank.cohere_4_fast_max_tokens_per_doc}} per document for <code>cohere-rerank-4-fast</code>), but the daily source check had stopped finding them. It now reads each model’s page":
    "<strong>Pinecone 把每个 reranker 的限制挪到了各自的页面</strong> —— 数字没有变（<code>pinecone-rerank-v0</code> 每对 {{fact:pinecone-rerank.v0_max_tokens}} token，<code>bge-reranker-v2-m3</code> {{fact:pinecone-rerank.bge_max_tokens}}，<code>cohere-rerank-4-fast</code> 每篇文档 {{fact:pinecone-rerank.cohere_4_fast_max_tokens_per_doc}}），但每日的来源核对已经找不到它们。现在改为读每个模型自己的页面",
  "<strong>Cohere priced Model Vault by the GPU</strong> — its pricing page now lists an hourly rate per GPU type, from ${{fact:cohere-rerank-5.vault_l4_usd_per_gpu_hour}} an hour for an L4 on demand, plus replicas. The per-model rates this site quoted for Rerank 5 on 22 October ($4.00 an hour, $2,500 a month) are no longer published, so the <a href=\"/models/cohere-rerank.html#pricing\">Cohere page</a> says what the page now lists instead":
    "<strong>Cohere 的 Model Vault 改按 GPU 计价</strong> —— 价格页现在列的是每种 GPU 的每小时价格，L4 按需价从每小时 ${{fact:cohere-rerank-5.vault_l4_usd_per_gpu_hour}} 起，另按副本数计费。本站 10 月 22 日引用的 Rerank 5 单模型价格（每小时 $4.00、每月 $2,500）已不再公布，所以 <a href=\"/models/cohere-rerank.html#pricing\">Cohere 页</a>改为写页面现在列出的内容",
  "5 Nov 2026 — A comparison of the rerankers":
    "2026 年 11 月 5 日 —— reranker 横向对比",
  "<strong>A <a href=\"/guides/compare-rerankers.html\">head-to-head guide</a></strong> — Qwen3, bge, mxbai, Jina, GTE and the hosted APIs, with scores set side by side only where they come from one run: Qwen’s own run for Qwen3 against bge-reranker-v2-m3, and Jina’s 2026 run for Qwen3, mxbai and Jina. It says whose run each is, and says plainly that GTE and Cohere have no number that can be lined up. One finding that the model pages bury: Qwen3-Reranker-0.6B trails bge-reranker-v2-m3 on Chinese retrieval":
    "<strong><a href=\"/guides/compare-rerankers.html\">横向对比指南</a></strong> —— Qwen3、bge、mxbai、Jina、GTE 和托管 API，只在分数来自同一次评测时才并排放：Qwen3 对比 bge-reranker-v2-m3 用的是 Qwen 自己的评测，Qwen3、mxbai 和 Jina 用的是 Jina 的 2026 年评测。每一项都写明是谁跑的，也直说 GTE 和 Cohere 没有可以对齐的数字。还有一个藏在各模型页里的发现：Qwen3-Reranker-0.6B 在中文检索上落后于 bge-reranker-v2-m3",
  "<strong>Linked from every model page</strong> — the eight model reviews now point to it from their “Other models” section, and it is in the <a href=\"/guides/\">guides list</a> and the footer":
    "<strong>每个模型页都能跳转过来</strong> —— 八个模型评测页的“其他模型”部分都加了入口，指南列表和页脚里也有",
  "3 Nov 2026 — Pinecone deprecates pinecone-rerank-v0":
    "2026 年 11 月 3 日 —— Pinecone 弃用 pinecone-rerank-v0",
  "<strong>Pinecone’s own reranker is deprecated</strong> — Pinecone’s docs now say <code>pinecone-rerank-v0</code> still serves rerank requests but shouldn’t be used for new projects; no shutdown date is given. The <a href=\"/models/#pinecone\">models table</a>, the <a href=\"/guides/rerank-vector-database.html#pinecone\">vector database guide</a> and the <a href=\"/rerank-cost-calculator.html\">cost calculator</a> say so and point to bge-reranker-v2-m3 or cohere-rerank-4-fast. The release watch caught it the morning after it changed":
    "<strong>Pinecone 自家的重排序模型已弃用</strong> —— Pinecone 文档现在写明，<code>pinecone-rerank-v0</code> 仍然响应重排序请求，但新项目不要再用，也没给停用日期。<a href=\"/models/#pinecone\">模型对比表</a>、<a href=\"/guides/rerank-vector-database.html#pinecone\">向量数据库指南</a>和<a href=\"/rerank-cost-calculator.html\">成本计算器</a>都已注明，并改为推荐 bge-reranker-v2-m3 或 cohere-rerank-4-fast。文档改动后的第二天早上，发布监控就发现了",
  "1 Nov 2026 — Chinese pages and site checks":
    "2026 年 11 月 1 日 —— 中文页与站点检查",
  "<strong>Chinese pages, finished</strong> — about twenty short labels on the <a href=\"/zh/models/\">Chinese</a> pages were still in English: the Voyage prices and the “not published” cells in the models table, token limits on the Cohere, Voyage and mxbai pages, and three “Keep reading” headings. The coverage check used to look only at longer text; it now also compares every table cell, heading and label with the English page":
    "<strong>中文页补齐</strong> —— <a href=\"/zh/models/\">中文</a>页面上还有大约二十处短标签是英文：模型对比表里的 Voyage 价格和「not published」单元格，Cohere、Voyage、mxbai 页面上的 token 上限，以及三处「Keep reading」标题。覆盖率检查以前只看较长的文字，现在还会把每个表格单元格、标题和标签与英文页逐一比对",
  "<strong>A vendor outage no longer fails the daily check</strong> — an external link that answers with a server error, or not at all, is a warning until it has stayed that way for three days. A page that is gone (404) still fails at once":
    "<strong>厂商网站临时故障不再让每日检查失败</strong> —— 外部链接返回服务器错误或完全无响应时，先记为警告，连续三天仍是这样才算失败。页面已删除（404）的仍然立即失败",
  "<strong>Watching for Pinecone retirements</strong> — <code>pinecone-rerank-v0</code> has dropped off Pinecone’s models overview, though its docs and price list still offer it. The release watch now reads Pinecone’s changelog as well as the rerank docs, and opens an issue if it is deprecated or disappears, so the <a href=\"/models/#pinecone\">models table</a> and the <a href=\"/guides/rerank-vector-database.html#pinecone\">vector database guide</a> can follow":
    "<strong>盯住 Pinecone 的下架</strong> —— <code>pinecone-rerank-v0</code> 已经从 Pinecone 的模型总览页消失，但文档和价目表上仍然提供。发布监控现在除了重排序文档，还会读 Pinecone 的更新日志；一旦它被标为弃用或从页面上消失，就会开 issue，好让<a href=\"/models/#pinecone\">模型对比表</a>和<a href=\"/guides/rerank-vector-database.html#pinecone\">向量数据库指南</a>跟着改",
  "<strong>A dead link replaced</strong> — SiliconFlow’s <code>docs.siliconflow.cn</code> site stopped responding, so the <a href=\"/guides/rerank-in-china.html\">China guide</a> now links to the same rerank API page on <code>docs.siliconflow.com</code>, in Chinese":
    "<strong>换掉一个失效链接</strong> —— 硅基流动的 <code>docs.siliconflow.cn</code> 站点无法访问，<a href=\"/guides/rerank-in-china.html\">国内重排序指南</a>改为链接 <code>docs.siliconflow.com</code> 上同一个重排序 API 页面的中文版",
  "1 Nov 2026 — Vendor updates: Pinecone and NVIDIA NIM":
    "2026 年 11 月 1 日 —— 厂商更新：Pinecone 和 NVIDIA NIM",
  "<strong>Pinecone halved a limit</strong> — <code>cohere-rerank-4-fast</code> on Pinecone now takes {{fact:pinecone-rerank.cohere_4_fast_max_tokens_per_doc}} tokens per document, down from 8,192; the <a href=\"/guides/rerank-vector-database.html#pinecone\">vector database guide</a> shows the new figure. This site’s daily source check caught the change":
    "<strong>Pinecone 把一个限制减半了</strong> —— Pinecone 上的 <code>cohere-rerank-4-fast</code> 现在每个文档最多 {{fact:pinecone-rerank.cohere_4_fast_max_tokens_per_doc}} token，原来是 8,192；<a href=\"/guides/rerank-vector-database.html#pinecone\">向量数据库指南</a>已改成新数字。这次变化是本站每天的来源核对发现的",
  "<strong>Nemotron-3.5-Rerank-8B is now a NIM</strong> — NVIDIA’s NIM release 2.4 serves it as <code>nemotron-rerank</code>, capped at {{fact:nemotron-3.5-rerank-8b.nim_default_tokens}} tokens per pair unless you raise the limit. The llama-nemotron rerankers stay on NIM 2.3. The <a href=\"/models/nvidia-rerank.html\">NVIDIA page</a> is updated":
    "<strong>Nemotron-3.5-Rerank-8B 有了 NIM</strong> —— NVIDIA 的 NIM 2.4 版以 <code>nemotron-rerank</code> 提供它，默认每对限制 {{fact:nemotron-3.5-rerank-8b.nim_default_tokens}} token，可以手动调高。llama-nemotron 系列仍留在 NIM 2.3 版。<a href=\"/models/nvidia-rerank.html\">NVIDIA 页面</a>已更新",
  "24 Oct 2026 — A faster ms-marco MiniLM":
    "2026 年 10 月 24 日 —— 更快的 ms-marco MiniLM",
  "<strong><code>cross-encoder/ms-marco-MiniLM-L4-v2</code> in the <a href=\"/guides/choose-reranker-scenario.html#support\">scenario guide</a></strong> — the release watch flagged it as popular (over five million downloads) but never mentioned here. It is the four-layer sibling of the MiniLM-L6 model in our demo: slightly lower on TREC DL 19, faster per document, by sentence-transformers’ own figures":
    "<strong><code>cross-encoder/ms-marco-MiniLM-L4-v2</code> 写进<a href=\"/guides/choose-reranker-scenario.html#support\">选型指南</a></strong> —— 发布监控发现它下载量超过五百万，本站却从没提过。它是 Demo 里 MiniLM-L6 的四层版本：按 sentence-transformers 自己的数据，TREC DL 19 上略低，每篇文档更快",
  "23 Oct 2026 — NVIDIA Nemotron rerankers":
    "2026 年 10 月 23 日 —— NVIDIA Nemotron 重排序模型",
  "<strong>A page for <a href=\"/models/nvidia-rerank.html\">NVIDIA’s rerankers</a></strong> — Nemotron-3.5-Rerank-8B, released on 20 October, scores text, page images or both under a licence that allows commercial use. The page also covers the older llama-nemotron rerankers: the 1.7B vision-language model and the 1B and 500M text models, which NVIDIA also serves as NIM containers":
    "<strong>新增 <a href=\"/models/nvidia-rerank.html\">NVIDIA 重排序模型</a>页面</strong> —— 10 月 20 日发布的 Nemotron-3.5-Rerank-8B 能给文本、页面图片或两者一起打分，许可证允许商用。页面也介绍了更早的 llama-nemotron 系列：1.7B 的视觉语言模型，以及 1B 和 500M 两个文本模型，NVIDIA 也以 NIM 容器提供它们",
  "<strong>Scores, and whose they are</strong> — NVIDIA’s model card puts the 8B ahead of Qwen3-VL-Reranker-8B by one to two points on ViDoRe V3 and nearly four on MIRACL-VISION, in NVIDIA’s own run. The page sets that next to Qwen’s and LightOn’s different figures for the same Qwen model":
    "<strong>分数及其出处</strong> —— 按 NVIDIA 模型卡上自己的测试，8B ViDoRe V3 上比 Qwen3-VL-Reranker-8B 高一到两分，MIRACL-VISION 上高近四分。页面把它和 Qwen、LightOn 给同一个 Qwen 模型测出的不同分数放在一起",
  "<strong>In the <a href=\"/models/#nvidia-rerank\">models table</a> and the <a href=\"/guides/choose-reranker-scenario.html#visual\">scenario guide</a></strong> — two new rows, Nemotron-3.5-Rerank-8B and llama-nemotron-rerank-vl-1b-v2, and NVIDIA joins the options for scanned PDFs and slides":
    "<strong>加入<a href=\"/models/#nvidia-rerank\">模型对比表</a>和<a href=\"/guides/choose-reranker-scenario.html#visual\">选型指南</a></strong> —— 新增 Nemotron-3.5-Rerank-8B 和 llama-nemotron-rerank-vl-1b-v2 两行，扫描件和幻灯片的选项里也加上了 NVIDIA",
  "22 Oct 2026 — Cohere Rerank 5 prices":
    "2026 年 10 月 22 日 —— Cohere Rerank 5 的价格",
  "<strong>Rerank 5 is priced per token</strong> — Cohere listed it overnight: $0.05 per million tokens for <a href=\"/models/cohere-rerank.html#pricing\">Pro</a> and $0.02 for Fast, the same list prices as Voyage rerank-3 and rerank-3-lite. The models table and the Cohere page show them, and Model Vault is now $4 an hour for a Rerank 5 instance":
    "<strong>Rerank 5 按 token 计价</strong> —— Cohere 昨夜公布了价格：<a href=\"/models/cohere-rerank.html#pricing\">Pro</a> 每 100 万 token $0.05，Fast $0.02，和 Voyage rerank-3、rerank-3-lite 的标价相同。模型对比表和 Cohere 页面已经写上，Model Vault 的 Rerank 5 实例现在是每小时 $4",
  "<strong>In the <a href=\"/rerank-cost-calculator.html\">cost calculator</a></strong> — Rerank 5 Pro and Fast are in, counted per token like Voyage, since Cohere don’t say how the query is counted":
    "<strong>加入<a href=\"/rerank-cost-calculator.html\">成本计算器</a></strong> —— Rerank 5 Pro 和 Fast 已加入，按 token 计算，算法同 Voyage，因为 Cohere 没说明查询怎么计入",
  "<strong>Rerank 4 prices are now “last listed”</strong> — the same update took Rerank 4 off Cohere’s pricing page, though the model is still served. Its per-search prices stay on the site, labelled as the last ones Cohere listed":
    "<strong>Rerank 4 价格改标「最后公布价」</strong> —— 同一次更新把 Rerank 4 从 Cohere 价格页上撤了下来，不过模型仍在提供服务。它按次检索的价格继续留在站内，标明是 Cohere 最后公布的价格",
  "<strong>sentence-transformers 6.2.0</strong> — the self-hosting quick start, the GTE and mxbai examples and the ColBERT snippet all run unchanged on the new release":
    "<strong>sentence-transformers 6.2.0</strong> —— 自建快速上手、GTE 和 mxbai 的示例以及 ColBERT 代码片段，在新版本上不用改就能跑通",
  "21 Oct 2026 — Cohere Rerank 5":
    "2026 年 10 月 21 日 —— Cohere Rerank 5",
  "<strong><a href=\"/models/cohere-rerank.html\">Cohere Rerank 5</a>, released today</strong> — rerank-v5.0-pro (about 2B parameters) and rerank-v5.0-fast (about 500M), both with 32,768 tokens and 100+ languages. New: calibrated 0–1 scores, so one threshold works across queries, and Context Focus, which returns the passages inside each document that answer the query. Still text only, still no task instructions":
    "<strong>今天发布的 <a href=\"/models/cohere-rerank.html\">Cohere Rerank 5</a></strong> —— rerank-v5.0-pro（约 2B 参数）和 rerank-v5.0-fast（约 500M），都支持 32,768 token 和 100 多种语言。新功能：校准过的 0–1 分数，一个阈值就能适用于各种查询；以及 Context Focus，可以返回每篇文档里回答了查询的段落。仍然只支持文本，也仍然不支持任务指令",
  "<strong>Not yet priced</strong> — Cohere’s pricing page lists no Rerank 5 price yet, so the models table says so and the cost calculator keeps Rerank 4 for now. The release watch now also reads Cohere’s pricing page and will flag the price when it appears":
    "<strong>还没有价格</strong> —— Cohere 的价格页还没列出 Rerank 5 的价格，所以模型对比表如实写明，成本计算器暂时仍用 Rerank 4。发布监控现在也会读 Cohere 的价格页，价格一出现就会提醒",
  "16 Oct 2026 (evening) — Pages for LightOn-rerank, GTE and Contextual AI":
    "2026 年 10 月 16 日（晚）—— LightOn-rerank、GTE 和 Contextual AI 有了专页",
  "<strong>Three more model pages</strong> — <a href=\"/models/lighton-rerank.html\">LightOn-rerank</a> (six Apache 2.0 models for text and page images, pointwise or listwise, with LightOn’s ViDoRe V3 and BEIR runs), <a href=\"/models/gte-reranker.html\">GTE rerankers</a> (Alibaba’s 149M English and 306M multilingual cross-encoders, 8,192 tokens, CPU or browser) and <a href=\"/models/contextual-rerank.html\">Contextual AI Rerank v2</a> (instruction-following; non-commercial weights or a paid API)":
    "<strong>新增三个模型页面</strong> —— <a href=\"/models/lighton-rerank.html\">LightOn-rerank</a>（六个 Apache 2.0 模型，能处理文本和页面图片，分逐点和列表式，附 LightOn 在 ViDoRe V3 和 BEIR 上的测试）、<a href=\"/models/gte-reranker.html\">GTE 重排序模型</a>（阿里巴巴的 149M 英文和 306M 多语言交叉编码器，8,192 token，CPU 或浏览器都能跑）和 <a href=\"/models/contextual-rerank.html\">Contextual AI Rerank v2</a>（跟随指令；非商用权重或付费 API）",
  "<strong>On the homepage</strong> — zerank-2 and Qwen3-VL-Reranker join the model cards, and the three new pages are linked below them":
    "<strong>首页</strong> —— 模型卡片加上了 zerank-2 和 Qwen3-VL-Reranker，三个新页面的链接放在卡片下方",
  "<strong>Checked daily</strong> — 13 new figures from LightOn’s and Alibaba’s model cards go into the daily source check":
    "<strong>每天核对</strong> —— 来自 LightOn 和阿里巴巴模型卡的 13 个新数字进了每日来源核对",
  "16 Oct 2026 (afternoon) — Contextual AI’s hosted API":
    "2026 年 10 月 16 日（下午）—— Contextual AI 的托管 API",
  "<strong>The commercial route to Contextual AI Rerank v2</strong> — the site only listed the open weights, which are non-commercial. The <a href=\"/models/#contextual-api\">models table</a> now has Contextual’s hosted API too: ctxl-rerank-v2-instruct-multilingual, its -mini and the older v1, priced per token. The scenario and instruction guides point to it, and the <a href=\"/rerank-cost-calculator.html\">cost calculator</a> includes v2 and v2-mini":
    "<strong>Contextual AI Rerank v2 的商用渠道</strong> —— 网站之前只列了它的开源权重，而权重只能非商用。现在<a href=\"/models/#contextual-api\">模型对比表</a>加上了 Contextual 的托管 API：ctxl-rerank-v2-instruct-multilingual、它的 -mini 版和较早的 v1，按 token 计费。按场景选型和指令跟随两篇指南都指向了它，<a href=\"/rerank-cost-calculator.html\">成本计算器</a>也加入了 v2 和 v2-mini",
  "16 Oct 2026 (later) — Three more options in the cost calculator":
    "2026 年 10 月 16 日（稍晚）—— 成本计算器多了三个选项",
  "<strong>ZeroEntropy, Amazon Bedrock and Pinecone in the <a href=\"/rerank-cost-calculator.html\">cost calculator</a></strong> — zerank-2 per token, Amazon Rerank 1.0 per query of up to 100 documents, and Pinecone’s pinecone-rerank-v0 / bge-reranker-v2-m3 per request of up to 100. Two are left out on purpose: Cohere Rerank 3.5 on Bedrock, because AWS’s page gives two different per-document token limits, and Cohere on Pinecone, because Pinecone doesn’t define its “rerank unit”":
    "<strong><a href=\"/rerank-cost-calculator.html\">成本计算器</a>加入 ZeroEntropy、Amazon Bedrock 和 Pinecone</strong> —— zerank-2 按 token，Amazon Rerank 1.0 按每次最多 100 篇文档的查询，Pinecone 的 pinecone-rerank-v0 / bge-reranker-v2-m3 按每次最多 100 篇文档的请求计费。有两项是故意不计入的：Bedrock 上的 Cohere Rerank 3.5，因为 AWS 页面给出了两个不同的单文档 token 上限；Pinecone 上的 Cohere，因为 Pinecone 没说明它的“rerank 单位”是什么",
  "<strong>zerank-2-small and zerank-2-nano</strong> — named on the <a href=\"/models/zerank.html\">zerank-2 page</a>; ZeroEntropy lists them but publishes no price or model card yet":
    "<strong>zerank-2-small 和 zerank-2-nano</strong> —— 已写进 <a href=\"/models/zerank.html\">zerank-2 页面</a>；ZeroEntropy 列出了这两个模型，但还没公布价格或模型卡",
  "16 Oct 2026 — Pinecone and Amazon Bedrock":
    "2026 年 10 月 16 日 —— Pinecone 和 Amazon Bedrock",
  "<strong>Two hosted platforms added</strong> — the <a href=\"/models/\">models table</a> gains Amazon Bedrock (Amazon Rerank 1.0 and Cohere Rerank 3.5, priced per 1,000 queries) and Pinecone (its own pinecone-rerank-v0, plus bge-reranker-v2-m3 and cohere-rerank-4-fast). Both were on the release watch but nowhere on the site":
    "<strong>新增两个托管平台</strong> —— <a href=\"/models/\">模型对比表</a>加入 Amazon Bedrock（Amazon Rerank 1.0 和 Cohere Rerank 3.5，按每 1,000 次查询计价）和 Pinecone（自家的 pinecone-rerank-v0，以及 bge-reranker-v2-m3 和 cohere-rerank-4-fast）。这两家一直在发布监控里，但网站上一处都没提",
  "<strong>Pinecone in the vector database guide</strong> — <a href=\"/guides/rerank-vector-database.html#pinecone\">a worked example</a> of reranking inside the database: the three models, their limits and plans, and two things Pinecone’s docs say that are easy to miss (cohere-rerank-3.5 is now answered by 4-fast; Cohere’s model runs on Azure)":
    "<strong>向量数据库指南加了 Pinecone</strong> —— <a href=\"/guides/rerank-vector-database.html#pinecone\">一个在数据库里重排的完整例子</a>：三个模型、各自的限制和套餐，以及 Pinecone 文档里两条容易漏看的说明（cohere-rerank-3.5 现在由 4-fast 响应；Cohere 的模型跑在 Azure 上）",
  "<strong>Checked daily</strong> — the 13 new prices and limits are in the daily source check, including Bedrock’s, which AWS’s pricing page only renders from its price list":
    "<strong>每天核对</strong> —— 新增的 13 个价格和限制都进了每日来源核对，包括 AWS 价格页只从其价目表动态渲染的 Bedrock 价格",
  "15 Oct 2026 (last) — A shorter changelog":
    "2026 年 10 月 15 日（最后）—— 更新日志变短了",
  "<strong>Older months folded</strong> — this page shows the ten newest entries; everything earlier is grouped by month and opens with a click. Links to an older entry, including the ones in the RSS feed, open its month and land on it":
    "<strong>较早的月份折叠起来</strong> —— 本页只展开最新的十条，更早的按月份分组，点一下就能展开。指向旧条目的链接（包括 RSS 里的）会自动展开对应月份并跳到那一条",
  "15 Oct 2026 (late) — Previous and next on the reading path":
    "2026 年 10 月 15 日（稍晚）—— 阅读路线有了上一篇和下一篇",
  "<strong>Reading-path links</strong> — the five guides in the reading order on the guides page (what a reranker is, cross- vs bi-encoders, adding reranking to RAG, hybrid retrieval, evaluation) now end with links to the guide before and after, and say which step of five you’re on":
    "<strong>阅读路线导航</strong> —— 指南页阅读路线上的五篇（什么是 reranker、Cross- 与 Bi-encoder、为 RAG 加重排序、混合检索、评测）末尾现在有上一篇和下一篇的链接，并标明你读到了五篇中的第几篇",
  "15 Oct 2026 — Pages for zerank-2 and Qwen3-VL-Reranker":
    "2026 年 10 月 15 日 —— zerank-2 和 Qwen3-VL-Reranker 有了专页",
  "<strong><a href=\"/models/zerank.html\">zerank-2</a></strong> — ZeroEntropy’s 4B reranker gets its own page: the licence conflict between its model card (Apache 2.0) and ZeroEntropy’s docs (non-commercial), ZeroEntropy’s seven-domain scores against Cohere rerank-3.5, API pricing and a quick start":
    "<strong><a href=\"/models/zerank.html\">zerank-2</a></strong> —— ZeroEntropy 的 4B 重排序模型有了单独的页面：模型卡（Apache 2.0）和 ZeroEntropy 文档（非商业）在许可证上的矛盾、ZeroEntropy 七个领域对比 Cohere rerank-3.5 的分数、API 价格和快速上手",
  "<strong><a href=\"/models/qwen3-vl-reranker.html\">Qwen3-VL-Reranker</a></strong> — the 2B and 8B rerankers for page images, screenshots and video, with Qwen’s own scores against jina-reranker-m0 and the hosted options from mainland China":
    "<strong><a href=\"/models/qwen3-vl-reranker.html\">Qwen3-VL-Reranker</a></strong> —— 面向页面图片、截图和视频的 2B 与 8B 重排序模型，包括 Qwen 自己对比 jina-reranker-m0 的分数，以及在中国大陆可用的托管选项",
  "<strong>Every new figure checked daily</strong> — the 46 scores and prices on the two pages are in the daily source check, like the rest of the site’s numbers":
    "<strong>新增数字每天核对</strong> —— 两个页面上的 46 个分数和价格已加入每日来源核对，和站内其他数字一样",
  "15 Oct 2026 — Pages load faster on a repeat visit":
    "2026 年 10 月 15 日 —— 再次访问时页面打开更快",
  "<strong>Styles and scripts are cached</strong> — every page view used to ask Cloudflare whether the stylesheet and scripts had changed, one round trip per file, which is slow from mainland China. Each file’s address now carries a fingerprint of its contents, so the browser keeps it for a year and fetches a new copy only when it really changes":
    "<strong>样式和脚本可以缓存了</strong> —— 以前每打开一个页面，浏览器都要逐个文件去问 Cloudflare 样式表和脚本有没有变，每个文件一次往返，在中国大陆访问时尤其慢。现在每个文件的地址都带上了内容指纹，浏览器可以保留一年，只有文件真正改动时才重新下载",
  "15 Oct 2026 (late night) — The privacy page names the analytics it runs":
    "2026 年 10 月 15 日（凌晨）—— 隐私说明写明了所用的访问统计",
  "<strong>Privacy page corrected</strong> — it said the site ran no analytics, but Cloudflare Web Analytics has been counting page views. The page now says so, and what Cloudflare documents about it: no cookies or local storage, no fingerprinting, no personal data, and no query strings, so demo share-link text isn’t included":
    "<strong>更正隐私说明</strong> —— 页面原来写着本站不运行任何统计，但 Cloudflare Web Analytics 一直在统计页面浏览量。现在页面如实写明了这一点，并列出 Cloudflare 文档中的说明：不使用 cookie 或本地存储、不做指纹识别、不收集个人数据、不记录查询参数，所以 Demo 分享链接里的文字不在其中",
  "15 Oct 2026 (night) — The security policy now blocks, not just reports":
    "2026 年 10 月 15 日（深夜）—— 安全策略从只报告改为拦截",
  "<strong>Content-Security-Policy enforced</strong> — the policy added on 27 Sep only reported what it would have blocked. The daily runs that load every demo model through it have stayed clean since, and the demo loads without errors from a network in mainland China, so browsers now block anything the policy doesn’t allow":
    "<strong>强制执行 Content-Security-Policy</strong> —— 9 月 27 日加上的策略此前只报告它会拦截什么。此后每天用它加载全部 Demo 模型的检查一直没有问题，在中国大陆网络下打开 Demo 也没有报错、能正常加载，所以现在浏览器会直接拦截策略不允许的内容",
  "<strong>Every live page checked daily</strong> — a new daily test loads each page from reranker.uk and fails on any policy violation, to catch something added in front of the site that the policy would block":
    "<strong>每天检查线上所有页面</strong> —— 新增一项每日测试，从 reranker.uk 逐页加载并在出现任何策略违规时失败，用来发现网站前面被额外加入、又会被策略拦下的内容",
  "15 Oct 2026 (evening) — Light or dark, as your system is set":
    "2026 年 10 月 15 日（晚）—— 深色还是浅色，跟随系统设置",
  "<strong>First visit follows your system theme</strong> — the site used to open in the dark theme for everyone. Until you use the theme switch, it now follows your operating system’s light or dark setting, and changes with it; once you’ve picked one with the switch, your choice stays":
    "<strong>首次访问跟随系统主题</strong> —— 以前网站对所有人都默认打开深色主题。现在在你使用主题切换按钮之前，网站会跟随操作系统的浅色或深色设置，系统切换时也会跟着变；一旦你用按钮选过，就以你的选择为准",
  "15 Oct 2026 (later) — Search the site":
    "2026 年 10 月 15 日（稍后）—— 全站搜索",
  "<strong>Site search</strong> — a search button in the header, or press <kbd>/</kbd> on any page, finds guides and model pages by title, section headings and description. It runs in your browser from a small index built with the site, the Chinese pages search the Chinese pages, and it works with the keyboard alone: arrow keys move through the results and <kbd>Esc</kbd> closes it":
    "<strong>站内搜索</strong> —— 点页头的搜索按钮，或在任意页面按 <kbd>/</kbd>，就能按标题、小节标题和简介找到指南和模型页。搜索在浏览器里运行，用的是随网站一起生成的小索引；中文页面只搜中文页面；只用键盘也能操作：方向键在结果间移动，<kbd>Esc</kbd> 关闭",
  "15 Oct 2026 — Guides in reading order; text no longer touches the screen edge on phones":
    "2026 年 10 月 15 日 —— 指南有了阅读顺序；手机上文字不再贴着屏幕边",
  "<strong>A reading order for the guides</strong> — the guides page now starts with the five guides meant to be read in sequence, numbered, then lists the pages for specific jobs: choosing a model, reranking from mainland China, costs, troubleshooting and the rest":
    "<strong>指南的阅读顺序</strong> —— 指南页现在先列出五篇需要按顺序读的指南并编了号，然后是解决具体问题的页面：选模型、在国内做重排序、算成本、排查问题等",
  "<strong>Margins on phones, everywhere</strong> — on every guide and model page, the text ran right up to the edges of a phone screen: a stylesheet rule meant to set top and bottom spacing was also removing the side margins. Fixed, and a new test checks every page at phone width":
    "<strong>手机上的页边距，全站修好</strong> —— 在手机上，每篇指南和模型页的正文都一直贴到屏幕边缘：一条本来只该设置上下间距的样式规则，把左右边距也清掉了。已修复，并新增一项测试，在手机宽度下逐页检查",
  "14 Oct 2026 (late night) — The models table keeps its first column on a phone":
    "2026 年 10 月 14 日（深夜）—— 手机上看模型对比表，第一列不再滑走",
  "<strong>Model names stay in view</strong> — on a phone the models table scrolls sideways, and the model name used to scroll away with it, leaving scores with no row label. The name column and the column headings now stay put while you scroll; on a desktop the table is unchanged":
    "<strong>模型名一直可见</strong> —— 在手机上横向滑动模型对比表时，模型名会跟着滑出屏幕，分数就对不上是哪个模型了。现在模型名这一列和表头在滑动时都固定不动；桌面端表格不变",
  "<strong>Side margins on phones</strong> — the homepage, changelog and demo sections had lost their side margins on phones, so the new pipeline diagram touched the screen edges. They’re back":
    "<strong>手机上的左右边距</strong> —— 首页、更新日志和 Demo 页的几个区块在手机上丢了左右边距，新的流程图因此贴着屏幕边缘。现在边距恢复了",
  "14 Oct 2026 (night) — Homepage diagram corrected; shortcuts for the job in front of you":
    "2026 年 10 月 14 日（夜）—— 更正首页流程图；常用任务直接能点到",
  "<strong>The pipeline diagram was labelling the wrong arrows</strong> — “top 50–100” sat on the arrow into the retriever, and “top 5–10” sat on the arrow into the reranker. Those counts are what each stage returns, not what it receives. The diagram now shows the retriever returning 50–100 candidates and the reranker keeping the top 5, and on a phone it stacks instead of shrinking the labels until they cannot be read":
    "<strong>流程图把数字标在了错误的箭头上</strong> —— “top 50–100”写在进入检索器的箭头上，“top 5–10”写在进入重排序器的箭头上。这两个数字是每一级返回的结果，不是它收到的输入。现在图上写的是：检索器返回 50–100 个候选，重排序器只留下前 5 个。手机上改为纵向排列，不再把字缩到看不清",
  "<strong>Four shortcuts</strong> — choose a model by scenario, rerank from mainland China, the cost calculator, and what to check when reranking didn't help. They were already on the site; the homepage didn't point at them":
    "<strong>四个快捷入口</strong> —— 按场景选型、在国内做重排序、成本计算器，以及重排序没起作用时该查什么。这些页面本来就有，首页之前没有指向它们",
  "14 Oct 2026 (later) — Every page has its own preview card":
    "2026 年 10 月 14 日（稍后）—— 每个页面都有自己的分享卡片",
  "<strong>Share previews that say what the page is</strong> — a link to any page used to show the same site-wide cover in WeChat, X or Slack. Each page now has its own card with its title, description and section, in English or Chinese to match the page, and CI checks the cards stay in step with the pages":
    "<strong>分享时能看出是哪一页</strong> —— 之前在微信、X 或 Slack 里分享任何页面，显示的都是同一张网站封面。现在每个页面都有自己的卡片，显示标题、简介和所属栏目，中英文页面各用对应的语言；CI 会检查卡片和页面内容保持一致",
  "14 Oct 2026 — New guide: reranking in mainland China":
    "2026 年 10 月 14 日 —— 新指南：在国内做重排序",
  "<strong>Alibaba Cloud, SiliconFlow or your own server</strong> — a guide for readers whose servers are in mainland China: what each route offers, prices in yuan, Qwen’s Chinese retrieval scores (CMTEB-R) for the open models, working code for Model Studio and SiliconFlow, and how to download weights through hf-mirror.com or ModelScope. Every price and score on it is checked daily against the vendor’s own page":
    "<strong>阿里云百炼、硅基流动，还是自己部署</strong> —— 写给服务器在国内的读者：每条路能提供什么、人民币价格、Qwen 公布的开源模型中文检索分数（CMTEB-R）、百炼和硅基流动的可运行代码，以及如何通过 hf-mirror.com 或魔搭下载模型。页面上的每个价格和分数都每天和厂商自己的页面核对",
  "12 Oct 2026 (later) — Every benchmark figure is now checked daily; Mixedbread v1 figures corrected":
    "2026 年 10 月 12 日（稍后）—— 所有基准分数都纳入每日核对；更正 Mixedbread v1 的分数",
  "<strong>About 70 more figures under the daily source check</strong> — the benchmark tables on the Jina and Qwen pages, and the third-party figures quoted in the models table’s notes, were typed into the pages, so a vendor revising a number would have gone unnoticed. Each one is now read from the vendor’s own model card and checked against it every day, like the rest of the site’s numbers. The gte-multilingual row also gains the scores Qwen published for it":
    "<strong>又有约 70 个数字纳入每日来源核对</strong> —— Jina 和 Qwen 页面上的基准表，以及模型对比表注释里引用的第三方数字，之前都是手写在页面里的，厂商改了数字也发现不了。现在每个数字都从厂商自己的模型卡读取，并像网站上其他数字一样每天核对。gte-multilingual 那一行也补上了 Qwen 为它公布的分数",
  "<strong>Mixedbread v1, corrected</strong> — the Mixedbread page showed xsmall-v1 and base-v1 at ~55.5 and ~59.8 BEIR, and an MS MARCO column from ~38.0 to ~42.3, none of which we could trace. Mixedbread’s own model cards give 43.9 and 46.9 on their 11-dataset BEIR run, with Accuracy@3, and no MS MARCO figures; the table now shows those":
    "<strong>更正 Mixedbread v1</strong> —— Mixedbread 页面之前写 xsmall-v1 和 base-v1 的 BEIR 约为 55.5 和 59.8，还有一列 MS MARCO（约 38.0 到 42.3），这些我们都查不到出处。Mixedbread 自己的模型卡给出的是 11 个 BEIR 数据集上的 43.9 和 46.9（附 Accuracy@3），没有 MS MARCO 分数；表格已改为这些数字",
  "12 Oct 2026 — Older guides brought up to date; framework code re-run":
    "2026 年 10 月 12 日 —— 旧指南全面更新；框架代码重新实测",
  "<strong>Choosing by scenario</strong> — the guide recommended a “Voyage code” and a “legal-tuned” Voyage reranker that don’t exist, and Cohere v3.5 for multilingual work. It now points at current models, with new sections for Chinese and multilingual search (including Alibaba Cloud and SiliconFlow in mainland China) and for scanned PDFs and screenshots (Qwen3-VL-Reranker, LightOn-rerank)":
    "<strong>按场景选择</strong> —— 这篇指南之前推荐了并不存在的“Voyage code”和“法律专用” Voyage 重排序模型，多语言场景还推荐 Cohere v3.5。现在改为当前的模型，并新增两节：中文与多语言检索（包括国内的阿里云百炼和硅基流动），以及扫描 PDF 和截图（Qwen3-VL-Reranker、LightOn-rerank）",
  "<strong>Code that runs on today’s libraries</strong> — we re-ran the RAG guide’s framework examples. LangChain 1.0 moved the reranking retriever to <code>langchain-classic</code>, and Haystack 3 no longer ships a cross-encoder ranker in its core package, so both snippets failed with an import error; they are fixed and were run on LangChain 1.4, LlamaIndex 0.14 and Haystack 3.3. The examples now use bge-reranker-v2-m3 instead of the 2023 bge-reranker-base, and the Jina API example uses jina-reranker-v3.5":
    "<strong>能在当前版本上跑通的代码</strong> —— 我们重新运行了 RAG 指南里的框架示例。LangChain 1.0 把重排序检索器移到了 <code>langchain-classic</code>，Haystack 3 的核心包里也不再有 cross-encoder 排序组件，所以这两段代码都会报导入错误；现已修好，并在 LangChain 1.4、LlamaIndex 0.14 和 Haystack 3.3 上实际跑通。示例模型从 2023 年的 bge-reranker-base 换成 bge-reranker-v2-m3，Jina API 示例改用 jina-reranker-v3.5",
  "<strong>Self-hosting</strong> — the model table starts from bge-reranker-v2-m3, drops an unsourced “2026 open SOTA” label, adds gte-multilingual-reranker-base, points to ready-made servers (Text Embeddings Inference, Infinity), and works out memory from parameter counts instead of a guess":
    "<strong>自建部署</strong> —— 模型表改为从 bge-reranker-v2-m3 开始，去掉了没有出处的“2026 开源 SOTA”标签，加入 gte-multilingual-reranker-base，介绍了现成的推理服务（Text Embeddings Inference、Infinity），显存估算也改为按参数量计算，而不是凭感觉",
  "<strong>Instruction-following</strong> — the guide adds Alibaba Cloud’s <code>instruct</code> parameter and Mixedbread’s listwise model. The ColBERT guide’s “updated” date now shows its 9 October change":
    "<strong>指令跟随</strong> —— 指南加入了阿里云的 <code>instruct</code> 参数和 Mixedbread 的列表式模型。ColBERT 指南的“更新日期”也改成了 10 月 9 日那次修改",
  "9 Oct 2026 (night) — The cost calculator covers Google, Alibaba Cloud and SiliconFlow":
    "2026 年 10 月 9 日（夜）—— 成本计算器加入 Google、阿里云和硅基流动",
  "<strong>Five more prices in the cost calculator</strong> — Google Vertex AI ranking (per query of up to 100 documents) and Alibaba Cloud’s international qwen3-rerank (per token) join Cohere and Voyage in the dollar table. A new yuan table compares Alibaba Cloud’s Beijing-region qwen3-rerank / qwen3.7-text-rerank with SiliconFlow’s bge-reranker-v2-m3, and warns when your passages are longer than qwen3-rerank accepts. Every price is the same daily-checked figure the models table shows":
    "<strong>成本计算器新增五个价格</strong> —— Google Vertex AI 排序（按查询计费，每次最多 100 篇文档）和阿里云国际版 qwen3-rerank（按 token 计费）与 Cohere、Voyage 一起列在美元表里。新增的人民币表对比阿里云北京地域的 qwen3-rerank / qwen3.7-text-rerank 和硅基流动的 bge-reranker-v2-m3，段落超过 qwen3-rerank 的长度上限时会提示。所有价格都和模型对比表用的是同一组每天核对的数字",
  "9 Oct 2026 (evening) — Alibaba Cloud, SiliconFlow and Google’s ranking API in the models table":
    "2026 年 10 月 9 日（晚）—— 阿里云百炼、硅基流动和 Google 排序 API 加入模型对比表",
  "<strong>Hosted rerankers you can buy in China, and Google’s</strong> — the models table now lists Alibaba Cloud Model Studio (qwen3-rerank at ¥0.5 per million tokens in China or $0.1 internationally, the 201-language qwen3.7-text-rerank, and qwen3-vl-rerank for images and video), SiliconFlow (bge-reranker-v2-m3 free, Qwen3-Reranker 0.6B / 4B / 8B on the same endpoint) and Google Vertex AI ranking ($1.00 per 1,000 queries). Prices come from each vendor’s price page and are checked daily":
    "<strong>国内能直接买到的托管重排序，以及 Google 的</strong> —— 模型对比表新增阿里云百炼（qwen3-rerank 国内每百万 token ¥0.5、国际 $0.1，支持 201 种语言的 qwen3.7-text-rerank，以及处理图片和视频的 qwen3-vl-rerank）、硅基流动（bge-reranker-v2-m3 免费，同一接口还提供 Qwen3-Reranker 0.6B / 4B / 8B）和 Google Vertex AI 排序（每 1,000 次查询 $1.00）。价格都取自各厂商的价格页，每天核对",
  "<strong>The release watch now catches qwen3.7-text-rerank</strong> — Alibaba’s newest reranker didn’t match the watch’s pattern for Alibaba model names; it does now":
    "<strong>新发布检查现在能发现 qwen3.7-text-rerank</strong> —— 阿里最新的重排序模型之前没匹配上检查规则里的阿里模型名格式，现在补上了",
  "9 Oct 2026 (later) — Hosted rerankers watched too; Mixedbread’s new listwise model":
    "2026 年 10 月 9 日（稍后）—— 托管重排序 API 也纳入每日检查；Mixedbread 的新列表式模型",
  "<strong>Eleven more vendor pages watched</strong> — the daily release check now also reads the model lists of ZeroEntropy, Mixedbread, Alibaba Cloud Model Studio, SiliconFlow, Pinecone, Contextual AI, Amazon Bedrock, Google Vertex AI and NVIDIA NIM, so hosted-only rerankers are noticed too, including ones sold mainly in China":
    "<strong>多盯 11 个厂商页面</strong> —— 每日新发布检查现在还会读取 ZeroEntropy、Mixedbread、阿里云百炼（Model Studio）、硅基流动、Pinecone、Contextual AI、Amazon Bedrock、Google Vertex AI 和 NVIDIA NIM 的模型列表，只以托管 API 形式发布的重排序模型（包括主要面向国内的）也能及时发现",
  "<strong>Mixedbread’s hosted reranker has moved on</strong> — Mixedbread now lists v1 and v2 as legacy models and reranks inside Mixedbread Search with mxbai-rerank-v3.1-listwise, a listwise, instruction-following model whose weights aren’t published. The Mixedbread page says so, with the instruction-following figures from Mixedbread’s announcement, checked daily":
    "<strong>Mixedbread 的托管重排序已经换代</strong> —— Mixedbread 现在把 v1、v2 列为旧版模型，在 Mixedbread Search 内用 mxbai-rerank-v3.1-listwise 重排序，这是一个能跟随指令的列表式模型，权重未公开。Mixedbread 页面已写明这一点，并附上 Mixedbread 公告里的指令跟随评测数字，每天核对",
  "<strong>zerank-2’s licence</strong> — the weights on Hugging Face were relicensed to Apache 2.0 in July 2026, while ZeroEntropy’s own docs still call them non-commercial; the models table now notes the conflict. NVIDIA’s smaller llama-nemotron-rerank-500m-v2 is mentioned beside the 1B":
    "<strong>zerank-2 的许可</strong> —— Hugging Face 上的权重在 2026 年 7 月改为 Apache 2.0 许可，而 ZeroEntropy 自己的文档仍写着非商用；模型对比表现在注明了这一矛盾。NVIDIA 更小的 llama-nemotron-rerank-500m-v2 也在 1B 旁边提到",
  "9 Oct 2026 — Three rerankers the release watch had missed; ColBERT through sentence-transformers":
    "2026 年 10 月 9 日 —— 补上新发布检查漏掉的三个重排序模型；用 sentence-transformers 跑 ColBERT",
  "<strong>The release watch was looking in too few places</strong> — it only checked 14 organisations on Hugging Face, and only models with “rerank” in the name. It now checks every model Hugging Face tags as a reranker, whoever published it, plus popular ones the site has never mentioned, and new releases of the libraries the demo and guides use":
    "<strong>新发布检查看的范围太窄</strong> —— 之前只查 Hugging Face 上的 14 个机构，而且只看名字里带“rerank”的模型。现在会检查 Hugging Face 标为重排序的所有模型（不论谁发布），以及本站从没提过的热门模型，还有 Demo 和指南所用库的新版本",
  "<strong>Qwen3-VL-Reranker, zerank-2 and gte-multilingual-reranker-base in the models table</strong> — Qwen’s 2B / 8B reranker for text, images, screenshots and video; ZeroEntropy’s Apache 2.0 4B model, also sold as an API; and Alibaba’s 306M multilingual model, which supports 70+ languages. Each row shows the vendor’s own figures with how they were measured, checked daily against the model card":
    "<strong>模型对比表新增 Qwen3-VL-Reranker、zerank-2 和 gte-multilingual-reranker-base</strong> —— Qwen 能处理文本、图片、截图和视频的 2B / 8B 重排序模型；ZeroEntropy 以 Apache 2.0 开源、也作为 API 出售的 4B 模型；以及阿里巴巴支持 70 多种语言的 306M 多语言模型。每一行都列出厂商自己的数字和测试方法，每天和模型卡核对",
  "<strong>CLM-v0.1-8B, explained rather than added</strong> — the most-liked reranker-tagged model on Hugging Face scores actions for agents, not passages for RAG; the models page now says so":
    "<strong>CLM-v0.1-8B：说明原因，不收录</strong> —— Hugging Face 上点赞最多的“重排序”标签模型，打分对象是智能体的动作，而不是 RAG 里的段落；模型页现在写明了这一点",
  "<strong>ColBERT code that runs</strong> — the late-interaction guide’s snippet searched a ColBERT index it never built. It now rescores candidates with sentence-transformers 6’s <code>MultiVectorEncoder</code>, which we ran on version 6.1.0":
    "<strong>能跑通的 ColBERT 代码</strong> —— late-interaction 指南里的代码去检索一个从没建过的 ColBERT 索引。现在改为用 sentence-transformers 6 的 <code>MultiVectorEncoder</code> 对候选重新打分，我们在 6.1.0 版上实际跑过",
  "5 Oct 2026 — Voyage rerank-3, what changed; LightOn-rerank added":
    "2026 年 10 月 5 日 —— Voyage rerank-3 有哪些变化；新增 LightOn-rerank",
  "<strong>Voyage rerank-3, from Voyage’s announcement</strong> — the site said Voyage’s docs didn’t say whether rerank-3 takes natural-language instructions. Voyage’s 30 September announcement does: the Rerank 3 series keeps them. The Voyage page now covers what changed — a drop-in upgrade at the same price, scores calibrated to rerank-2.5, the largest gains on long documents and code, and Voyage’s own comparison against Cohere and Qwen3 — with each figure checked daily against the announcement":
    "<strong>Voyage rerank-3：依据 Voyage 的发布公告</strong> —— 本站之前写的是 Voyage 文档没说 rerank-3 是否支持自然语言指令。Voyage 9 月 30 日的发布公告明确说了：Rerank 3 系列保留这项能力。Voyage 页面新增了“rerank-3 有哪些变化”：价格不变的直接升级、分数按 rerank-2.5 校准、长文档和代码提升最大，以及 Voyage 自己与 Cohere、Qwen3 的对比 —— 每个数字每天都会和公告核对",
  "<strong>LightOn-rerank in the models table</strong> — LightOn’s Apache 2.0 family (0.8B / 2B / 4B, pointwise or listwise) scores text passages and document-page images with one model. The table shows LightOn’s own BEIR figure with its protocol, which differs from the other rows":
    "<strong>模型对比表新增 LightOn-rerank</strong> —— LightOn 的 Apache 2.0 模型系列（0.8B / 2B / 4B，逐点或列表式）用一个模型同时给文本段落和文档页面图片打分。表中列出 LightOn 自己的 BEIR 数字及其测试方法，与其他行不同",
  "<strong>A daily watch for new releases</strong> — every morning the site now checks Hugging Face and the Cohere, Voyage and Jina model pages for rerankers it doesn’t cover yet, and adds them after reading each vendor’s own announcement":
    "<strong>每天检查新发布</strong> —— 现在每天早上都会检查 Hugging Face 以及 Cohere、Voyage、Jina 的模型页面，发现本站还没收录的重排序模型后，先阅读厂商自己的公告，再更新到网站",
  "3 Oct 2026 — The RAG guide’s model picks, corrected; the Chinese pages, finished":
    "2026 年 10 月 3 日 —— 修正 RAG 指南的模型推荐，补完中文页面",
  "<strong>“Which reranker to pick” was out of date</strong> — the RAG guide called bge-reranker-v2-m3 English-only (it’s BAAI’s multilingual model), recommended Cohere Rerank v3.5 for “best multilingual quality” and Voyage Rerank 2. It now points at Cohere Rerank 4 and Voyage rerank-3, describes each by how it bills and what it supports rather than with an unsourced superlative, and its code sample uses Cohere’s current client and model":
    "<strong>“该选哪个 reranker”过时了</strong> —— RAG 指南把 bge-reranker-v2-m3 说成仅支持英文（它其实是 BAAI 的多语言模型），还推荐 Cohere Rerank v3.5 为“最佳多语言质量”、以及 Voyage Rerank 2。现在改为推荐 Cohere Rerank 4 和 Voyage rerank-3，按计费方式和支持的能力来描述，不再用没有出处的最高级说法；示例代码也换成了 Cohere 当前的客户端和模型",
  "<strong>English left on the Chinese pages</strong> — five guides’ tables of contents, the RAG pipeline diagram, every source note on the model table’s BEIR column, the demo’s input hints and screen-reader labels, and several badges were still in English. Tables of contents now take their wording from the translated headings, so they can’t fall behind again":
    "<strong>中文页面里残留的英文</strong> —— 五篇指南的目录、RAG 流水线示意图、模型对比表 BEIR 列的全部出处说明、Demo 的输入提示和读屏标签，以及若干标签徽章，之前都还是英文。现在目录直接取自翻译后的标题，以后不会再落下",
  "2 Oct 2026 — Structured data that matches the page":
    "2026 年 10 月 2 日 —— 结构化数据与页面内容保持一致",
  "<strong>Hidden FAQs removed</strong> — five pages carried FAQ markup for questions the page never shows, and it had gone stale: it still said Jina v3 beats Qwen3-Reranker-4B and quoted a Hit@1 tie, both withdrawn from the visible pages. Search engines and AI assistants read that markup, so it’s gone (Google stopped showing FAQ results for sites like this in 2023 anyway)":
    "<strong>删掉了隐藏的 FAQ</strong> —— 有五个页面带着 FAQ 结构化数据，但这些问答在页面上并不显示，而且内容已经过时：仍然写着 Jina v3 超过 Qwen3-Reranker-4B，还引用了一个 Hit@1 打平的数字，这两条在正文里早已撤回。搜索引擎和 AI 助手会读取这些数据，所以全部删掉（Google 从 2023 年起就不再为这类网站显示 FAQ 结果了）",
  "<strong>Chinese pages describe themselves in Chinese</strong> — the /zh/ pages shipped the English structured data verbatim, some declaring their language as English. Headlines, descriptions, language and breadcrumbs now come from each page’s own title and description at build time, so they can’t drift from the page again; a CI check enforces it":
    "<strong>中文页面的结构化数据改成中文</strong> —— 之前 /zh/ 页面原样带着英文的结构化数据，有的还把语言标成英文。现在标题、描述、语言和面包屑导航都在构建时从页面自己的标题和描述生成，不会再和页面内容脱节；CI 里加了检查来保证这一点",
  "1 Oct 2026 — The demo recovers when the mirror can’t serve":
    "2026 年 10 月 1 日 —— 镜像下载失败时，Demo 会自动换回原站",
  "<strong>Automatic fallback between model hosts</strong> — the demo picks whichever of huggingface.co and hf-mirror.com answers first. Answering isn’t serving: outside mainland China, hf-mirror.com redirects every file to huggingface.co without the CORS header a browser needs, so if it won the race the model never loaded. A load that fails at the network level is now retried once on the other host":
    "<strong>模型下载源之间自动切换</strong> —— Demo 会在 huggingface.co 和 hf-mirror.com 之间选先响应的那个。但先响应不等于能下载：在中国大陆以外，hf-mirror.com 会把每个文件重定向回 huggingface.co，而且不带浏览器需要的 CORS 响应头，所以一旦它抢先，模型就加载不出来。现在如果因为网络原因加载失败，会自动换另一个下载源重试一次",
  "<strong>Tested against the real hosts</strong> — the daily real-network check now also loads each model with hf-mirror.com winning the race, and confirms the fallback ranks correctly. Every page is also checked for CSP violations on every pull request, not just the demo":
    "<strong>对着真实下载源测过</strong> —— 每日真实网络检查新增一项：让 hf-mirror.com 抢先，逐个加载三个模型，确认自动切换后排序结果正确。另外，每次提交 PR 时，全站每个页面都会检查有没有 CSP 违规，不再只查 Demo",
  "1 Oct 2026 — The demo scores about twice as fast":
    "2026 年 10 月 1 日 —— Demo 打分速度快了约一倍",
  "<strong>Multi-threaded inference in the demo</strong> — the demo pages are now cross-origin isolated, which lets ONNX Runtime Web score on several threads. Measured A/B on the same 4-vCPU runner: about 1.9× faster for all three models (Jina v1 tiny 424 → 229 ms for 10 passages). Browsers that don't support the isolation header simply stay single-threaded":
    "<strong>Demo 改为多线程推理</strong> —— Demo 页面现在开启了跨源隔离，ONNX Runtime Web 可以用多个线程打分。在同一台 4 核机器上做 A/B 实测：三个模型都快了约 1.9 倍（Jina v1 tiny 打分 10 段从 424 ms 降到 229 ms）。不支持隔离响应头的浏览器会保持单线程，不受影响",
  "<strong>Only where it's needed</strong> — isolation and a CSP that also allows blob: scripts (the threaded runtime loads that way) apply to the demo pages alone; every other page keeps the stricter policy. A new daily check confirms both on the live site":
    "<strong>只在需要的地方开启</strong> —— 跨源隔离和允许 blob: 脚本的 CSP（多线程运行时需要这样加载）只用于 Demo 页面；其他页面仍保持更严格的策略。新增的每日检查会在线上确认这两点",
  "1 Oct 2026 — Latency figures measured, or sourced, or gone":
    "2026 年 10 月 1 日 —— 延迟数字：要么实测，要么有出处，要么删掉",
  "<strong>The browser demo, measured</strong> — a new script runs the live demo in Chromium on a 4-vCPU GitHub Actions runner. Scoring 10 passages takes about 430 ms with Jina v1 tiny, 515 ms with ms-marco MiniLM and 1.4 s with mxbai xsmall. The site had claimed 30–80 ms and 50–150 ms":
    "<strong>浏览器 Demo 有了实测数字</strong> —— 新写了一个脚本，在 4 核的 GitHub Actions 机器上用 Chromium 跑在线 Demo。给 10 段打分：Jina v1 tiny 约 430 ms，ms-marco MiniLM 约 515 ms，mxbai xsmall 约 1.4 秒。网站原先写的是 30–80 ms 和 50–150 ms",
  "<strong>Demo model sizes corrected</strong> — the picker listed mxbai xsmall at 70 MB and ms-marco MiniLM at 90 MB; the demo actually downloads 92 MB and 23 MB. So ms-marco was labelled \"larger\" when it's the smallest, and mxbai \"balanced\" when it's the largest and slowest. The \"try a smaller model\" button now picks the actual smallest":
    "<strong>Demo 模型大小改正了</strong> —— 选择框里写 mxbai xsmall 70 MB、ms-marco MiniLM 90 MB；Demo 实际下载的是 92 MB 和 23 MB。所以 ms-marco 明明最小却被标成「更大」，mxbai 最大也最慢却被标成「均衡」。「换个更小的模型」按钮现在指向真正最小的那个",
  "<strong>Sourced where vendors publish</strong> — mixedbread's own A100 latencies on the mxbai page, and Jina's API latency figures on the Jina page":
    "<strong>厂商有公布的，就引用出处</strong> —— mxbai 专页引用了 mixedbread 自己公布的 A100 延迟，Jina 专页引用了 Jina 公布的 API 延迟",
  "<strong>Removed where nobody measured</strong> — the CPU/GPU millisecond ranges for bge and mxbai in the models table, Cohere's \"~100–200 ms\", and the self-hosting guide's T4 figure had no source; they're now described without numbers, and the RAG guide's latency table says which rows are estimates":
    "<strong>没人测过的，就删掉</strong> —— 模型对比表里 bge 和 mxbai 的 CPU / GPU 毫秒范围、Cohere 的「约 100–200 ms」、自建部署指南里的 T4 数字，都没有出处；现在改为不带数字的描述，RAG 指南的延迟表也注明了哪些行是估算",
  "1 Oct 2026 — Qwen3, Contextual AI, GTE and NVIDIA rows checked against their model cards":
    "2026 年 10 月 1 日 —— 对照官方模型卡核对 Qwen3、Contextual AI、GTE 与 NVIDIA 各行",
  "<strong>Contextual AI Rerank v2 was described wrongly</strong> — the table called it an English-only hosted API with prices on request. It has shipped open weights on Hugging Face since August 2025 (1B, 2B and 6B), covers 100+ languages with a 32K context, and is licensed CC BY-NC-SA — non-commercial":
    "<strong>Contextual AI Rerank v2 的描述是错的</strong> —— 表里写它是只支持英文、价格需询价的托管 API。实际上它自 2025 年 8 月起就在 Hugging Face 上提供开源权重（1B、2B、6B），支持 100+ 种语言、32K 上下文，许可证是 CC BY-NC-SA —— 仅限非商用",
  "<strong>Two unsourced scores removed</strong> — the NVIDIA row's \"Hit@1 83.0\" and the GTE row's \"ties nemotron on Hit@1\" appear in neither model card. NVIDIA report Recall@5 for their own embed + rerank pipeline; GTE now shows Alibaba's own 56.19 BEIR":
    "<strong>删掉两个没有出处的分数</strong> —— NVIDIA 那行的「Hit@1 83.0」和 GTE 那行的「Hit@1 与 nemotron 打平」，在两家的模型卡里都找不到。NVIDIA 公布的是自家向量模型 + 重排序整条流水线的 Recall@5；GTE 现在显示阿里自己公布的 BEIR 56.19",
  "<strong>Qwen3 numbers now sourced</strong> — the table shows Qwen's own MTEB-R (65.80, 69.76, 69.02). \"The 4B edges the 8B by ~0.48 on BEIR\" is corrected to 0.74 on MTEB-R, with the 8B ahead on Chinese, multilingual, long-document and code. The Qwen page had still been comparing against \"bge ~60\" and \"mxbai ~62\", both withdrawn earlier; it now shows Qwen's full table":
    "<strong>Qwen3 的分数有了出处</strong> —— 表里现在显示 Qwen 自己公布的 MTEB-R（65.80、69.76、69.02）。「4B 在 BEIR 上比 8B 高约 0.48」更正为 MTEB-R 上高 0.74，而中文、多语言、长文档和代码上是 8B 领先。Qwen 专页之前还在拿「bge 约 60」「mxbai 约 62」做对比，这两个数字早已撤回；现在改为展示 Qwen 的完整评测表",
  "<strong>Qwen3 takes instructions</strong> — its page said \"maybe not\" for instruction-shaped relevance, but the Qwen rerankers are instruction-aware. The quick start now uses the model card's own sentence-transformers code, and the instruction-following guide lists three rerankers that take an instruction, with real usage":
    "<strong>Qwen3 支持指令</strong> —— 它的专页原先说需要指令的场景「不太适合」，但 Qwen 重排序模型本身就支持指令。快速上手现在用的是模型卡里官方的 sentence-transformers 代码，指令跟随指南也列出了三款支持指令的重排序器及其实际用法",
  "1 Oct 2026 — Cohere's 500-token rule, and Voyage rerank-3":
    "2026 年 10 月 1 日 —— Cohere 的 500 token 规则，以及 Voyage rerank-3",
  "<strong>A correction to our own correction</strong> — in September this site called it a myth that Cohere splits documents over 500 tokens into extra billable chunks. Cohere's own pricing FAQ says it does: a document over 500 tokens, query included, counts once per 500-token chunk toward a search's 100 documents. The cost calculator now models that, and the \"long passages favour Cohere\" rule it used to give is gone":
    "<strong>更正我们自己的更正</strong> —— 9 月时本站说「Cohere 把超过 500 token 的文档拆成多块额外计费」是误传。但 Cohere 自己的价格 FAQ 写明确实如此：文档连同 query 超过 500 token，每 500 token 一块，每块都计入一次检索的 100 篇文档。成本计算器已按此重算，之前给出的「段落越长越适合 Cohere」的结论也随之撤回",
  "<strong>Voyage rerank-3 is current, not a preview</strong> — Voyage now list rerank-3 and -lite as their recommended rerankers and rerank-2.5 among older models. The Voyage page, models table and calculator lead with rerank-3. The 200M free tokens apply to rerank-3; the 33% Batch API discount and natural-language instructions are documented only for rerank-2.5":
    "<strong>Voyage rerank-3 已是正式版，不再是预览</strong> —— Voyage 现在把 rerank-3 和 -lite 列为推荐模型，rerank-2.5 归入旧模型。Voyage 专页、模型对比表和计算器都改为以 rerank-3 为主。2 亿免费 token 适用于 rerank-3；Batch API 的 33% 折扣和自然语言指令目前只在 rerank-2.5 的文档里写明",
  "<strong>Prices are sourced and checked daily</strong> — Cohere's per-search and Voyage's per-token prices now live in data/models.json; the calculator reads them from the page, and the daily source check confirms them against cohere.com/pricing and Voyage's docs":
    "<strong>价格有了出处，并且每天核对</strong> —— Cohere 的按次价格和 Voyage 的按 token 价格现在都放在 data/models.json 里；计算器直接从页面读取，每日来源检查会对照 cohere.com/pricing 和 Voyage 文档确认",
  "<strong>Smaller fixes</strong> — Cohere trial keys (1,000 calls a month) may not be used in production, so the scenario guide no longer suggests them for customer support; Cohere's context is 32,768 tokens, not 32,000; the RAG guide's API cost was more than ten times too low; rerank-2-lite's context is 8,000 tokens, not 16,000; Voyage does have a TypeScript library":
    "<strong>其他小修正</strong> —— Cohere 试用 key（每月 1,000 次调用）不得用于生产，场景指南不再推荐用它做客服；Cohere 的上下文是 32,768 token，不是 32,000；RAG 指南里的 API 成本低估了十倍以上；rerank-2-lite 的上下文是 8,000 token，不是 16,000；Voyage 其实有 TypeScript 库",
  "1 Oct 2026 — jina-reranker-v3.5, and Jina's licences spelled out":
    "2026 年 10 月 1 日 —— 收录 jina-reranker-v3.5，并写明 Jina 的许可证",
  "<strong>jina-reranker-v3.5 added</strong> — Jina's August 2026 flagship: 0.6B, listwise, a drop-in replacement for v3 and 1.22–1.56× faster. 63.20 BEIR nDCG@10 in Jina's own test. It's in the models table, and the Jina page is rewritten around it":
    "<strong>收录 jina-reranker-v3.5</strong> —— Jina 2026 年 8 月的旗舰：0.6B、listwise，可直接替换 v3，速度快 1.22–1.56 倍；在 Jina 自己的测试里 BEIR nDCG@10 为 63.20。已加入模型对比表，Jina 专页也围绕它重写",
  "<strong>Licences stated</strong> — the v2, v3, v3.5 and m0 weights are CC BY-NC 4.0, non-commercial. This site called them \"open weights\" without saying so. The Jina page now has a licence section, and the self-hosting guide's model table a licence column":
    "<strong>写明许可证</strong> —— v2、v3、v3.5 和 m0 的权重采用 CC BY-NC 4.0，仅限非商用。本站此前只写「开源权重」，没有提这一点。现在 Jina 专页加了许可证一节，自建部署指南的模型表也加了许可证一列",
  "<strong>\"Jina v3 beats Qwen3-Reranker-4B\" withdrawn</strong> — true in the v3 paper's 2025 run (61.94 vs 61.16), but in Jina's own 2026 re-run v3 scores 62.10 and the 4B 62.28. The Jina rows in the models table now use that 2026 run, the same one as v3.5":
    "<strong>撤回「Jina v3 超过 Qwen3-Reranker-4B」</strong> —— 在 v3 论文 2025 年的评测里成立（61.94 对 61.16），但在 Jina 自己 2026 年重测时，v3 是 62.10，4B 是 62.28。模型对比表里的 Jina 各行现在都用这次 2026 年的评测，与 v3.5 相同",
  "<strong>Unsourced Jina prices removed</strong> — \"1M tokens/month free\" and \"~$0.018 / 1M tokens\" had no source we could find. Jina's own page says new keys get free trial tokens and then token packages; we now list their published rate limits instead of a price":
    "<strong>删掉没有出处的 Jina 价格</strong> —— 「每月 100 万免费 token」和「约 $0.018 / 百万 token」都找不到出处。Jina 自己的页面只说新 key 附带免费试用 token，之后购买 token 包；现在改为列出他们公布的速率限制，不再写价格",
  "<strong>Smaller fixes</strong> — parameter counts written as MB on the Jina and mxbai pages (mxbai-rerank-large-v1 is 435M, not the 1.5B its own README states); jina-reranker-v1-base-en, no longer on Hugging Face, removed":
    "<strong>其他小修正</strong> —— Jina 和 mxbai 专页把参数量写成了 MB（mxbai-rerank-large-v1 实际是 4.35 亿参数，而不是它自己 README 里写的 1.5B）；已不在 Hugging Face 上的 jina-reranker-v1-base-en 已移除",
  "1 Oct 2026 — bge-reranker's BEIR figure, and a daily check on every source":
    "2026 年 10 月 1 日 —— 修正 bge-reranker 的 BEIR 分数，并每天核对所有来源",
  "<strong>bge-reranker-v2-m3 now reads 55.36</strong> — BAAI's own BEIR figure. The ~60.1 the models table carried could not be traced to anything BAAI or anyone else published":
    "<strong>bge-reranker-v2-m3 改为 55.36</strong> —— 这是 BAAI 自己公布的 BEIR 分数。模型对比表此前写的 ~60.1，在 BAAI 和其他任何地方都找不到出处",
  "<strong>The bge-reranker page's benchmark table, rebuilt</strong> — all four rows' BEIR and MS MARCO figures were untraceable. It now shows what BAAI did publish: BEIR for the v2 models, C-MTEB reranking for v1. The size column was also showing parameter counts as megabytes":
    "<strong>bge-reranker 专页的基准表重做了</strong> —— 原来四行的 BEIR 和 MS MARCO 分数都查不到出处。现在只列 BAAI 真正公布过的：v2 的 BEIR 分数，v1 的 C-MTEB 重排序分数。「体积」一列原先把参数量写成了 MB，也一并改正",
  "<strong>Jina v1 tiny and ms-marco MiniLM-L6 get real BEIR figures</strong> — 48.54 and 48.64, both from Jina's v1 model card (17 BEIR datasets). The ms-marco figure is Jina's measurement, not its authors', and says so on hover":
    "<strong>Jina v1 tiny 与 ms-marco MiniLM-L6 有了真实的 BEIR 分数</strong> —— 分别是 48.54 和 48.64，都来自 Jina 的 v1 模型卡（17 个 BEIR 数据集）。ms-marco 这个分数是 Jina 测的，不是模型作者测的，鼠标悬停时会注明",
  "<strong>The footnote stops claiming a common protocol</strong> — it said the bge and Jina rows used \"the classic BEIR 18-dataset average\". Neither does: BAAI average 15 datasets, Jina 13, over different first-stage retrievers. The same model lands over a point apart between them (bge-reranker-v2-m3: 55.36 by BAAI, 56.51 by Jina), so every BEIR figure now carries a * and its protocol":
    "<strong>脚注不再声称有统一的评测方法</strong> —— 原先写 bge 和 Jina 两行用的是「经典 BEIR 18 数据集均值」，其实两家都不是：BAAI 用 15 个数据集，Jina 用 13 个，第一阶段召回模型也不同。同一个模型在两家的测法下能差出一分多（bge-reranker-v2-m3：BAAI 测 55.36，Jina 测 56.51），所以现在每个 BEIR 数字都带 *，并注明评测方法",
  "<strong>A daily check that sources still say what we say</strong> — every figure in the table that is published as text is re-fetched from its source each day and the run fails if the number has gone. Jina's v3 paper has already been revised once (61.85 in the arXiv full text, 61.94 on the model card) — the kind of drift this exists to catch":
    "<strong>每天核对一次：来源上的数字是否还和我们一致</strong> —— 表里每个以文字形式公布的数字，每天都会回到来源页面重新抓取，数字不在了就报错。Jina v3 的论文已经改过一版（arXiv 全文写 61.85，模型卡写 61.94）—— 这道检查要抓的就是这种变动",
  "1 Oct 2026 — An accessibility pass, and a check to keep it":
    "2026 年 10 月 1 日 —— 一轮无障碍修复，外加一道防回退的检查",
  "<strong>Links in text are underlined</strong> — they were told apart from surrounding text by colour alone; in the dark theme that was a 1.47:1 difference, well under the 3:1 a reader without full colour vision needs. Buttons, cards and navigation are unchanged":
    "<strong>正文里的链接加了下划线</strong> —— 以前只靠颜色和周围文字区分；深色主题下两者的对比度只有 1.47:1，远低于色觉不完全的读者需要的 3:1。按钮、卡片和导航保持不变",
  "<strong>Five text colours fixed</strong> — the light theme's teal and amber labels and the Chinese dark-theme page labels were 3.1–4.2:1, under the 4.5:1 minimum for body-size text":
    "<strong>修正了五处文字颜色</strong> —— 浅色主题里的青色、琥珀色标签，以及中文页面深色主题下的标签，对比度在 3.1–4.2:1 之间，低于正文字号要求的 4.5:1",
  "<strong>Code blocks reachable by keyboard</strong> — a code sample wider than the screen scrolls sideways, and could only be scrolled with a mouse":
    "<strong>代码块可以用键盘操作了</strong> —— 比屏幕宽的代码示例需要横向滚动，以前只能用鼠标滚",
  "<strong>A check on every page, both themes</strong> — every build now runs axe-core's WCAG 2.1 AA rules across all 48 pages in light and dark; it found over 400 issues the first time and finds none now":
    "<strong>每个页面、两种主题都检查</strong> —— 现在每次构建都会用 axe-core 的 WCAG 2.1 AA 规则把全部 48 个页面在浅色、深色主题下各查一遍；第一次跑查出 400 多处问题，现在为零",
  "28 Sep 2026 — transformers.js 4.3.0, and what report-only caught":
    "2026 年 9 月 28 日 —— transformers.js 4.3.0，以及「只报告」模式抓到了什么",
  "<strong>The demo runs on transformers.js 4.3.0</strong> — up from 3.5.1, with ONNX Runtime Web 1.22 → 1.31. Verified against live jsDelivr and HuggingFace on all three demo models before merging, not just checked against the source":
    "<strong>Demo 升级到 transformers.js 4.3.0</strong> —— 从 3.5.1 升上来，ONNX Runtime Web 也从 1.22 升到 1.31。合并前在真实的 jsDelivr 和 HuggingFace 上把三个 Demo 模型都跑过一遍，不只是对着源码看了看",
  "<strong>The report-only CSP earned its keep</strong> — its first run against real traffic flagged that HuggingFace redirects model weights to separate CDN hosts the policy didn't list. Enforcing, that would have blocked every model download in the demo. Fixed before it was ever enforced":
    "<strong>「只报告」模式的 CSP 立了功</strong> —— 第一次对着真实流量跑，就发现 HuggingFace 会把模型权重重定向到策略里没列出的 CDN 域名。如果当时是强制模式，Demo 里的每一次模型下载都会被拦掉。在真正强制之前就已经修好了",
  "<strong>…and caught the upgrade too</strong> — transformers.js 4 loads part of ONNX Runtime from a <code>blob:</code> URL by default. The demo now switches that cache off instead of loosening the policy for every page":
    "<strong>……升级时也抓到了问题</strong> —— transformers.js 4 默认会从 <code>blob:</code> URL 加载 ONNX Runtime 的一部分代码。现在 Demo 直接关掉了这个缓存，而不是为此放宽全站每一页的策略",
  "<strong>A stricter real-network test</strong> — the daily check now runs every model in the demo's picker, not just the default, and fails if an obviously relevant passage doesn't outrank an unrelated one, so a model that loads but ranks wrong no longer passes":
    "<strong>更严格的真实网络测试</strong> —— 每日检查现在会跑 Demo 里可选的每一个模型，而不只是默认那个；如果一段明显相关的文本没能排在无关文本前面，测试就会失败，所以「能加载但排错了」的模型不会再蒙混过关",
  "27 Sep 2026 — Security headers, report-only for now":
    "2026 年 9 月 27 日 —— 加了安全响应头，先以只报告模式跑",
  "<strong><code>public/_headers</code> added</strong> — <code>X-Content-Type-Options</code>, <code>X-Frame-Options</code>, <code>Referrer-Policy</code>, <code>Permissions-Policy</code>, and a Content-Security-Policy, generated at build time rather than hand-maintained":
    "<strong>新增 <code>public/_headers</code></strong> —— <code>X-Content-Type-Options</code>、<code>X-Frame-Options</code>、<code>Referrer-Policy</code>、<code>Permissions-Policy</code>，外加一条 Content-Security-Policy，在构建期生成，而不是手工维护",
  "<strong>CSP ships report-only</strong> — this repo's sandboxed dev environment can't reach real jsDelivr/HuggingFace/hf-mirror.com traffic or real WASM instantiation to confirm a stricter policy wouldn't break the demo in practice, so it logs violations instead of blocking anything until that's been checked against the real thing":
    "<strong>CSP 目前是「只报告」模式</strong> —— 这个仓库的沙盒开发环境连不上真实的 jsDelivr / HuggingFace / hf-mirror.com 流量，也跑不了真实的 WASM 实例化，没法确认更严格的策略实际会不会弄坏 Demo，所以现在只记录违规，等对着真实环境验证过之后再改成强制拦截",
  "<strong>No hand-copied hash</strong> — the CSP's <code>script-src</code> allows the site's one inline script (early theme detection) via a <code>sha256-</code> hash computed from its actual content at build time, not typed in by hand where it could drift":
    "<strong>没有手抄的哈希值</strong> —— CSP 的 <code>script-src</code> 通过一个在构建期从脚本实际内容算出的 <code>sha256-</code> 哈希，放行站内唯一的内联脚本（早期主题检测），而不是手工填一个可能跑偏的值",
  "<strong>Both smoke tests now watch for CSP violations</strong> — <code>tests/helpers/csp.mjs</code>, asserted in both the mocked and real-network demo tests; verified the mechanism actually catches something by deliberately breaking <code>style-src</code> locally and watching the test fail":
    "<strong>两个冒烟测试现在都会盯着 CSP 违规</strong> —— <code>tests/helpers/csp.mjs</code>，在 mock 版和真实网络版的 Demo 测试里都有断言；特意在本地弄坏了一次 <code>style-src</code> 看着测试真的红了，确认这套机制真能抓到问题",
  "26 Sep 2026 — ms-marco MiniLM's BEIR figure was never published":
    "2026 年 9 月 26 日 —— ms-marco MiniLM 的 BEIR 数字其实从没被公布过",
  "<strong>ms-marco MiniLM-L6 now reads \"not published\"</strong> — this table carried it at an unsourced ~55.0; sentence-transformers' own docs report NDCG@10 on TREC DL 19 (74.30) and MRR@10 on MS MARCO Dev (39.01) for this model, not a BEIR average. Found while checking the rest of the table after the mxbai correction below — same failure shape, different model":
    "<strong>ms-marco MiniLM-L6 现在写「未公布」</strong> —— 本表此前挂着一个没有来源的 ~55.0；sentence-transformers 自己的文档给这个模型报的是 TREC DL 19 上的 NDCG@10（74.30）和 MS MARCO Dev 上的 MRR@10（39.01），并不是 BEIR 均值。是在下面这条 mxbai 修正之后顺手检查表里其他数字时发现的 —— 同样的问题，换了个模型",
  "26 Sep 2026 — mxbai-rerank-v2, a corrected BEIR figure, and a demo smoke test":
    "2026 年 9 月 26 日 —— mxbai-rerank-v2、一处 BEIR 数字修正，以及一个 Demo 冒烟测试",
  "<strong>mxbai-rerank-large-v1's BEIR score corrected</strong> — this table carried an unsourced ~62.1 for months; mixedbread's own comparison table puts it at 49.32*. A reader flagged the gap between that number and mixedbread's own figures for their newer models, which is what surfaced it":
    "<strong>mxbai-rerank-large-v1 的 BEIR 分数已修正</strong> —— 本表此前挂着一个没有来源的 ~62.1，挂了好几个月；mixedbread 自己的对比表给出的是 49.32*。是一位读者发现这个数字跟 mixedbread 自己给新模型报的分数对不上，才让这个问题浮出水面",
  "<strong><code>mxbai-rerank-v2</code> added</strong> — a newer, Qwen2.5-based, RL-trained generation (<code>base-v2</code> 0.5B, <code>large-v2</code> 1.5B) that adds 100+ languages including Chinese; v1 was English-only, which the table didn't make clear":
    "<strong>新增 <code>mxbai-rerank-v2</code></strong> —— 基于 Qwen2.5、经强化学习训练的新一代（<code>base-v2</code> 0.5B、<code>large-v2</code> 1.5B），新增 100+ 种语言支持，包括中文；v1 其实只支持英文，之前的表没把这点说清楚",
  "<strong><code>data/models.json</code></strong> — benchmark numbers that have been through a correction like the one above now live in one sourced file instead of a hand-typed literal in every page that mentions them; the build refuses to render one with no source and warns when one hasn't been re-checked in 6 months":
    "<strong><code>data/models.json</code></strong> —— 经历过上面这种修正的基准数字，现在统一放进一个带来源的文件，而不是散落在每个提到它的页面里手写一遍；没有来源的数字构建会直接拒绝渲染，超过 6 个月没复核过也会有构建期提醒",
  "<strong>A smoke test for the live demo</strong> — <code>npm test</code> runs the demo's load → score → render pipeline against a fake model on every PR; a separate daily job runs it against the real jsDelivr / HuggingFace chain, which is what would actually catch one of those going dark":
    "<strong>为在线 Demo 加了冒烟测试</strong> —— 每个 PR 都会用 <code>npm test</code> 对着一个假模型跑一遍「加载 → 打分 → 渲染」流程；另有一个每日任务对着真实的 jsDelivr / HuggingFace 链路跑，真出问题时才靠这个发现",
  "18 Sep 2026 — URLs without the .html, and two pricing corrections":
    "2026 年 9 月 18 日 —— URL 去掉了 .html，外加两处计价修正",
  "<strong>URLs dropped their <code>.html</code></strong> — every internal link, the sitemap, hreflang tags and JSON-LD now point straight at the extensionless URL Cloudflare was already redirecting to, cutting a 307 round-trip off every internal navigation":
    "<strong>URL 去掉了 <code>.html</code></strong> —— 站内所有链接、sitemap、hreflang 标签与 JSON-LD 现在都直接指向 Cloudflare 本就会跳转到的无扩展名 URL，省掉了每次站内跳转多余的一次 307",
  "<strong>Voyage's free-tier grant moved on</strong> — the 200M free-token allowance is no longer on <code>rerank-2.5</code>; it now ships with the <code>rerank-3</code> preview, added to the model table and cost calculator alongside <code>rerank-3-lite</code>":
    "<strong>Voyage 的免费额度换代了</strong> —— 2 亿免费 token 的额度已不在 <code>rerank-2.5</code> 上；现在随 <code>rerank-3</code> 预览版发放，已连同 <code>rerank-3-lite</code> 一并加入模型表与成本计算器",
  "<strong>Cost calculator token formula fixed</strong> — Voyage bills the query once per document reranked, not once per query; the calculator undercounted tokens (and cost) on any workload with more than one candidate per query":
    "<strong>成本计算器的 token 公式修正了</strong> —— Voyage 是按「每个被重排的文档都计一次 query」计费，而不是每次查询只计一次；只要每次查询的候选数大于一，计算器此前都会低估 token 数（和成本）",
  "<strong>Cohere chunking, clarified</strong> — an outside audit suggested Cohere silently splits passages over 500 tokens into extra billable chunks; that isn't how it works (context is 32,768 tokens and chunking is opt-in), so the calculator page now says so directly instead of adopting the wrong model":
    "<strong>Cohere 分块问题说清楚</strong> —— 一份外部审计认为 Cohere 会把超过 500 token 的段落静默拆分成额外的计费分块；实际并非如此（上下文长度是 32,768 token，分块是可选项），因此计算器页面直接说明了这一点，而不是照搬这个错误的计费模型",
  "<strong>Homepage diagram, now bilingual</strong> — the \"Reranking in one diagram\" figure was inline SVG the translation pass couldn't see; its labels and caption now render in Chinese on <a href=\"/zh/\">/zh/</a>":
    "<strong>首页示意图现在也有中文</strong> —— 「一张图看懂重排序」是一段翻译流程看不到的内联 SVG；现在它的标签与图注在 <a href=\"/zh/\">/zh/</a> 上会显示为中文",
  "<strong>Model table accessibility</strong> — the comparison table gets a caption, column/row headers, and a scrollable, keyboard-focusable region for screen readers and narrow viewports":
    "<strong>模型对比表的可访问性</strong> —— 对比表新增了标题说明、列/行表头，并做成了可滚动、可用键盘聚焦的区域，方便屏幕阅读器与窄屏使用",
  "25 Aug 2026 — Two guides for the questions people actually ask":
    "2026 年 8 月 25 日 —— 两篇针对真实提问的指南",
  "<strong><a href=\"/guides/reranking-not-working.html\">Reranking didn't help</a></strong> — a diagnostic walkthrough of the seven reasons a rerank stage shows no lift, starting with the one that explains most of them: retrieval never returned the right document":
    "<strong><a href=\"/guides/reranking-not-working.html\">重排序没起作用</a></strong> —— 逐条排查重排序看不到提升的七个原因，从最能解释问题的那条开始：检索压根没返回正确的文档",
  "<strong><a href=\"/guides/rerank-vector-database.html\">Rerank on a vector database</a></strong> — the retrieve-wide-then-rerank pattern with code for pgvector, Qdrant and Elasticsearch, including the HNSW <code>ef_search</code> trap that makes a wider limit return padding instead of candidates":
    "<strong><a href=\"/guides/rerank-vector-database.html\">在向量数据库上做重排序</a></strong> —— 「宽召回后重排」模式，含 pgvector、Qdrant 与 Elasticsearch 的代码，也包括 HNSW 的 <code>ef_search</code> 陷阱：limit 放大了，返回的却是凑数而非候选",
  "<strong><a href=\"/llms.txt\">/llms.txt</a></strong> — a generated map of the site for assistants that read one before citing a source, including how to read our benchmark footnotes":
    "<strong><a href=\"/llms.txt\">/llms.txt</a></strong> —— 自动生成的站点地图，供引用前会读它的 AI 助手使用，其中也说明了我们的基准脚注该怎么读",
  "<strong>Feed autodiscovery</strong> — the changelog RSS is now advertised from every page, not just the changelog":
    "<strong>订阅源自动发现</strong> —— 更新日志 RSS 现在在每一页都会声明，而不只是更新日志页",
  "14 Aug 2026 — Cost calculator, and demo links that land somewhere":
    "2026 年 8 月 14 日 —— 成本计算器，以及不再落空的 Demo 链接",
  "<strong><a href=\"/rerank-cost-calculator.html\">Rerank cost calculator</a></strong> — Cohere bills per search, Voyage per token, so the cheaper vendor flips with passage length and top-k. Put your own volume in and see where the line sits":
    "<strong><a href=\"/rerank-cost-calculator.html\">重排序成本计算器</a></strong> —— Cohere 按次检索计费、Voyage 按 token 计费，因此哪家更便宜会随段落长度和 top-k 翻转。填入你自己的量级，看看分界线在哪",
  "<strong>Scenario deep links</strong> — all 25 demo links across the guides and model pages now open the scenario the page is actually about, via a new <code>?s=</code> parameter":
    "<strong>场景深度链接</strong> —— 指南与模型页上全部 25 个 Demo 链接，现在都会通过新的 <code>?s=</code> 参数打开该页真正讲的那个场景",
  "<strong>Shorter share links</strong> — an untouched built-in scenario shares as <code>?s=rag</code> instead of a 900-character URL":
    "<strong>分享链接变短</strong> —— 未经修改的内置场景现在分享为 <code>?s=rag</code>，而不是 900 字符的长链接",
  "<strong>Translations survive link edits</strong> — the build now retargets links inside a translation instead of dropping it back to English":
    "<strong>改链接不再丢翻译</strong> —— 构建会把译文里的链接指向新目标，而不是让整段退回英文",
  "11 Aug 2026 — Real Chinese URLs, and a 2026 model refresh":
    "2026 年 8 月 11 日 —— 中文有了独立 URL，模型数据刷新到 2026",
  "<strong>Chinese lives at <a href=\"/zh/\">/zh/</a></strong> — every page is now pre-rendered in Chinese at its own URL with a self-referencing canonical, instead of a client-side toggle that left all three hreflang tags pointing at one page":
    "<strong>中文页面迁到 <a href=\"/zh/\">/zh/</a></strong> —— 每个页面都在构建期预渲染成中文并拥有自己的 URL 与自指 canonical，不再是三个 hreflang 全指向同一页的前端切换",
  "<strong>Lighter pages</strong> — translation moved to build time, so ~200 KB of dictionaries no longer ship to the browser":
    "<strong>页面更轻</strong> —— 翻译改在构建期完成，约 200 KB 的词典不再下发到浏览器",
  "<strong>Sitemap is generated</strong> — built from the page tree with hreflang alternates and <code>lastmod</code> from git, replacing a hand-maintained file that had drifted":
    "<strong>Sitemap 改为自动生成</strong> —— 从页面树生成，带 hreflang 备选链接，<code>lastmod</code> 取自 git，替代此前已经失准的手工维护文件",
  "<strong>Cohere Rerank 4</strong> — <code>rerank-v4.0-pro</code> and <code>rerank-v4.0-fast</code> replace v3.5; 32k context, billed per search":
    "<strong>Cohere Rerank 4</strong> —— <code>rerank-v4.0-pro</code> 与 <code>rerank-v4.0-fast</code> 取代 v3.5；32k 上下文，按次检索计费",
  "<strong>Voyage rerank-2.5</strong> — 32k context and instruction following; the index table's per-doc pricing was wrong and is now per token":
    "<strong>Voyage rerank-2.5</strong> —— 32k 上下文并支持指令跟随；对比表此前按文档计价有误，现已改为按 token",
  "<strong>Jina v3 numbers firmed up</strong> — 0.6B, 61.94 BEIR nDCG@10, 64 docs in a 131K context":
    "<strong>Jina v3 数据落实</strong> —— 0.6B，BEIR nDCG@10 61.94，131K 上下文内 64 篇文档",
  "<strong>Honest Qwen3 rows</strong> — dropped an unverifiable \"~75+\" figure for the 8B; reports put the 4B slightly ahead of it":
    "<strong>Qwen3 行如实修正</strong> —— 移除 8B 无法核实的「~75+」数字；有报告显示 4B 反而略优于它",
  "<strong>Design refresh</strong> — fluid type scale, a real elevation ramp, and one focus-visible treatment site-wide":
    "<strong>视觉改版</strong> —— 流体字号阶梯、成体系的层次阴影，以及全站统一的键盘聚焦样式",
  "_title": "更新日志与版本记录 | reranker.uk",
  "_desc": "reranker.uk 发布说明：Demo 功能、新指南、模型对比更新与站点改进。",

  "Changelog": "更新日志",
  "What shipped on reranker.uk — demo improvements, new guides, and site infrastructure.": "reranker.uk 已上线内容 —— Demo 改进、新指南与站点基础设施。",

  "25 Jun 2026 — Low-priority polish": "2026 年 6 月 25 日 — 低优先级打磨",
  "<strong>Guide i18n</strong> — full Chinese body for self-host, scenario, hybrid retrieval, and evaluate guides": "<strong>指南 i18n</strong> —— 自托管、场景选型、混合检索、评测指南全文中文",
  "<strong>Compressed share links</strong> — demo <code>?z=</code> gzip when URLs exceed ~1600 chars": "<strong>压缩分享链接</strong> —— Demo URL 超约 1600 字符时用 <code>?z=</code> gzip",
  "<strong>Preset mobile layout</strong> — 2-column grid on narrow screens": "<strong>预设移动端布局</strong> —— 窄屏 2 列网格",
  "<strong>og:locale</strong> — switches to <code>zh_CN</code> when language toggle is 中文": "<strong>og:locale</strong> —— 语言切换为中文时设为 <code>zh_CN</code>",
  "<strong>Dual-diff a11y</strong> — table caption, row headers, empty state, <code>aria-labelledby</code>": "<strong>双模型差异 a11y</strong> —— 表格 caption、行表头、空状态、<code>aria-labelledby</code>",

  "25 Jun 2026 — Model landscape refresh": "2026 年 6 月 25 日 — 模型版图刷新",
  "<strong>Qwen3-Reranker</strong> — 0.6B / 4B / 8B rows + <a href=\"/models/qwen-reranker.html\">deep review page</a>": "<strong>Qwen3-Reranker</strong> —— 0.6B / 4B / 8B 行 + <a href=\"/models/qwen-reranker.html\">深评页</a>",
  "<strong>Jina v3</strong> — listwise flagship; tiny kept for browser demo": "<strong>Jina v3</strong> —— listwise 旗舰；tiny 保留给浏览器 Demo",
  "<strong>Table adds</strong> — gte-reranker-modernbert-base, NVIDIA nv-rerankqa / Nemotron": "<strong>表新增</strong> —— gte-reranker-modernbert-base、NVIDIA nv-rerankqa / Nemotron",
  "<strong>Self-host / homepage / chooser</strong> — GPU default Qwen3-4B; bge remains CPU path": "<strong>自托管 / 首页 / 选型</strong> —— GPU 默认 Qwen3-4B；bge 仍为 CPU 路径",
  "<strong>Score footnotes</strong> — MTEB-R* vs classic BEIR; next review Oct 2026": "<strong>分数脚注</strong> —— MTEB-R* vs 经典 BEIR；下次复核 2026 年 10 月",

  "25 Jun 2026 — Minimal polish pack": "2026 年 6 月 25 日 — 最小打磨包",
  "<strong>Honest benchmarks</strong> — emerging rows use ≈ / n/a; next review Sep 2026; pricing lag disclaimer": "<strong>诚实基准</strong> —— 新兴行用 ≈ / n/a；下次复核 2026 年 9 月；价格滞后说明",
  "<strong>Demo max_length</strong> — 256 / 384 / 512 tokens; char warnings follow selection": "<strong>Demo max_length</strong> —— 256 / 384 / 512 token；字符警告随选择变化",
  "<strong>Lazy transformers.js</strong> — loaded on first Rerank only": "<strong>按需加载 transformers.js</strong> —— 首次点重排序才加载",
  "<strong>Instruction-rerank guide</strong> — <a href=\"/guides/instruction-reranker.html\">task-shaped ranking</a>": "<strong>指令 rerank 指南</strong> —— <a href=\"/guides/instruction-reranker.html\">任务导向排序</a>",
  "<strong>Homepage</strong> — beyond five families + links to ColBERT / instruction guides": "<strong>首页</strong> —— 不止五大家 + ColBERT / 指令指南链接",

  "25 Jun 2026 — Content expansion &amp; polish": "2026 年 6 月 25 日 — 内容扩展与打磨",
  "<strong>Models table</strong> — architecture column; Qwen3-Reranker, Contextual AI, ColBERTv2, ms-marco browser rows": "<strong>模型表</strong> —— 架构列；Qwen3-Reranker、Contextual AI、ColBERTv2、ms-marco 浏览器行",
  "<strong>Late-interaction guide</strong> — <a href=\"/guides/late-interaction-rerank.html\">ColBERT &amp; when to skip cross-encoder rerank</a>": "<strong>Late-interaction 指南</strong> —— <a href=\"/guides/late-interaction-rerank.html\">ColBERT 与何时跳过 cross-encoder rerank</a>",
  "<strong>Demo presets</strong> — E-commerce + Multilingual (7 scenarios); ms-marco <code>?m=</code> on models table": "<strong>Demo 预设</strong> —— 电商 + 多语言（7 个场景）；模型表 ms-marco <code>?m=</code>",
  "<strong>JSON-LD</strong> — <code>inLanguage</code> follows zh/en toggle": "<strong>JSON-LD</strong> —— <code>inLanguage</code> 随中/英切换",
  "<strong>Changelog RSS</strong> — <a href=\"/changelog.rss\">/changelog.rss</a> feed": "<strong>更新日志 RSS</strong> —— <a href=\"/changelog.rss\">/changelog.rss</a> 订阅",

  "25 Jun 2026 — i18n &amp; SEO completion": "2026 年 6 月 25 日 — i18n 与 SEO 补全",
  "<strong>Model page i18n</strong> — pills, TOC, meta dates, Pros/Cons, Other models for all five families": "<strong>模型页 i18n</strong> —— 五个模型家族的标签、目录、日期、优缺点、其他模型",
  "<strong>Changelog + Privacy i18n</strong> — full Chinese body on both pages": "<strong>更新日志 + 隐私 i18n</strong> —— 两页全文中文",
  "<strong>hreflang</strong> — <code>en</code>, <code>zh-Hans</code>, <code>x-default</code> on every page (same URL, client-side toggle)": "<strong>hreflang</strong> —— 全站 <code>en</code>、<code>zh-Hans</code>、<code>x-default</code>（同 URL，客户端切换）",
  "<strong>og:locale:alternate</strong> — swaps with primary locale on language toggle": "<strong>og:locale:alternate</strong> —— 随语言切换与主 locale 对调",

  "23 Jun 2026 — Medium-priority UX &amp; content": "2026 年 6 月 23 日 — 中优先级体验与内容",
  "<strong>Self-host guide</strong> — <a href=\"/guides/self-host-reranker.html\">sentence-transformers, serving, ops</a>": "<strong>自托管指南</strong> —— <a href=\"/guides/self-host-reranker.html\">sentence-transformers、服务化、运维</a>",
  "<strong>Scenario guide</strong> — <a href=\"/guides/choose-reranker-scenario.html\">RAG vs support vs legal vs code</a>": "<strong>场景指南</strong> —— <a href=\"/guides/choose-reranker-scenario.html\">RAG / 客服 / 法律 / 代码</a>",
  "<strong>Passage char counts</strong> — per-list stats + 512-char truncation warning": "<strong>段落字符统计</strong> —— 列表统计 + 超 512 字警告",
  "<strong>New presets</strong> — Technical docs, Code search": "<strong>新预设</strong> —— 技术文档、代码检索",
  "<strong>CSV export</strong> — Copy CSV alongside JSON and Markdown": "<strong>CSV 导出</strong> —— 与 JSON、Markdown 并列的复制 CSV",
  "<strong>Light theme</strong> — toggle in nav, persisted in <code>localStorage</code>": "<strong>浅色主题</strong> —— 导航栏切换，<code>localStorage</code> 持久化",

  "23 Jun 2026 — Demo UX round 2": "2026 年 6 月 23 日 — Demo 体验第二轮",
  "<strong>Model loading panel</strong> — progress %, ETA, file name, cache status": "<strong>模型加载面板</strong> —— 进度 %、ETA、文件名、缓存状态",
  "<strong>JSON passages</strong> — paste a JSON array or <code>{ \"passages\": [...] }</code> object": "<strong>JSON 段落</strong> —— 粘贴 JSON 数组或 <code>{ \"passages\": [...] }</code> 对象",
  "<strong>Dual-model diff view</strong> — aligned table with score and rank deltas": "<strong>双模型差异视图</strong> —— 对齐表格，含分数与名次差",
  "<strong>Models table</strong> — sort, filter, and jump to demo with <code>?m=</code>": "<strong>模型表</strong> —— 排序、筛选，<code>?m=</code> 跳转 Demo",
  "<strong>Mobile passage editor</strong> — add/remove list on small screens": "<strong>移动端段落编辑</strong> —— 小屏增删列表",
  "<strong>Error hints</strong> — classified messages for network, WebGPU, memory, and limits": "<strong>错误提示</strong> —— 网络、WebGPU、内存、限制等分类消息",
  "<strong>Changelog + Privacy</strong> — this page and a short privacy statement": "<strong>更新日志 + 隐私</strong> —— 本页与简短隐私说明",
  "<strong>Nav</strong> — Home and Guides links in the top bar": "<strong>导航</strong> —— 顶栏首页与指南链接",

  "23 Jun 2026 — Full release (plan items 1–5, 7–10)": "2026 年 6 月 23 日 — 完整发布（计划项 1–5、7–10）",
  "Build system: <code>src/partials</code> + <code>src/pages</code> → <code>scripts/build.mjs</code>": "构建系统：<code>src/partials</code> + <code>src/pages</code> → <code>scripts/build.mjs</code>",
  "Demo: three-column results, bi-encoder proxy, dual-model compare, WebGPU, URL sharing": "Demo：三列结果、bi-encoder 代理、双模型对比、WebGPU、URL 分享",
  "Guides index, hybrid retrieval, evaluate rerankers": "指南索引、混合检索、评测 reranker",
  "Models: Last verified June 2026, chooser cards, mxbai on homepage": "模型：2026 年 6 月核验、选型卡片、首页 mxbai",
  "i18n: <code>data-i18n</code> keys + shared dictionary; EN/中文 toggle": "i18n：<code>data-i18n</code> 键 + 共享词典；EN/中文 切换",
  "Footer GitHub link; sticky nav; aria-live status": "页脚 GitHub 链接；粘性导航；aria-live 状态",

  "21 Jun 2026 — Initial launch": "2026 年 6 月 21 日 — 首次上线",
  "Educational guides on rerankers, cross- vs bi-encoder, and RAG": "reranker、cross- vs bi-encoder、RAG 教育指南",
  "Model comparison pages for bge, Cohere, Jina, Voyage, mxbai": "bge、Cohere、Jina、Voyage、mxbai 模型对比页",
  "In-browser cross-encoder demo with transformers.js": "基于 transformers.js 的浏览器内 cross-encoder Demo",
  "Deployed on Cloudflare Workers (static assets)": "部署于 Cloudflare Workers（静态资源）",

  "Try the demo →": "试用 Demo →",
}};
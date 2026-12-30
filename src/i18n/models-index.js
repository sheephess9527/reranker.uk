window.I18N_PAGE = {
  keys: {
    "models.taskLabel": "基准任务",
    "models.languageLabel": "评测语言",
    "models.evidence": "评测证据",
    "models.filterHelp": "筛选依据为公开评测记录。仅在数据集、候选集、指标和统计口径一致时比较分数。",
    "models.bgeEvidence": "查看 BGE base/large 的 C-MTEB 中文、中→英和英→中分项",
    "models.clear": "清除筛选",
    "models.noMatches": "未找到符合条件的模型",
    "models.languageSupport": "模型支持语言",
    "models.task.all": "全部任务",
    "models.task.beir": "BEIR",
    "models.task.mteb-r": "MTEB-R",
    "models.task.cmteb-r": "CMTEB-R（检索）",
    "models.task.cmteb-rerank": "C-MTEB（重排）",
    "models.task.rerank-12": "Rerank-12",
    "models.task.mmteb-r": "MMTEB-R",
    "models.task.miracl": "MIRACL",
    "models.task.mr-tydi": "Mr.TyDi",
    "models.task.vendor-chinese": "Mixedbread 中文评测",
    "models.language.all": "全部语言",
    "models.language.en": "英文",
    "models.language.zh": "中文",
    "models.language.zh-en": "中→英",
    "models.language.en-zh": "英→中",
    "models.language.multi": "多语言平均",
    "models.tableAriaLabel": "重排序模型对比表",
    "models.tableCaption": "重排序模型对比：架构、类型、适用场景、支持语言、延迟、价格与评测证据",
  },
  zh: {
  "On 30 December 2026 the Contextual AI pricing and API documentation links redirected to its contact page. The quoted API rates and request limits are the last documented figures. Confirm current terms with the provider before budgeting.": "2026 年 12 月 30 日，Contextual AI 的定价与接口文档链接均跳转到联系页。这里引用的 API 价格和请求限制为此前公布的数值，做预算前请向厂商确认现行条款。",
  "Apache 2.0 with component terms": "Apache 2.0，第三方组件另有条款",
  "Instruction-aware Chinese and English text ranking; pruned dense Qwen3, {{fact:yuanbao-v15-2b.params}} parameters": "支持指令的中英文文本重排；稠密 Qwen3 剪枝模型，参数量 {{fact:yuanbao-v15-2b.params}}",
  "English, Chinese; multilingual tag": "英语、中文；标注为多语言",
  "BF16 Transformers; checkpoint latency unreported": "BF16 Transformers；未公布此权重的实测延迟",
  "Publisher evaluation (five panels)": "厂商评测（五组任务）",
  "<a href=\"https://huggingface.co/tencent/Tencent-Yuanbao-Reranker-v1.5-2B/blob/main/LICENSE\">Apache 2.0 with component terms</a>": "<a href=\"https://huggingface.co/tencent/Tencent-Yuanbao-Reranker-v1.5-2B/blob/main/LICENSE\">Apache 2.0，第三方组件另有条款</a>",
  "<a href=\"https://huggingface.co/tencent/Tencent-Yuanbao-Reranker-v1.5-2B#evaluation\">Publisher evaluation (five panels)</a>": "<a href=\"https://huggingface.co/tencent/Tencent-Yuanbao-Reranker-v1.5-2B#evaluation\">厂商评测（五组任务）</a>",

    "Released 30 Nov 2026: {{fact:nemotron-3.5-rerank-1b.params}}, text, page images or both; {{fact:nemotron-3.5-rerank-1b.context_tokens}} tokens, OpenMDW-1.1": "发布于 2026 年 11 月 30 日：{{fact:nemotron-3.5-rerank-1b.params}}，文本、页面图片或两者组合；{{fact:nemotron-3.5-rerank-1b.context_tokens}} token，OpenMDW-1.1",
    "{{fact:nemotron-3.5-rerank-1b.text_languages}} text / {{fact:nemotron-3.5-rerank-1b.image_languages}} image languages evaluated": "文本评测 {{fact:nemotron-3.5-rerank-1b.text_languages}} 种 / 图片评测 {{fact:nemotron-3.5-rerank-1b.image_languages}} 种语言",
    "NVIDIA report ViDoRe V3 and MIRACL-VISION, not BEIR. See the model page for input modes and the candidate protocol.": "NVIDIA 公布的是 ViDoRe V3 与 MIRACL-VISION，不是 BEIR。输入方式和候选协议见模型详情页。",

  "<a href=\"/guides/self-host-reranker.html#horizon-small\">Horizon-Labs small</a>":
    "<a href=\"/guides/self-host-reranker.html#horizon-small\">Horizon-Labs small</a>",
  "{{fact:horizon-multilingual-reranker-small.params}} mmBERT-small distilled from Qwen3-Reranker-4B; trained on {{fact:horizon-multilingual-reranker-small.trained_pair_tokens}}-token pairs, with CPU and ONNX options. Publisher MIRACL dev results are in-domain, not full BEIR.":
    "{{fact:horizon-multilingual-reranker-small.params}} 的 mmBERT-small，从 Qwen3-4B 蒸馏；以每对 {{fact:horizon-multilingual-reranker-small.trained_pair_tokens}} token 训练，支持 CPU 和 ONNX。发布方的 MIRACL dev 结果属于域内评测，不是完整 BEIR。",
  "Multilingual incl. Chinese":
    "多语言，含中文",

  "English-only CPU candidate ({{fact:ettin-reranker-17m-v1.params}}); {{fact:ettin-reranker-17m-v1.context_tokens}}-token pairs; benchmark on your own queries":
    "英文 CPU 候选（{{fact:ettin-reranker-17m-v1.params}}）；每对 {{fact:ettin-reranker-17m-v1.context_tokens}} token；请用自己的查询评测",
  "The publisher reports NanoBEIR and retrieval evaluations with different first-stage models; these are not a classic full BEIR average":
    "发布方提供 NanoBEIR 及搭配不同第一阶段模型的检索评测，不能当作传统完整 BEIR 均分",
  "not comparable*":
    "不可直接比较*",
  "<a href=\"/guides/self-host-reranker.html#ettin\">ettin-reranker-17m-v1</a>":
    "<a href=\"/guides/self-host-reranker.html#ettin\">ettin-reranker-17m-v1</a>",

  "<a href=\"https://huggingface.co/hindsight-ai/hs-rerank-1\" rel=\"noopener noreferrer\">hs-rerank-1</a>":
    "<a href=\"https://huggingface.co/hindsight-ai/hs-rerank-1\" rel=\"noopener noreferrer\">hs-rerank-1</a>",
  "MIT":
    "MIT",
  "{{fact:hs-rerank-1.params}}, {{fact:hs-rerank-1.context_tokens}} tokens; a {{fact:hs-rerank-1.transformer_params}}-parameter transformer plus a large embedding table; int8 ONNX for CPU; built for Hindsight, a vectorize-io project":
    "{{fact:hs-rerank-1.params}}，{{fact:hs-rerank-1.context_tokens}} token；{{fact:hs-rerank-1.transformer_params}} 参数的 transformer 加一张很大的词嵌入表；有 int8 ONNX 版可在 CPU 上跑；为 vectorize-io 的 Hindsight 项目而做",
  "8 langs incl. zh, ja, ko":
    "8 种语言，含中文、日语、韩语",
  "CPU-friendly (int8 ONNX)":
    "CPU 友好（int8 ONNX）",
  "Hindsight show hs-rerank-1’s results only as an image on the model card, so there is no number to quote":
    "Hindsight 只在模型卡上以图片形式展示 hs-rerank-1 的结果，没有可以引用的数字",
  "${{fact:voyage-rerank-2.5.price_per_m_tokens}}/M tokens†":
    "${{fact:voyage-rerank-2.5.price_per_m_tokens}}/M token†",
  "$0.02/M tokens†":
    "$0.02/M token†",
  "GPU required":
    "需要 GPU",
  "not published*":
    "未公布*",
  "ms-marco MiniLM-L6 <span class=\"muted\">(browser)</span>":
    "ms-marco MiniLM-L6 <span class=\"muted\">（浏览器）</span>",
  "<a href=\"/models/jina-reranker.html\">jina-reranker v1 tiny</a>":
    "<a href=\"/models/jina-reranker.html\">jina-reranker v1 tiny</a>",
  "New 20 Oct 2026: text, page images or both; {{fact:nemotron-3.5-rerank-8b.params}}, {{fact:nemotron-3.5-rerank-8b.context_tokens}} tokens, OpenMDW licence (commercial use)":
    "2026 年 10 月 20 日新发布：文本、页面图片或两者一起；{{fact:nemotron-3.5-rerank-8b.params}}，{{fact:nemotron-3.5-rerank-8b.context_tokens}} token，OpenMDW 许可证（可商用）",
  "34 langs evaluated (text)":
    "文本评测过 34 种语言",
  "Free (self-host) / hosted":
    "免费（自建）/ 托管",
  "NVIDIA publish no BEIR average for it. Their own run, from the model card: ViDoRe V3 {{fact:nemotron-3.5-rerank-8b.vidore_v3_image_text}} (image + text) and MIRACL-VISION {{fact:nemotron-3.5-rerank-8b.miracl_vision}}, NDCG@10 over Nemotron-3.5-Embed-1B's top 50":
    "NVIDIA 没有公布它的 BEIR 平均分。NVIDIA 自己的测试（取自模型卡）：ViDoRe V3 {{fact:nemotron-3.5-rerank-8b.vidore_v3_image_text}}（图片 + 文本）、MIRACL-VISION {{fact:nemotron-3.5-rerank-8b.miracl_vision}}，NDCG@10，对 Nemotron-3.5-Embed-1B 的前 50 条重排",
  "About {{fact:llama-nemotron-rerank-vl-1b-v2.params}}: text, page images or both; NVIDIA Open Model License (commercial use)":
    "约 {{fact:llama-nemotron-rerank-vl-1b-v2.params}}：文本、页面图片或两者一起；NVIDIA Open Model License（可商用）",
  "Not stated":
    "未说明",
  "NVIDIA report average Recall@5 over ViDoRe V1–V3 and two internal sets ({{fact:llama-nemotron-rerank-vl-1b-v2.recall5_image_text}}% with image + text), not a BEIR NDCG":
    "NVIDIA 报告的是 ViDoRe V1–V3 和两个内部数据集上的平均 Recall@5（图片 + 文本时为 {{fact:llama-nemotron-rerank-vl-1b-v2.recall5_image_text}}%），不是 BEIR NDCG",
  "Images":
    "图片",
  "${{fact:cohere-rerank-5.fast_usd_per_m}}/M tokens†":
    "${{fact:cohere-rerank-5.fast_usd_per_m}}/M token†",
  "${{fact:cohere-rerank-4-pro.price_per_search}}/search† (last listed)":
    "每次检索 ${{fact:cohere-rerank-4-pro.price_per_search}}†（最后公布价）",
  "${{fact:cohere-rerank-4-fast.price_per_search}}/search† (last listed)":
    "每次检索 ${{fact:cohere-rerank-4-fast.price_per_search}}†（最后公布价）",
  "<a href=\"/models/cohere-rerank.html\">Cohere Rerank 5 Pro</a>":
    "<a href=\"/models/cohere-rerank.html\">Cohere Rerank 5 Pro</a>",
  "New 21 Oct 2026; about {{fact:cohere-rerank-5.pro_params}} parameters, {{fact:cohere-rerank-5.context_tokens}} tokens, calibrated scores, Context Focus":
    "2026 年 10 月 21 日新发布；约 {{fact:cohere-rerank-5.pro_params}} 参数，{{fact:cohere-rerank-5.context_tokens}} token，校准过的分数，Context Focus",
  "${{fact:cohere-rerank-5.pro_usd_per_m}}/M tokens†":
    "${{fact:cohere-rerank-5.pro_usd_per_m}}/M token†",
  "<a href=\"/models/cohere-rerank.html\">Cohere Rerank 5 Fast</a>":
    "<a href=\"/models/cohere-rerank.html\">Cohere Rerank 5 Fast</a>",
  "About {{fact:cohere-rerank-5.fast_params}} parameters; Cohere say it beats Rerank 4 Pro":
    "约 {{fact:cohere-rerank-5.fast_params}} 参数；Cohere 称它胜过 Rerank 4 Pro",
  "Cohere Rerank 5":
    "Cohere Rerank 5",
  "New on 21 October 2026, in Pro and Fast variants: 32k context, 100+ languages, calibrated scores, and Context Focus to return only the passages that answer the query. Rerank 5 is priced per token, where Rerank 4 was priced per search.":
    "2026 年 10 月 21 日新发布，分 Pro 和 Fast 两档：32k 上下文、100 多种语言、校准过的分数，以及只返回回答了查询的段落的 Context Focus。Rerank 5 按 token 计价，Rerank 4 则是按次检索计价。",
  "Pro for precision, Fast for throughput; ${{fact:cohere-rerank-5.pro_usd_per_m}} vs ${{fact:cohere-rerank-5.fast_usd_per_m}} per 1M tokens":
    "Pro 重精度，Fast 重吞吐；每 100 万 token ${{fact:cohere-rerank-5.pro_usd_per_m}} 对 ${{fact:cohere-rerank-5.fast_usd_per_m}}",
  "Cohere publish no benchmark table for Rerank 5":
    "Cohere 没有公布 Rerank 5 的评测表",
  "<a href=\"https://docs.contextual.ai/api-reference/rerank/rerank\" rel=\"noopener noreferrer\">Contextual AI Rerank API</a>":
    "<a href=\"https://docs.contextual.ai/api-reference/rerank/rerank\" rel=\"noopener noreferrer\">Contextual AI Rerank API</a>",
  "The commercial route to the v2 family: ctxl-rerank-v2-instruct-multilingual and its -mini, plus the older ctxl-rerank-v1-instruct; up to {{fact:contextual-rerank-api.max_tokens_per_doc}} tokens per query, instruction and document":
    "v2 系列的商用渠道：ctxl-rerank-v2-instruct-multilingual 及其 -mini，另有较早的 ctxl-rerank-v1-instruct；查询、指令和文档合计最多 {{fact:contextual-rerank-api.max_tokens_per_doc}} token",
  "${{fact:contextual-rerank-api.v2_usd_per_m}}/M tokens (v2), ${{fact:contextual-rerank-api.v2_mini_usd_per_m}}/M (mini)†":
    "${{fact:contextual-rerank-api.v2_usd_per_m}}/百万 token（v2），${{fact:contextual-rerank-api.v2_mini_usd_per_m}}/百万 token（mini）†",
  "Contextual AI publish BEIR results only as a chart in their blog post":
    "Contextual AI 只在博客里用图表给出 BEIR 结果",
  "<a href=\"https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html\" rel=\"noopener noreferrer\">Amazon Bedrock rerank</a> <span class=\"muted\">(AWS)</span>":
    "<a href=\"https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html\" rel=\"noopener noreferrer\">Amazon Bedrock 重排序</a> <span class=\"muted\">（AWS）</span>",
  "Amazon Rerank 1.0 and Cohere Rerank 3.5 through the Bedrock Rerank API, or as the reranker of a Bedrock Knowledge Base; text only. Amazon Rerank 1.0 isn’t offered in US East (N. Virginia)":
    "通过 Bedrock Rerank API 调用 Amazon Rerank 1.0 和 Cohere Rerank 3.5，也可以作为 Bedrock 知识库的重排序模型；只支持文本。Amazon Rerank 1.0 在美国东部（弗吉尼亚北部）区域不提供",
  "${{fact:amazon-bedrock-rerank.amazon_rerank_usd_per_1000_queries}} (Amazon) or ${{fact:amazon-bedrock-rerank.cohere_3_5_usd_per_1000_queries}} (Cohere) per 1,000 queries†":
    "每 1,000 次查询 ${{fact:amazon-bedrock-rerank.amazon_rerank_usd_per_1000_queries}}（Amazon）或 ${{fact:amazon-bedrock-rerank.cohere_3_5_usd_per_1000_queries}}（Cohere）†",
  "Amazon publish no benchmark for Rerank 1.0; Cohere Rerank 3.5 is Cohere’s model. A query counts up to {{fact:amazon-bedrock-rerank.docs_per_query}} documents; each further {{fact:amazon-bedrock-rerank.docs_per_query}} counts as another query":
    "Amazon 没有公布 Rerank 1.0 的评测分数；Cohere Rerank 3.5 是 Cohere 的模型。一次查询最多算 {{fact:amazon-bedrock-rerank.docs_per_query}} 个文档，每多 {{fact:amazon-bedrock-rerank.docs_per_query}} 个算一次新查询",
  "<a href=\"https://docs.pinecone.io/guides/search/rerank-results\" rel=\"noopener noreferrer\">Pinecone rerank</a> <span class=\"muted\">(hosted, in the vector DB)</span>":
    "<a href=\"https://docs.pinecone.io/guides/search/rerank-results\" rel=\"noopener noreferrer\">Pinecone 重排序</a> <span class=\"muted\">（托管，内置于向量数据库）</span>",
  "Rerank inside a Pinecone query, or as a separate call: Pinecone’s own pinecone-rerank-v0 ({{fact:pinecone-rerank.v0_max_tokens}} tokens per pair; {{fact:pinecone-rerank.v0_status}} since November 2026, so not for new projects), bge-reranker-v2-m3 and cohere-rerank-4-fast. See the <a href=\"/guides/rerank-vector-database.html#pinecone\">vector database guide</a>":
    "在 Pinecone 查询里直接重排，或单独调用：Pinecone 自家的 pinecone-rerank-v0（每对 {{fact:pinecone-rerank.v0_max_tokens}} token；2026 年 11 月起已弃用，新项目不要再用）、bge-reranker-v2-m3 和 cohere-rerank-4-fast。详见<a href=\"/guides/rerank-vector-database.html#pinecone\">向量数据库指南</a>",
  "Free plan: bge-reranker-v2-m3 only, {{fact:pinecone-rerank.starter_bge_requests_per_month}} requests a month; paid plans ${{fact:pinecone-rerank.usd_per_1000_requests}} per 1,000 requests†":
    "免费版只能用 bge-reranker-v2-m3，每月 {{fact:pinecone-rerank.starter_bge_requests_per_month}} 次请求；付费版每 1,000 次请求 ${{fact:pinecone-rerank.usd_per_1000_requests}}†",
  "Pinecone publish no benchmark for pinecone-rerank-v0; the other two are BAAI’s and Cohere’s models — see their rows":
    "Pinecone 没有公布 pinecone-rerank-v0 的评测分数；另外两个是 BAAI 和 Cohere 的模型，见它们各自那一行",
  "Alibaba publish its reranking results only as a chart on the model card and in the mGTE paper (EMNLP 2024). Third-party: Qwen’s run on the Qwen3-Reranker cards puts it at {{fact:gte-multilingual-reranker-base.qwen_mteb_r}} on MTEB-R, {{fact:gte-multilingual-reranker-base.qwen_cmteb_r}} on CMTEB-R and {{fact:gte-multilingual-reranker-base.qwen_mmteb_r}} on MMTEB-R. Alibaba Cloud's hosted rerankers are related models, not the same one, per the card":
    "阿里巴巴只在模型卡的图表和 mGTE 论文（EMNLP 2024）里公布了它的重排序结果。第三方数据：Qwen3-Reranker 模型卡里 Qwen 的测试中，它在 MTEB-R 上为 {{fact:gte-multilingual-reranker-base.qwen_mteb_r}}，CMTEB-R 上为 {{fact:gte-multilingual-reranker-base.qwen_cmteb_r}}，MMTEB-R 上为 {{fact:gte-multilingual-reranker-base.qwen_mmteb_r}}。据模型卡说明，阿里云托管的重排序模型是相关模型，但不是同一个",
  "Reranker API":
    "重排序 API",
  "Alibaba Cloud’s hosted Qwen rerankers: qwen3-rerank (500 documents, 4K tokens each), qwen3.7-text-rerank (30K tokens each, Beijing region only) and qwen3-vl-rerank for images and video":
    "阿里云托管的 Qwen 重排序模型：qwen3-rerank（最多 500 篇文档，每篇 4K token）、qwen3.7-text-rerank（每篇 30K token，仅北京地域）以及处理图片和视频的 qwen3-vl-rerank",
  "100+ langs · qwen3.7: {{fact:alibaba-model-studio-rerank.qwen37_languages}}":
    "100+ 种语言 · qwen3.7：{{fact:alibaba-model-studio-rerank.qwen37_languages}} 种",
  "¥{{fact:alibaba-model-studio-rerank.qwen3_rerank_cny_per_m}}/M tokens in China, ${{fact:alibaba-model-studio-rerank.qwen3_rerank_usd_per_m}}/M internationally†":
    "国内 ¥{{fact:alibaba-model-studio-rerank.qwen3_rerank_cny_per_m}}/百万 token，国际 ${{fact:alibaba-model-studio-rerank.qwen3_rerank_usd_per_m}}/百万 token†",
  "Alibaba Cloud publish no benchmark for the hosted models. Prices are per million input tokens; the Beijing region includes a one-million-token free quota for 90 days. gte-rerank was retired on 30 May 2026; gte-rerank-v2 remains":
    "阿里云没有为托管模型公布评测分数。价格按每百万输入 token 计；北京地域开通后 90 天内有 100 万 token 免费额度。gte-rerank 已于 2026 年 5 月 30 日下线，gte-rerank-v2 仍可用",
  "<a href=\"https://help.aliyun.com/zh/model-studio/text-rerank-api\" rel=\"noopener noreferrer\">Alibaba Cloud Model Studio</a> <span class=\"muted\">(qwen3-rerank)</span>":
    "<a href=\"https://help.aliyun.com/zh/model-studio/text-rerank-api\" rel=\"noopener noreferrer\">阿里云百炼</a> <span class=\"muted\">（qwen3-rerank）</span>",
  "Hosted bge-reranker-v2-m3, bce-reranker-base_v1 and Qwen3-Reranker 0.6B / 4B / 8B behind one rerank endpoint":
    "一个 rerank 接口托管 bge-reranker-v2-m3、bce-reranker-base_v1 和 Qwen3-Reranker 0.6B / 4B / 8B",
  "Model-dependent":
    "取决于所选模型",
  "bge-reranker-v2-m3 free; Pro tier ¥{{fact:siliconflow-rerank.bge_v2_m3_pro_cny_per_m}}/M tokens†":
    "bge-reranker-v2-m3 免费；Pro 版 ¥{{fact:siliconflow-rerank.bge_v2_m3_pro_cny_per_m}}/百万 token†",
  "SiliconFlow serve other vendors’ open models, so the scores are those models’ own — see their rows. Its price page lists no price for the Qwen3-Reranker models":
    "硅基流动托管的是其他厂商的开源模型，分数就是这些模型自己的 —— 见对应的行。它的价格页没有列出 Qwen3-Reranker 的价格",
  "<a href=\"https://docs.siliconflow.com/en/api-reference/rerank/create-rerank\" rel=\"noopener noreferrer\">SiliconFlow</a> <span class=\"muted\">(hosted open models)</span>":
    "<a href=\"https://docs.siliconflow.com/en/api-reference/rerank/create-rerank\" rel=\"noopener noreferrer\">硅基流动 SiliconFlow</a> <span class=\"muted\">（托管开源模型）</span>",
  "Google Cloud’s ranking API; 1,024 tokens per record; semantic-ranker-default-004 is the default, the 005 models are in preview since Sep 2026":
    "Google Cloud 的排序 API；每条记录最多 1,024 token；默认是 semantic-ranker-default-004，005 系列自 2026 年 9 月起预览",
  "25 langs":
    "25 种语言",
  "${{fact:vertex-ai-ranking.usd_per_1000_queries}} per 1,000 queries†":
    "每 1,000 次查询 ${{fact:vertex-ai-ranking.usd_per_1000_queries}}†",
  "Google publish no benchmark for the ranking models. A query counts up to 100 documents; each further 100 counts as another query":
    "Google 没有为排序模型公布评测分数。一次查询最多计 100 篇文档，每多 100 篇算一次查询",
  "<a href=\"https://docs.cloud.google.com/generative-ai-app-builder/docs/ranking\" rel=\"noopener noreferrer\">Google Vertex AI ranking</a> <span class=\"muted\">(semantic-ranker)</span>":
    "<a href=\"https://docs.cloud.google.com/generative-ai-app-builder/docs/ranking\" rel=\"noopener noreferrer\">Google Vertex AI 排序</a> <span class=\"muted\">（semantic-ranker）</span>",
  "4B on Qwen3-4B, 32K context. Apache 2.0 since July 2026; ZeroEntropy’s hosted API closed on 4 September 2026, so the weights are the way to run it":
    "4B，基于 Qwen3-4B，32K 上下文。2026 年 7 月起全部模型统一为 Apache 2.0；ZeroEntropy 的托管 API 已于 2026 年 9 月 4 日关停，要跑就只能用它的权重",
  "1.2B, 8K context; licensed for commercial use. NIM also serves a smaller llama-nemotron-rerank-500m-v2":
    "1.2B，8K 上下文；许可允许商用。NIM 还提供更小的 llama-nemotron-rerank-500m-v2",
  "306M, 8K context; small multilingual default, served by Text Embeddings Inference":
    "306M，8K 上下文；小巧的多语言默认之选，可用 Text Embeddings Inference 部署",
  "70+ langs":
    "70+ 种语言",
  "Alibaba publish its reranking results only as a chart on the model card and in the mGTE paper (EMNLP 2024). Alibaba Cloud's hosted rerankers are related models, not the same one, per the card":
    "阿里巴巴只在模型卡的图表和 mGTE 论文（EMNLP 2024）里公布了它的重排序结果。据模型卡说明，阿里云托管的重排序模型是相关模型，但不是同一个",
  "Text, images, screenshots and video in one model; 2B / 8B, 32K context":
    "一个模型处理文本、图片、截图和视频；2B / 8B，32K 上下文",
  "30+ langs":
    "30+ 种语言",
  "Qwen publish no BEIR average for it. Their own runs, from the model card: ViDoRe v3 {{fact:qwen3-vl-reranker-8b.vidore_v3}} for the 8B and {{fact:qwen3-vl-reranker-2b.vidore_v3}} for the 2B, MMTEB retrieval {{fact:qwen3-vl-reranker-8b.mmteb_r}} for the 8B. LightOn's run puts the 2B at {{fact:qwen3-vl-reranker-2b.beir_lighton}} on 11 BEIR datasets over BM25's top 100":
    "Qwen 没有为它公布 BEIR 平均分。模型卡里 Qwen 自己的测试：ViDoRe v3 上 8B 为 {{fact:qwen3-vl-reranker-8b.vidore_v3}}、2B 为 {{fact:qwen3-vl-reranker-2b.vidore_v3}}，MMTEB 检索上 8B 为 {{fact:qwen3-vl-reranker-8b.mmteb_r}}。LightOn 的测试中，2B 在 11 个 BEIR 数据集上（对 BM25 召回的前 100 条重排序）得分 {{fact:qwen3-vl-reranker-2b.beir_lighton}}",
  "ZeroEntropy publish their own NDCG@10 over seven domains, reranking the top 100 from OpenAI text-embedding-3-small: {{fact:zerank-2.avg_ndcg10}} on average, against {{fact:zerank-2.cohere_3_5_same_run}} for Cohere rerank-3.5 in the same run. Not a BEIR average":
    "ZeroEntropy 公布的是自己在七个领域上的 NDCG@10，对 OpenAI text-embedding-3-small 召回的前 100 条重排序：平均 {{fact:zerank-2.avg_ndcg10}}，同一测试中 Cohere rerank-3.5 为 {{fact:zerank-2.cohere_3_5_same_run}}。不是 BEIR 平均分",
  "<strong>Tagged as a reranker, but not one for RAG:</strong> <a href=\"https://huggingface.co/Contrastive-LM/CLM-v0.1-8B\" rel=\"noopener noreferrer\">CLM-v0.1-8B</a> from Contrastive-LM (September 2026) was the most-liked <code>text-ranking</code> model on Hugging Face by early October. It scores candidate actions and answers for agents — two small heads on a frozen Qwen3-8B, which you serve separately for its embeddings — and its headline results are agent benchmarks with fine-tuned heads, not retrieval. That is why it isn’t in this table.":
    "<strong>标着重排序，但不是给 RAG 用的：</strong>Contrastive-LM 的 <a href=\"https://huggingface.co/Contrastive-LM/CLM-v0.1-8B\" rel=\"noopener noreferrer\">CLM-v0.1-8B</a>（2026 年 9 月）到 10 月初已是 Hugging Face 上点赞最多的 <code>text-ranking</code> 模型。它给智能体的候选动作和答案打分 —— 在冻结的 Qwen3-8B 上加两个小的投影头，Qwen3-8B 要另外部署来提供嵌入 —— 主要成绩是用微调过的投影头跑的智能体基准，不是检索。所以本表没有收录它。",
  "Text and document-page images in one model; 0.8B / 2B / 4B, pointwise or listwise":
    "一个模型同时给文本和文档页面图片打分；0.8B / 2B / 4B，逐点或列表式",
  "English · French":
    "英语 · 法语",
  "LightOn's own run (PW-2B): BEIR over BM25's top 100, averaged over the 11 datasets that weren't in its training data — not comparable with rows that rerank dense retrieval. Same run: jina-reranker-m0 {{fact:jina-reranker-m0.beir_lighton}}, Qwen3-VL-Reranker-2B {{fact:qwen3-vl-reranker-2b.beir_lighton}}. Its strength is visual documents: on ViDoRe V3 the listwise 4B scores {{fact:lighton-rerank-lw-4b.vidore_v3}}":
    "LightOn 自己的测试（PW-2B）：对 BM25 召回的前 100 条重排序，取训练中没用到的 11 个 BEIR 数据集的平均分 —— 与对稠密检索结果重排序的行不可比。同一测试中：jina-reranker-m0 {{fact:jina-reranker-m0.beir_lighton}}，Qwen3-VL-Reranker-2B {{fact:qwen3-vl-reranker-2b.beir_lighton}}。它的强项是视觉文档：在 ViDoRe V3 上，列表式 4B 得分 {{fact:lighton-rerank-lw-4b.vidore_v3}}",
  "Alibaba's own figure from the model card, which doesn't state the datasets or first stage. This table showed \"Hit@1 ≈ nemotron\" until Oct 2026, with no source we could find":
    "阿里巴巴在模型卡里给出的数字，没有说明用了哪些数据集、第一阶段用的什么检索。本表到 2026 年 10 月之前写的是“Hit@1 ≈ nemotron”，我们找不到任何出处",
  "BAAI's own run: 15 BEIR datasets, reranking the top 100 from bge-large-en-v1.5. This table carried an untraceable ~60.1 here until Oct 2026":
    "BAAI 自己的测试：15 个 BEIR 数据集，对 bge-large-en-v1.5 召回的前 100 条重排序。本表到 2026 年 10 月之前这里写的是一个查不到出处的 ~60.1",
  "Cohere does not publish a classic BEIR 18-dataset average for Rerank 4":
    "Cohere 没有为 Rerank 4 公布经典的 BEIR 18 数据集平均分",
  "Contextual AI publish BEIR results only as a chart in their blog post. Until Oct 2026 this row described the model as an English-only hosted API; the weights have been public on Hugging Face since Aug 2025":
    "Contextual AI 只在博客文章里以图表形式公布 BEIR 结果。到 2026 年 10 月之前，本行把这个模型写成仅英文的托管 API；其实它的权重自 2025 年 8 月起就已在 Hugging Face 公开",
  "Jina's own 2026 run, same as the v3.5 row: 13 BEIR datasets over jina-embeddings-v5-text-small's top 100. The v3 paper's 2025 run, over jina-embeddings-v3, reported {{fact:jina-reranker-v3.beir}}":
    "Jina 自己 2026 年的测试，与 v3.5 那一行相同：13 个 BEIR 数据集，对 jina-embeddings-v5-text-small 召回的前 100 条重排序。v3 论文 2025 年基于 jina-embeddings-v3 的测试报告的是 {{fact:jina-reranker-v3.beir}}",
  "Jina's own 2026 run: 13 BEIR datasets, reranking the top 100 from jina-embeddings-v5-text-small. Same run: Qwen3-Reranker-4B {{fact:qwen3-reranker-4b.beir_jina_2026}}, mxbai-rerank-large-v2 {{fact:mxbai-rerank-large-v2.jina2026_beir}}":
    "Jina 自己 2026 年的测试：13 个 BEIR 数据集，对 jina-embeddings-v5-text-small 召回的前 100 条重排序。同一测试中：Qwen3-Reranker-4B {{fact:qwen3-reranker-4b.beir_jina_2026}}，mxbai-rerank-large-v2 {{fact:mxbai-rerank-large-v2.jina2026_beir}}",
  "Jina's own run: 17 BEIR datasets, from the jina-reranker-v1 model card":
    "Jina 自己的测试：17 个 BEIR 数据集，出自 jina-reranker-v1 的模型卡",
  "Measured with the live demo: Chromium (WASM) on a 4-vCPU GitHub Actions runner, median of 5 runs, ~60-word passages, Oct 2026. Phones and older laptops will be slower — the demo shows the time for each run on your device":
    "用在线 Demo 实测：在 4 核 GitHub Actions 机器上用 Chromium（WASM）运行，5 次取中位数，每段约 60 个英文单词，2026 年 10 月。手机和较旧的笔记本会更慢 —— Demo 会显示每次在你设备上的耗时",
  "NVIDIA report Recall@5 for their own embed + rerank pipeline ({{fact:llama-nemotron-rerank-1b-v2.pipeline_recall5}}% on NQ, HotpotQA, FiQA and TechQA), not a reranker-only BEIR NDCG. The Hit@1 83.0 this table showed until Oct 2026 has no source we could find":
    "NVIDIA 公布的是他们自己的嵌入 + 重排序流水线的 Recall@5（在 NQ、HotpotQA、FiQA 和 TechQA 上为 {{fact:llama-nemotron-rerank-1b-v2.pipeline_recall5}}%），不是只测重排序模型的 BEIR NDCG。本表到 2026 年 10 月之前写的 Hit@1 83.0 找不到任何出处",
  "Qwen's own run, same suite as the 4B row":
    "Qwen 自己的测试，与 4B 那一行相同的测试集",
  "Qwen's own run, same suite as the 4B row, where the 4B scores higher. This table said ~0.48 points behind on BEIR until Oct 2026; Qwen's card gives 0.74 on MTEB-R":
    "Qwen 自己的测试，与 4B 那一行相同的测试集，其中 4B 得分更高。本表到 2026 年 10 月之前写的是在 BEIR 上落后约 0.48 分；Qwen 的模型卡在 MTEB-R 上给出的差距是 0.74",
  "Qwen's own run: retrieval subsets of MTEB(eng, v2), reranking the top 100 from Qwen3-Embedding-0.6B — not a BEIR average. Jina's 2026 run measured the 4B at {{fact:qwen3-reranker-4b.beir_jina_2026}} on 13 BEIR datasets":
    "Qwen 自己的测试：MTEB(eng, v2) 的检索子集，对 Qwen3-Embedding-0.6B 召回的前 100 条重排序 —— 不是 BEIR 平均分。Jina 2026 年的测试中，4B 在 13 个 BEIR 数据集上得分 {{fact:qwen3-reranker-4b.beir_jina_2026}}",
  "Third-party figure: Jina measured it alongside their v1 models (17 BEIR datasets). sentence-transformers, who trained it, publish NDCG@10 on TREC DL 19 ({{fact:ms-marco-minilm-l6-v2.trec_dl19}}) and MRR@10 on MS MARCO Dev ({{fact:ms-marco-minilm-l6-v2.msmarco_mrr10}}) but no BEIR average. This table carried an unsourced ~55.0 here until Sep 2026":
    "第三方数字：Jina 在测自家 v1 模型时一起测了它（17 个 BEIR 数据集）。训练它的 sentence-transformers 公布了 TREC DL 19 上的 NDCG@10（{{fact:ms-marco-minilm-l6-v2.trec_dl19}}）和 MS MARCO Dev 上的 MRR@10（{{fact:ms-marco-minilm-l6-v2.msmarco_mrr10}}），但没有 BEIR 平均分。本表到 2026 年 9 月之前这里写的是一个没有出处的 ~55.0",
  "Vendor does not publish a classic BEIR average":
    "厂商没有公布经典的 BEIR 平均分",
  "Voyage publishes its own retrieval evals, not a classic BEIR average":
    "Voyage 公布的是自己的检索评测，不是经典的 BEIR 平均分",
  "mixedbread's own comparison table, not the classic BEIR 18-dataset average other open-weight rows use":
    "mixedbread 自己的对比表，不是其他开源权重行使用的经典 BEIR 18 数据集平均分",
  "mixedbread's own cross-generation comparison table, not the classic BEIR 18-dataset average other open-weight rows use":
    "mixedbread 自己的跨代对比表，不是其他开源权重行使用的经典 BEIR 18 数据集平均分",
  "GPU / multi-GPU":
    "GPU / 多 GPU",
  "API or GPU self-host":
    "API 或 GPU 自建",
  "Fast GPU / CPU-friendly":
    "GPU 上快，CPU 友好",
  "NIM / self-host":
    "NIM / 自建",
  "Open + NIM API":
    "开源 + NIM API",
  "Hosted API":
    "托管 API",
  "Open weights":
    "开源权重",
  "Browser ✓":
    "浏览器可跑 ✓",
  "Self-host":
    "自建",
  "Browser xsmall":
    "浏览器可跑 xsmall",
  "Compact":
    "轻量",
  "<a href=\"/models/voyage-rerank\">Voyage rerank-3</a>":
    "<a href=\"/models/voyage-rerank\">Voyage rerank-3</a>",
  "<span class=\"pill\">Hosted API</span><span class=\"pill warn\">Preview</span>":
    "<span class=\"pill\">托管 API</span><span class=\"pill warn\">预览版</span>",
  "Preview":
    "预览版",
  "Preview successor to 2.5; carries the free-token grant":
    "2.5 的预览版继任者；带免费 token 额度",
  "${{fact:voyage-rerank-3.price_per_m_tokens}}/M tokens† <span class=\"muted\">(200M free)</span>":
    "${{fact:voyage-rerank-3.price_per_m_tokens}}/M token† <span class=\"muted\">（前 2 亿免费）</span>",
  "<a href=\"/models/voyage-rerank\">Voyage rerank-3-lite</a>":
    "<a href=\"/models/voyage-rerank\">Voyage rerank-3-lite</a>",
  "Cheaper preview tier; same 32k ctx":
    "更便宜的预览档位；同样 32k 上下文",
  "<a href=\"/models/mxbai-rerank.html\">mxbai-rerank-large-v2</a>":
    "<a href=\"/models/mxbai-rerank.html\">mxbai-rerank-large-v2</a>",
  "<a href=\"/models/mxbai-rerank.html\">mxbai-rerank-base-v2</a>":
    "<a href=\"/models/mxbai-rerank.html\">mxbai-rerank-base-v2</a>",
  "${{fact:voyage-rerank-3-lite.price_per_m_tokens}}/M tokens† <span class=\"muted\">(200M free)</span>":
    "${{fact:voyage-rerank-3-lite.price_per_m_tokens}}/M token† <span class=\"muted\">（前 2 亿免费）</span>",
  "<strong>Last verified:</strong> September 2026 (added Voyage rerank-3 preview; corrected Voyage free-tier and Cohere chunking claims) · <strong>Next review:</strong> Nov 2026. Columns marked <strong>*</strong> use MTEB-R, vendor, or task-specific protocols — <em>not</em> the same classic BEIR 18-dataset avg as the bge/mxbai/Jina rows. Where a vendor publishes no comparable number we say <em>not published</em> rather than guess. <strong>†</strong> Note the differing units: Cohere bills per <em>search</em> (one query + up to 100 docs), Voyage per <em>token</em>. Our <a href=\"/rerank-cost-calculator\">cost calculator</a> works out which is cheaper for your volume. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.":
    "<strong>最近核对：</strong>2026 年 9 月（新增 Voyage rerank-3 预览版；修正了 Voyage 免费额度与 Cohere 分块两处说法）· <strong>下次复核：</strong>2026 年 11 月。标 <strong>*</strong> 的列使用 MTEB-R、厂商或任务特定协议，<em>不同于</em> bge / mxbai / Jina 行所用的经典 BEIR 18 数据集均值。厂商未公布可比数字时，我们写「未公布」而不去猜。<strong>†</strong> 注意计价单位不同：Cohere 按<em>每次检索</em>（一个 query + 最多 100 篇文档）计费，Voyage 按 <em>token</em> 计费。我们的<a href=\"/rerank-cost-calculator\">成本计算器</a>可以算出在你的量级下哪家更便宜。可在 Demo 中运行的仅有：mxbai xsmall、Jina tiny、ms-marco MiniLM。",
  "<strong>Last verified:</strong> September 2026 (added mxbai-rerank-v2; corrected mxbai-rerank-large-v1's BEIR figure, which this table carried at an unsourced ~62.1 — mixedbread's own comparison table puts it at {{fact:mxbai-rerank-large-v1.beir}}) · <strong>Next review:</strong> Nov 2026. Columns marked <strong>*</strong> use MTEB-R, vendor, or task-specific protocols — <em>not</em> the same classic BEIR 18-dataset avg as the bge/Jina rows. Where a vendor publishes no comparable number we say <em>not published</em> rather than guess. <strong>†</strong> Note the differing units: Cohere bills per <em>search</em> (one query + up to 100 docs), Voyage per <em>token</em>. Our <a href=\"/rerank-cost-calculator.html\">cost calculator</a> works out which is cheaper for your volume. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.":
    "<strong>最近核对：</strong>2026 年 9 月（新增 mxbai-rerank-v2；修正了 mxbai-rerank-large-v1 的 BEIR 数字 —— 本表此前挂着一个没有来源的 ~62.1，而 mixedbread 自己的对比表给出的是 {{fact:mxbai-rerank-large-v1.beir}}）· <strong>下次复核：</strong>2026 年 11 月。标 <strong>*</strong> 的列使用 MTEB-R、厂商或任务特定协议，<em>不同于</em> bge / Jina 行所用的经典 BEIR 18 数据集均值。厂商未公布可比数字时，我们写「未公布」而不去猜。<strong>†</strong> 注意计价单位不同：Cohere 按<em>每次检索</em>（一个 query + 最多 100 篇文档）计费，Voyage 按 <em>token</em> 计费。我们的<a href=\"/rerank-cost-calculator.html\">成本计算器</a>可以算出在你的量级下哪家更便宜。可在 Demo 中运行的仅有：mxbai xsmall、Jina tiny、ms-marco MiniLM。",
  "<strong>Last verified:</strong> September 2026 (added mxbai-rerank-v2; corrected mxbai-rerank-large-v1's BEIR figure, which this table carried at an unsourced ~62.1 — mixedbread's own comparison table puts it at {{fact:mxbai-rerank-large-v1.beir}}; ms-marco MiniLM-L6 now reads not published — sentence-transformers' own docs report NDCG@10 on TREC DL 19, not a BEIR average, so the ~55.0 this table carried had nowhere to point) · <strong>Next review:</strong> Nov 2026. Columns marked <strong>*</strong> use MTEB-R, vendor, or task-specific protocols — <em>not</em> the same classic BEIR 18-dataset avg as the bge/Jina rows. Where a vendor publishes no comparable number we say <em>not published</em> rather than guess. <strong>†</strong> Note the differing units: Cohere bills per <em>search</em> (one query + up to 100 docs), Voyage per <em>token</em>. Our <a href=\"/rerank-cost-calculator.html\">cost calculator</a> works out which is cheaper for your volume. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.":
    "<strong>最近核对：</strong>2026 年 9 月（新增 mxbai-rerank-v2；修正了 mxbai-rerank-large-v1 的 BEIR 数字 —— 本表此前挂着一个没有来源的 ~62.1，而 mixedbread 自己的对比表给出的是 {{fact:mxbai-rerank-large-v1.beir}}；ms-marco MiniLM-L6 现在写「未公布」—— sentence-transformers 自己的文档给的是 TREC DL 19 上的 NDCG@10，并不是 BEIR 均值，所以本表此前挂着的 ~55.0 根本无处可查）· <strong>下次复核：</strong>2026 年 11 月。标 <strong>*</strong> 的列使用 MTEB-R、厂商或任务特定协议，<em>不同于</em> bge / Jina 行所用的经典 BEIR 18 数据集均值。厂商未公布可比数字时，我们写「未公布」而不去猜。<strong>†</strong> 注意计价单位不同：Cohere 按<em>每次检索</em>（一个 query + 最多 100 篇文档）计费，Voyage 按 <em>token</em> 计费。我们的<a href=\"/rerank-cost-calculator.html\">成本计算器</a>可以算出在你的量级下哪家更便宜。可在 Demo 中运行的仅有：mxbai xsmall、Jina tiny、ms-marco MiniLM。",
  "<strong>Verification:</strong> See the source check date in each benchmark result. The benchmark column groups scores by the reported evaluation protocol. <strong>†</strong> Note the differing units: Cohere Rerank 4 was billed per <em>search</em> (one query + up to 100 docs, each counted once per {{fact:cohere-rerank.billing_chunk_tokens}} tokens), Cohere Rerank 5, Voyage and Jina per <em>token</em> — Jina counting one request’s tokens, the query plus every candidate, where Voyage counts the query once per document. Cohere’s pricing page stopped listing Rerank 4 on 21 October 2026, so its prices here are the last listed. Our <a href=\"/rerank-cost-calculator.html\">cost calculator</a> works out which is cheaper for your volume. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.":
    "<strong>核验：</strong>各项成绩均标注来源核验日期。评测证据列按来源披露的评测口径展示成绩。<strong>†</strong> 注意计价单位不同：Cohere Rerank 4 按<em>每次检索</em>（一个 query + 最多 100 篇文档，每篇按每 {{fact:cohere-rerank.billing_chunk_tokens}} token 计一次）计费，Cohere Rerank 5、Voyage 和 Jina 按 <em>token</em> 计费 —— Jina 按一次请求的全部 token 计（query 加全部候选文档），Voyage 则是每篇文档都把 query 算一遍。Cohere 的价格页自 2026 年 10 月 21 日起不再列出 Rerank 4，所以这里的 Rerank 4 价格是它最后公布的价格。我们的<a href=\"/rerank-cost-calculator.html\">成本计算器</a>可以算出在你的量级下哪家更便宜。可在 Demo 中运行的仅有：mxbai xsmall、Jina tiny、ms-marco MiniLM。",
  "The preview <code>rerank-3</code> tier now carries the 200M free-token grant that 2.5 launched with; 33% off via the Batch API":
    "预览版 <code>rerank-3</code> 现在带着 2.5 当初发布时的那份 2 亿免费 token 额度；走 Batch API 还能再打 67 折",
  "Classic baseline; largest of the three demo models": "经典基线；三个 Demo 模型里体积最大",
  "<strong>Last verified:</strong> August 2026 (Cohere Rerank 4, Voyage rerank-2.5, Jina v3 BEIR, nemotron-1b) · <strong>Next review:</strong> Nov 2026. Columns marked <strong>*</strong> use MTEB-R, vendor, or task-specific protocols — <em>not</em> the same classic BEIR 18-dataset avg as the bge/mxbai/Jina rows. Where a vendor publishes no comparable number we say <em>not published</em> rather than guess. <strong>†</strong> Note the differing units: Cohere bills per <em>search</em> (one query + up to 100 docs), Voyage per <em>token</em>. Our <a href=\"/rerank-cost-calculator.html\">cost calculator</a> works out which is cheaper for your volume. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.":
    "<strong>最近核对：</strong>2026 年 8 月（Cohere Rerank 4、Voyage rerank-2.5、Jina v3 的 BEIR、nemotron-1b）· <strong>下次复核：</strong>2026 年 11 月。标 <strong>*</strong> 的列使用 MTEB-R、厂商或任务特定协议，<em>不同于</em> bge / mxbai / Jina 行所用的经典 BEIR 18 数据集均值。厂商未公布可比数字时，我们写「未公布」而不去猜。<strong>†</strong> 注意计价单位不同：Cohere 按<em>每次检索</em>（一个 query + 最多 100 篇文档）计费，Voyage 按 <em>token</em> 计费。我们的<a href=\"/rerank-cost-calculator.html\">成本计算器</a>可以算出在你的量级下哪家更便宜。可在 Demo 中运行的仅有：mxbai xsmall、Jina tiny、ms-marco MiniLM。",
  "Sources: <a href=\"https://huggingface.co/Qwen\" rel=\"noopener noreferrer\">Qwen3-Reranker</a> · <a href=\"https://arxiv.org/abs/2509.25085\" rel=\"noopener noreferrer\">jina-reranker-v3 paper</a> · <a href=\"https://docs.voyageai.com/docs/reranker\" rel=\"noopener noreferrer\">Voyage rerankers</a> · <a href=\"https://huggingface.co/nvidia/llama-nemotron-rerank-1b-v2\" rel=\"noopener noreferrer\">nemotron-rerank</a> · <a href=\"https://huggingface.co/spaces/mteb/leaderboard\" rel=\"noopener noreferrer\">MTEB</a> · <a href=\"https://github.com/beir-cellar/beir\" rel=\"noopener noreferrer\">BEIR</a> · <a href=\"https://huggingface.co/BAAI/bge-reranker-v2-m3\" rel=\"noopener noreferrer\">BAAI</a> · <a href=\"https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base\" rel=\"noopener noreferrer\">GTE ModernBERT</a> · <a href=\"/models/qwen-reranker.html\">Qwen guide</a> · <a href=\"/guides/instruction-reranker.html\">instruction</a> · <a href=\"/guides/late-interaction-rerank.html\">ColBERT</a>":
    "资料来源： <a href=\"https://huggingface.co/Qwen\" rel=\"noopener noreferrer\">Qwen3-Reranker</a> · <a href=\"https://arxiv.org/abs/2509.25085\" rel=\"noopener noreferrer\">jina-reranker-v3 论文</a> · <a href=\"https://docs.voyageai.com/docs/reranker\" rel=\"noopener noreferrer\">Voyage 重排序器</a> · <a href=\"https://huggingface.co/nvidia/llama-nemotron-rerank-1b-v2\" rel=\"noopener noreferrer\">nemotron-rerank</a> · <a href=\"https://huggingface.co/spaces/mteb/leaderboard\" rel=\"noopener noreferrer\">MTEB</a> · <a href=\"https://github.com/beir-cellar/beir\" rel=\"noopener noreferrer\">BEIR</a> · <a href=\"https://huggingface.co/BAAI/bge-reranker-v2-m3\" rel=\"noopener noreferrer\">BAAI</a> · <a href=\"https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base\" rel=\"noopener noreferrer\">GTE ModernBERT</a> · <a href=\"/models/qwen-reranker.html\">Qwen 指南</a> · <a href=\"/guides/instruction-reranker.html\">指令跟随</a> · <a href=\"/guides/late-interaction-rerank.html\">ColBERT</a>",
  "Sources: <a href=\"https://huggingface.co/Qwen\" rel=\"noopener noreferrer\">Qwen3-Reranker</a> · <a href=\"https://huggingface.co/jinaai/jina-reranker-v3.5\" rel=\"noopener noreferrer\">jina-reranker-v3.5</a> · <a href=\"https://arxiv.org/abs/2509.25085\" rel=\"noopener noreferrer\">jina-reranker-v3 paper</a> · <a href=\"https://huggingface.co/jinaai/jina-reranker-v1-tiny-en\" rel=\"noopener noreferrer\">jina-reranker-v1</a> · <a href=\"https://docs.voyageai.com/docs/reranker\" rel=\"noopener noreferrer\">Voyage rerankers</a> · <a href=\"https://github.com/mixedbread-ai/mxbai-rerank\" rel=\"noopener noreferrer\">mxbai-rerank</a> · <a href=\"https://huggingface.co/nvidia/llama-nemotron-rerank-1b-v2\" rel=\"noopener noreferrer\">nemotron-rerank</a> · <a href=\"https://huggingface.co/spaces/mteb/leaderboard\" rel=\"noopener noreferrer\">MTEB</a> · <a href=\"https://github.com/beir-cellar/beir\" rel=\"noopener noreferrer\">BEIR</a> · <a href=\"https://github.com/FlagOpen/FlagEmbedding/tree/master/research/llm_reranker\" rel=\"noopener noreferrer\">BAAI evals</a> · <a href=\"https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base\" rel=\"noopener noreferrer\">GTE ModernBERT</a> · <a href=\"https://huggingface.co/Alibaba-NLP/gte-multilingual-reranker-base\" rel=\"noopener noreferrer\">mGTE reranker</a> · <a href=\"https://huggingface.co/Qwen/Qwen3-VL-Reranker-8B\" rel=\"noopener noreferrer\">Qwen3-VL-Reranker</a> · <a href=\"https://huggingface.co/zeroentropy/zerank-2-reranker\" rel=\"noopener noreferrer\">zerank-2</a> · <a href=\"/models/qwen-reranker.html\">Qwen guide</a> · <a href=\"/guides/instruction-reranker.html\">instruction</a> · <a href=\"/guides/late-interaction-rerank.html\">ColBERT</a>":
    "资料来源： <a href=\"https://huggingface.co/Qwen\" rel=\"noopener noreferrer\">Qwen3-Reranker</a> · <a href=\"https://huggingface.co/jinaai/jina-reranker-v3.5\" rel=\"noopener noreferrer\">jina-reranker-v3.5</a> · <a href=\"https://arxiv.org/abs/2509.25085\" rel=\"noopener noreferrer\">jina-reranker-v3 论文</a> · <a href=\"https://huggingface.co/jinaai/jina-reranker-v1-tiny-en\" rel=\"noopener noreferrer\">jina-reranker-v1</a> · <a href=\"https://docs.voyageai.com/docs/reranker\" rel=\"noopener noreferrer\">Voyage 重排序器</a> · <a href=\"https://github.com/mixedbread-ai/mxbai-rerank\" rel=\"noopener noreferrer\">mxbai-rerank</a> · <a href=\"https://huggingface.co/nvidia/llama-nemotron-rerank-1b-v2\" rel=\"noopener noreferrer\">nemotron-rerank</a> · <a href=\"https://huggingface.co/spaces/mteb/leaderboard\" rel=\"noopener noreferrer\">MTEB</a> · <a href=\"https://github.com/beir-cellar/beir\" rel=\"noopener noreferrer\">BEIR</a> · <a href=\"https://github.com/FlagOpen/FlagEmbedding/tree/master/research/llm_reranker\" rel=\"noopener noreferrer\">BAAI 评测</a> · <a href=\"https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base\" rel=\"noopener noreferrer\">GTE ModernBERT</a> · <a href=\"https://huggingface.co/Alibaba-NLP/gte-multilingual-reranker-base\" rel=\"noopener noreferrer\">mGTE 重排序模型</a> · <a href=\"https://huggingface.co/Qwen/Qwen3-VL-Reranker-8B\" rel=\"noopener noreferrer\">Qwen3-VL-Reranker</a> · <a href=\"https://huggingface.co/zeroentropy/zerank-2-reranker\" rel=\"noopener noreferrer\">zerank-2</a> · <a href=\"/models/qwen-reranker.html\">Qwen 指南</a> · <a href=\"/guides/instruction-reranker.html\">指令跟随</a> · <a href=\"/guides/late-interaction-rerank.html\">ColBERT</a>",
  "Production stacks mix <strong>cross-encoders</strong>, <strong>listwise</strong> models, <strong>late-interaction</strong>, and instruction-following rerankers. The headline of 2026 is that <strong>size stopped predicting quality</strong>: a 0.6B listwise model (Jina v3.5) edges Qwen3-Reranker-4B on BEIR in Jina's own test, and in Qwen's own tests the 4B beats its 8B on English retrieval. Architecture, latency, languages and cost below — with honest footnotes wherever score protocols differ.":
    "生产环境往往混用 <strong>cross-encoder</strong>、<strong>listwise</strong> 模型、<strong>late-interaction</strong> 以及指令跟随重排序器。2026 年最值得注意的一点是：<strong>参数量不再预测质量</strong> —— 0.6B 的 listwise 模型（Jina v3.5）在 Jina 自己的测试里，BEIR 略高于 Qwen3-Reranker-4B，而在 Qwen 自己的测试里，4B 在英文检索上胜过自家的 8B。下表对比架构、延迟、语言与成本，凡评测协议不一致处均如实标注。",
  "<span class=\"pill good\">Apache 2.0</span><span class=\"pill info\">Best Qwen3 size</span>":
    "<span class=\"pill good\">Apache 2.0</span><span class=\"pill info\">Qwen3 最佳档位</span>",
  "Strongest multilingual open self-host (GPU)":
    "多语言开源自托管最强（需 GPU）",
  "Largest Qwen3 — but 4B edges it on BEIR":
    "Qwen3 最大档 —— 但 BEIR 上 4B 更好",
  "<span class=\"pill good\">Open + Hosted</span><span class=\"pill info\">Beats Qwen3-4B</span>":
    "<span class=\"pill good\">开源 + 托管</span><span class=\"pill info\">优于 Qwen3-4B</span>",
  "0.6B listwise; 64 docs in one 131K ctx":
    "0.6B listwise；64 篇文档共享 131K 上下文",
  "Mature multilingual API; 32k ctx":
    "成熟的多语言 API；32k 上下文",
  "Throughput / latency-tuned sibling":
    "面向吞吐与延迟调优的同系版本",
  "Instruction-following; 32k ctx":
    "支持指令跟随；32k 上下文",
  "Cheaper tier; same 32k ctx":
    "更便宜的档位；同样 32k 上下文",
  "~149M, yet ties nemotron-1b on Hit@1":
    "仅约 149M，Hit@1 却与 nemotron-1b 打平",
  "1.2B; top accuracy when latency is free":
    "1.2B；在不计延迟时精度居首",
  "Multilingual (MIRACL / MLQA evals)":
    "多语言（MIRACL / MLQA 评测）",
  "<strong>Last verified:</strong> August 2026 (Cohere Rerank 4, Voyage rerank-2.5, Jina v3 BEIR, nemotron-1b) · <strong>Next review:</strong> Nov 2026. Columns marked <strong>*</strong> use MTEB-R, vendor, or task-specific protocols — <em>not</em> the same classic BEIR 18-dataset avg as the bge/mxbai/Jina rows. Where a vendor publishes no comparable number we say <em>not published</em> rather than guess. <strong>†</strong> Note the differing units: Cohere bills per <em>search</em> (one query + up to 100 docs), Voyage per <em>token</em>. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.":
    "<strong>最近核对：</strong>2026 年 8 月（Cohere Rerank 4、Voyage rerank-2.5、Jina v3 的 BEIR、nemotron-1b）· <strong>下次复核：</strong>2026 年 11 月。标 <strong>*</strong> 的列使用 MTEB-R、厂商或任务特定协议，<em>不同于</em> bge / mxbai / Jina 行所用的经典 BEIR 18 数据集均值。厂商未公布可比数字时，我们写「未公布」而不去猜。<strong>†</strong> 注意计价单位不同：Cohere 按<em>每次检索</em>（一个 query + 最多 100 篇文档）计费，Voyage 按 <em>token</em> 计费。可在 Demo 中运行的仅有：mxbai xsmall、Jina tiny、ms-marco MiniLM。",
  "0.6B / 4B / 8B, 32K context. Start at 4B — it reportedly edges the 8B on BEIR, so the largest size is not the automatic answer.":
    "0.6B / 4B / 8B，32K 上下文。从 4B 开始 —— 据报告它在 BEIR 上略胜 8B，所以「越大越好」在这里并不成立。",
  "Pro and Fast variants, 32k context, 100+ languages. Billed per search — one query plus up to 100 documents — not per document.":
    "Pro 与 Fast 两个版本，32k 上下文，100+ 语言。按「次检索」计费 —— 一个 query 加最多 100 篇文档 —— 而不是按文档数。",
  "0.6B listwise model scoring {{fact:jina-reranker-v3.beir}} on BEIR — ahead of Qwen3-Reranker-4B at a sixth of the size. v1-tiny still powers our demo.":
    "0.6B 的 listwise 模型，BEIR 得分 {{fact:jina-reranker-v3.beir}} —— 以约六分之一的体量超过 Qwen3-Reranker-4B。v1-tiny 仍在驱动我们的 Demo。",
  "rerank-2.5 and -lite, both 32k context with instruction following, so you can steer relevance in natural language. Priced per token.":
    "rerank-2.5 与 -lite，均为 32k 上下文并支持指令跟随，可以用自然语言引导相关性判断。按 token 计费。",
  "Best multilingual open weights — start at 4B":
    "多语言开源权重最优 —— 从 4B 起步",
  "0.6B / 4B / 8B, all Apache 2.0, all 32K context":
    "0.6B / 4B / 8B，全部 Apache 2.0，全部 32K 上下文",
  "4B is the sweet spot — the 8B costs more and scores no better":
    "4B 是甜点档 —— 8B 更贵，分数却不更高",
  "Vendor numbers are MTEB-R, so verify on your own labelled set":
    "厂商给的是 MTEB-R 数字，请在你自己的标注集上复核",
  "Easiest hosted API; pick Pro or Fast":
    "最省事的托管 API；在 Pro 与 Fast 间二选一",
  "32k context and 100+ languages on both variants":
    "两个版本都是 32k 上下文、100+ 语言",
  "Pro for precision, Fast for throughput — $0.0025 vs $0.002 a search":
    "Pro 重精度，Fast 重吞吐 —— 每次检索 $0.0025 对 $0.002",
  "Top-tier BEIR from a model that fits on one GPU":
    "单卡就能跑，BEIR 却在第一梯队",
  "{{fact:jina-reranker-v3.beir}} BEIR nDCG@10 from 0.6B — beats Qwen3-Reranker-4B, 6× its size":
    "0.6B 拿到 {{fact:jina-reranker-v3.beir}} BEIR nDCG@10 —— 胜过体量 6 倍的 Qwen3-Reranker-4B",
  "Listwise: 64 documents share one 131K-token context":
    "Listwise：64 篇文档共享同一个 131K token 的上下文",
  "Instruction-following relevance, priced per token":
    "可用指令引导相关性，按 token 计费",
  "Steer scoring with a natural-language instruction, no fine-tune":
    "用自然语言指令引导打分，无需微调",
  "32k context on both rerank-2.5 and the cheaper -lite tier":
    "rerank-2.5 与更便宜的 -lite 都是 32k 上下文",
  "First 200M tokens free per account; 33% off via the Batch API":
    "每个账号前 2 亿 token 免费；走 Batch API 再打 67 折",
  "Cohere Rerank 4":
    "Cohere Rerank 4",
  "Jina Reranker v3":
    "Jina Reranker v3",
  "Voyage rerank-2.5":
    "Voyage rerank-2.5",
  "_title": "2026 重排序模型对比：Qwen3、bge、Jina 与 API | reranker.uk",
  "_desc": "2026 主流 rerank 模型横向对比：Qwen3-Reranker、bge-v2-m3、Jina v3.5、mxbai、Cohere、Voyage、GTE、NVIDIA 与 ColBERT，架构、分数与价格一览。",

  "Rerank model comparison": "重排序模型对比",
  "Production stacks mix <strong>cross-encoders</strong>, <strong>listwise</strong> models, <strong>late-interaction</strong>, and instruction APIs. This table puts <strong>2026 open SOTA candidates (Qwen3)</strong> next to proven families (bge, mxbai, Cohere, Jina v3) — architecture, latency, languages, cost, with honest footnotes when score protocols differ.": "生产栈混合 <strong>cross-encoder</strong>、<strong>listwise</strong>、<strong>late-interaction</strong> 与指令 API。本表把 <strong>2026 开源 SOTA 候选（Qwen3）</strong> 与成熟家族（bge、mxbai、Cohere、Jina v3）并列 —— 架构、延迟、语言、成本；分数协议不同时脚注标明。",
  "Listwise": "Listwise",
  "2026 SOTA*": "2026 SOTA*",
  "Default 2026 open self-host pick (GPU)": "2026 开源自建默认（GPU）",
  "Top open-weight quality; largest Qwen3": "开源质量顶配；最大 Qwen3",
  "Lightest Qwen3; still needs GPU for comfort": "最轻 Qwen3；舒适运行仍需 GPU",
  "Proven self-host default; CPU-friendly": "经过验证的自建默认；CPU 友好",
  "Strong classic BEIR; xsmall in demo": "经典 BEIR 强；Demo 用 xsmall",
  "Legacy generation; xsmall still powers the browser demo": "上一代；xsmall 仍驱动浏览器 Demo",
  "Strongest mxbai generation; multilingual incl. Chinese": "mxbai 最强一代；支持多语言，含中文",
  "Best size/quality balance in the v2 generation": "v2 代中体积与质量的最佳平衡",
  "CPU-capable; GPU faster": "CPU 可运行；GPU 更快",
  "Listwise long-context (up to ~64 docs)": "Listwise 长上下文（最多约 64 段）",
  "Browser / edge; powers our demo": "浏览器 / 边缘；驱动本站 Demo",
  "Mature multilingual API": "成熟多语言 API",
  "High precision; domain variants": "高精度；领域变体",
  "~149M; strong English hit-rate in 2026 benches": "~149M；2026 英文 hit-rate 强",
  "Enterprise / NVIDIA stack; QA-tuned": "企业 / NVIDIA 栈；偏 QA",
  "Classic baseline; demo default": "经典基线；Demo 默认",
  "Instruction-following / policy-shaped relevance": "指令跟随 / 策略型相关性",
  "Token MaxSim; stage-1.5 not full CE": "Token MaxSim；1.5 阶段而非完整 CE",
  "MTEB-R ~70+*": "MTEB-R ~70+*",
  "BEIR-style ~75+*": "BEIR 类 ~75+*",
  "MTEB-R competitive*": "MTEB-R 有竞争力*",
  "legacy tiny": "旧版 tiny",
  "task benches*": "任务基准*",
  "product metrics*": "产品指标*",
  "0.6B / 4B / 8B family — the leading open-weight story in 2026 for multilingual self-host (GPU). Start with 4B when quality matters.": "0.6B / 4B / 8B 家族 —— 2026 多语言 GPU 自建开源主线。质量优先从 4B 起。",
  "Open-weight rerankers from BAAI. Still the best CPU-friendly default (v2-m3). Pair with Qwen3 when you have GPU headroom.": "智源开源权重。仍是 CPU 友好默认（v2-m3）。有 GPU 余量时与 Qwen3 对比。",
  "v3 listwise long-context flagship; v1-tiny still powers the browser demo. Open weights + hosted API.": "v3 listwise 长上下文旗舰；v1-tiny 仍驱动 Demo。开源 + 托管 API。",
  "2026 open SOTA candidate — start at 4B": "2026 开源 SOTA 候选 —— 从 4B 起步",
  "0.6B / 4B / 8B — pick size vs latency on your GPU": "0.6B / 4B / 8B —— 按 GPU 在体量与延迟间取舍",
  "Strong multilingual + long-context reports (MTEB-R)": "多语言 + 长上下文（MTEB-R 报道）",
  "Apache 2.0 family; verify on your labelled set": "Apache 2.0 家族；用自有标注验证",
  "Best free self-host when GPU is limited": "GPU 有限时的最佳免费自建",
  "v3 listwise + browser tiny": "v3 listwise + 浏览器 tiny",
  "v3 listwise long-context for production ranking": "v3 listwise 长上下文，适合生产排序",
  "v1-tiny still runs in the browser (our demo)": "v1-tiny 仍可在浏览器跑（本站 Demo）",
  "Free tier; open weights + hosted API": "免费档；开源权重 + 托管 API",
  "<strong>Last verified:</strong> June 2026 (refreshed for Qwen3 / Jina v3) · <strong>Next review:</strong> Oct 2026. Columns marked <strong>*</strong> use MTEB-R, vendor, or task-specific protocols — <em>not</em> the same classic BEIR 18-dataset avg as bge/Cohere/mxbai rows. <strong>†</strong> Pricing lags vendor pages. Demo-capable models only: mxbai xsmall, Jina tiny, ms-marco MiniLM.": "<strong>最近核验：</strong>2026 年 6 月（为 Qwen3 / Jina v3 刷新）· <strong>下次复核：</strong>2026 年 10 月。标 <strong>*</strong> 的列为 MTEB-R / 厂商 / 任务协议 —— <em>并非</em> bge/Cohere/mxbai 行的经典 BEIR 18 均值。<strong>†</strong> 价格可能滞后。可进 Demo：mxbai xsmall、Jina tiny、ms-marco MiniLM。",

  "Model": "模型",
  "Architecture": "架构",
  "Type": "类型",
  "Cross-encoder": "Cross-encoder",
  "Late-interaction": "Late-interaction",
  "Instruction": "Instruction",
  "Emerging": "新兴",
  "Best for": "最适合",
  "Languages": "语言",
  "Typ. latency <span class=\"th-hint\">50 docs</span>": "典型延迟 <span class=\"th-hint\">50 条文档</span>",
  "Pricing": "价格",
  "Self-hosted, free, multilingual": "自建部署、免费、多语言",
  "Best multilingual quality, mature API": "最佳多语言质量、成熟 API",
  "Open weights + API + tiny browser model": "开源权重 + API + 浏览器微型模型",
  "High retrieval precision, domain-specific": "高检索精度、面向特定领域",
  "100+ langs": "100+ 种语言",
  "Multilingual": "多语言",
  "Free (self-host)": "免费（自建）",
  "Free tier + pay-as-you-go": "免费额度 + 按量付费",

  "<strong>Last verified:</strong> June 2026 · <strong>Next review:</strong> Sep 2026. <strong>BEIR NDCG@10</strong> for mature rows is an approximate average across the 18-dataset suite — a rough guide, not a leaderboard. <strong>Emerging rows</strong> (Qwen3, Contextual, ColBERT) use ≈ / n/a because public scores are not aligned to the same protocol. <strong>Pricing</strong> and <strong>latency</strong> lag vendor pages; re-check before production decisions.": "<strong>最近核验：</strong>2026 年 6 月 · <strong>下次复核：</strong>2026 年 9 月。成熟行的 <strong>BEIR NDCG@10</strong> 为 18 数据集近似均值 —— 粗略参考，非排行榜。<strong>新兴行</strong>（Qwen3、Contextual、ColBERT）用 ≈ / n/a，因公开分数协议不统一。<strong>价格</strong>与<strong>延迟</strong>可能滞后厂商页，上线前请复核。",
  "Classic baseline; default in our demo": "经典基线；本站 Demo 默认",
  "2026 multilingual open reranker; Qwen ecosystem": "2026 多语言开源 reranker；Qwen 生态",
  "Instruction-following rerank for task-shaped queries": "面向任务型查询的指令跟随 rerank",
  "Token-level MaxSim; stage-1.5 not full rerank": "Token 级 MaxSim；1.5 阶段而非完整 rerank",
  "Contact vendor": "联系厂商",
  "GPU recommended": "建议 GPU",
  "Fast rescore @ scale": "大规模快速重打分",
  "≈ / unaligned": "≈ / 未对齐",
  "n/a": "不适用",
  "Late-interaction (ColBERT)": "Late-interaction（ColBERT）",
  "When ColBERTv2 beats bi-encoders and when you still need a cross-encoder — decision guide for 2026 stacks.": "ColBERTv2 何时胜过 bi-encoder、何时仍要 cross-encoder —— 2026 栈决策指南。",
  "Instruction-following rerank": "指令跟随 rerank",
  "When task instructions change relevance — Contextual AI-style rerankers vs plain cross-encoders.": "任务指令如何改变相关性 —— Contextual AI 类 vs 经典 cross-encoder。",

  "Open-weight rerankers from BAAI. A strong English baseline (bge-reranker-base) and excellent multilingual models (bge-reranker-v2-m3). The default choice when you want to self-host for free.": "智源（BAAI）的开源权重重排序器。既有强力的英文基线（bge-reranker-base），也有出色的多语言模型（bge-reranker-v2-m3）。想免费自建时的默认选择。",
  "The most mature hosted rerank API, with consistent multilingual quality, a generous free tier and SDK support across Python, Node, Java and Go.": "最成熟的托管重排序 API，多语言质量稳定，免费额度慷慨，并提供 Python、Node、Java、Go 的 SDK。",
  "Unique in offering both a hosted API and open weights — including a tiny model small enough to run in the browser (which powers our demo).": "独特之处在于同时提供托管 API 和开源权重 —— 包含一个小到能在浏览器里运行的微型模型（正是它驱动了我们的 Demo）。",
  "Voyage AI's rerankers are optimised specifically for retrieval precision and offer domain-tuned variants for code and finance.": "Voyage AI 的重排序器专门为检索精度优化，并为代码和金融提供领域调优的变体。",

  "Demo": "试用",
  "How to choose": "如何选择",
  "Best free self-hosted option": "最佳免费自建方案",
  "Zero per-call cost — runs on your own infra": "零按次成本 —— 跑在你自己的基础设施上",
  "Strong multilingual quality (v2-m3 covers 100+ languages)": "强多语言质量（v2-m3 覆盖 100+ 种语言）",
  "Drop-in with <code>sentence-transformers</code>, LangChain, LlamaIndex": "与 <code>sentence-transformers</code>、LangChain、LlamaIndex 即插即用",
  "Easiest hosted API, top multilingual quality": "最简单的托管 API，顶级多语言质量",
  "Official SDK for Python, Node, Java, Go — one-liner integration": "Python、Node、Java、Go 官方 SDK —— 一行代码接入",
  "Consistent multilingual quality across 100+ languages": "100+ 语言的稳定多语言质量",
  "Generous free tier; mature, production-proven API": "慷慨的免费额度；成熟、久经生产验证的 API",
  "Maximum flexibility — API, self-host, or browser": "最大灵活性 —— API、自建或浏览器随你选",
  "Choose hosted API <em>or</em> open weights — same model family": "选择托管 API <em>或</em>开源权重 —— 同一模型家族",
  "Tiny variant runs in the browser (no server needed)": "微型变体可在浏览器里运行（无需服务器）",
  "Free tier, no credit card required to start": "有免费额度，无需信用卡即可开始",
  "Top retrieval precision, domain-specific variants": "顶级检索精度，领域专用变体",
  "Tuned specifically for retrieval quality, not just classification": "专门为检索质量调优，而非仅面向分类任务",
  "Domain-specific models for code search and finance": "面向代码搜索和金融的领域专属模型",
  "Lowest per-1k-doc price among the hosted APIs": "托管 API 中按千条计费最低价",
  "Apache 2.0 open weights, browser-runnable xsmall": "Apache 2.0 开源权重，浏览器可运行的 xsmall",
  "Apache 2.0 open weights; v2 adds 100+ languages": "Apache 2.0 开源权重；v2 新增 100+ 种语言支持",
  "Apache 2.0 rerankers from mixedbread-ai. v1 (DeBERTa-v3) still has the browser-sized xsmall powering our demo; v2 (Qwen2.5-based) adds 100+ languages.":
    "mixedbread-ai 出品的 Apache 2.0 重排序器。v1（DeBERTa-v3）体积最小的 xsmall 仍驱动本站 Demo；v2（基于 Qwen2.5）新增 100+ 种语言支持。",
  "Permissive Apache 2.0 licence — use commercially without restrictions": "宽松的 Apache 2.0 协议 —— 可商用、无限制",
  "xsmall variant runs in the browser (powers our live demo)": "xsmall 变体可在浏览器中运行（驱动本站实时 Demo）",
  "v1 xsmall variant runs in the browser (powers our live demo)": "v1 的 xsmall 变体可在浏览器中运行（驱动本站实时 Demo）",
  "v2 (base/large) is multilingual, including Chinese — v1 was English-only": "v2（base/large）支持多语言，包括中文 —— v1 仅支持英文",
  "Highest BEIR score in this table at the large size": "大参数版本在本表中 BEIR 分数最高",
  "Open weights + browser-runnable xsmall": "开源权重 + 可在浏览器运行的 xsmall",
  "English": "英文",

  "Try a cross-encoder live": "实时体验一个 cross-encoder",
  "See how any of these models would reorder your retrieval results — demo runs in your browser.": "看看这些模型会如何重排你的检索结果 —— Demo 在你的浏览器里运行。",
  "Open the demo →": "打开 Demo →",

  // Oct 2026: jina-reranker-v3.5, licences
  "Weights: non-commercial":
    "权重：仅限非商用",
  "Jina's 2026 flagship; drop-in for v3, 1.22–1.56× faster":
    "Jina 2026 旗舰；可直接替换 v3，速度快 1.22–1.56 倍",
  "0.6B listwise; 64 docs in one 131K ctx; superseded by v3.5":
    "0.6B listwise；131K 上下文内 64 篇文档；已被 v3.5 取代",
  "Jina Reranker v3.5":
    "Jina Reranker v3.5",
  "0.6B listwise model at {{fact:jina-reranker-v3.5.beir}} BEIR in Jina's own test, just ahead of Qwen3-Reranker-4B's {{fact:qwen3-reranker-4b.beir_jina_2026}} there — though the 4B still leads on multilingual and legal/medical retrieval. Self-hosting the weights commercially needs a licence. v1-tiny (Apache 2.0) still powers our demo.":
    "0.6B 的 listwise 模型，在 Jina 自己的测试里 BEIR 为 {{fact:jina-reranker-v3.5.beir}}，略高于同一测试中 Qwen3-Reranker-4B 的 {{fact:qwen3-reranker-4b.beir_jina_2026}} —— 不过在多语言和法律 / 医疗检索上仍是 4B 领先。商用自建部署需要另购许可。v1-tiny（Apache 2.0）仍在驱动我们的 Demo。",
  "Jina reports {{fact:jina-reranker-v3.5.beir}} mean BEIR nDCG@10 for its 0.6B model on its top-100 candidate sets":
    "Jina 自测中，这款 0.6B 模型对每个查询的前 100 个候选重排序，BEIR 平均 nDCG@10 为 {{fact:jina-reranker-v3.5.beir}}",
  "Listwise: the query and all candidates share one 131K-token context":
    "Listwise：query 和全部候选文档共享同一个 131K token 上下文",
  "Weights are CC BY-NC 4.0: use the API, or license them for commercial self-hosting":
    "权重采用 CC BY-NC 4.0：商用请走 API，或购买许可后自建部署",

  // Oct 2026: jina-reranker-v3.5, licences
  "Voyage’s current flagship; 32k ctx":
    "Voyage 当前旗舰；32k 上下文",
  "Faster, cheaper current tier; 32k ctx":
    "当前更快、更便宜的一档；32k 上下文",
  "Older; the one documented for instructions; 32k ctx":
    "旧版；官方文档写明支持指令的就是它；32k 上下文",
  "Older cheaper tier; 32k ctx":
    "旧版的便宜一档；32k 上下文",
  "Voyage rerank-3":
    "Voyage rerank-3",
  "Per token":
    "按 token 计费",
  "rerank-3 and -lite are Voyage’s current rerankers: 32k context, priced per token, with 200M free tokens each. They keep rerank-2.5’s natural-language instructions, with the biggest gains on long documents and code in Voyage’s own tests.":
    "rerank-3 和 -lite 是 Voyage 当前的重排序模型：32k 上下文，按 token 计费，各送 2 亿免费 token。它们保留了 rerank-2.5 的自然语言指令能力；在 Voyage 自己的测试中，长文档和代码检索提升最大。",
  "Per-token pricing that tracks what you send":
    "按 token 计费，发多少算多少",
  "rerank-3 for accuracy, rerank-3-lite for latency — ${{fact:voyage-rerank-3.price_per_m_tokens}} and ${{fact:voyage-rerank-3-lite.price_per_m_tokens}} per 1M tokens":
    "追求准确用 rerank-3，追求速度用 rerank-3-lite —— 每百万 token 分别 ${{fact:voyage-rerank-3.price_per_m_tokens}} 和 ${{fact:voyage-rerank-3-lite.price_per_m_tokens}}",
  "200M free tokens per account on each; 32k context":
    "每个账号各送 2 亿免费 token；32k 上下文",
  "Need the 33% Batch API discount? Voyage document it for the older rerank-2.5 only":
    "需要 Batch API 的 33% 折扣？Voyage 目前只为旧版 rerank-2.5 写明了这一项",
  "Pro for precision, Fast for throughput — ${{fact:cohere-rerank-4-pro.price_per_search}} vs ${{fact:cohere-rerank-4-fast.price_per_search}} a search":
    "Pro 重精度，Fast 重吞吐 —— 每次检索 ${{fact:cohere-rerank-4-pro.price_per_search}} 对 ${{fact:cohere-rerank-4-fast.price_per_search}}",
  "Pro and Fast variants, 32k context, 100+ languages. Billed per search: one query plus up to 100 documents, each counted once per {{fact:cohere-rerank.billing_chunk_tokens}} tokens.":
    "Pro 与 Fast 两个版本，32k 上下文，100+ 种语言。按检索次数计费：一个 query 加最多 100 篇文档，每篇按每 {{fact:cohere-rerank.billing_chunk_tokens}} token 计一次。",

  // Oct 2026: jina-reranker-v3.5, licences
  "Best English score of the three; instruction-aware (GPU)":
    "三者中英文得分最高；支持指令（需 GPU）",
  "Largest Qwen3 — leads on Chinese, multilingual, long-document and code; 4B edges it on English":
    "最大的 Qwen3 —— 中文、多语言、长文档和代码上领先；英文上 4B 略胜",
  "149M, 8K context; also runs in transformers.js":
    "1.49 亿参数、8K 上下文；也能在 transformers.js 里运行",
  "1.2B, 8K context; licensed for commercial use":
    "12 亿参数、8K 上下文；许可允许商用",
  "Multilingual (26 langs evaluated)":
    "多语言（评测覆盖 26 种语言）",
  "Instruction-following; 1B / 2B / 6B":
    "指令跟随；1B / 2B / 6B 三种尺寸",
  "100+ langs · 32K ctx":
    "100+ 种语言 · 32K 上下文",
  "Free (non-commercial self-host)":
    "免费（仅限非商用自建）",

  // Oct 2026: jina-reranker-v3.5, licences
  "0.6B / 4B / 8B, 32K context, Apache 2.0. Start at 4B — in Qwen's own tests it beats the 8B on English and on instruction-following, and trails it by at most 1.5 points elsewhere.":
    "0.6B / 4B / 8B 三种尺寸，32K 上下文，Apache 2.0。建议从 4B 开始 —— 在 Qwen 自己的测试里，它在英文和指令跟随上胜过 8B，其余项目最多落后 1.5 分。",
  "4B is the sweet spot — the 8B is twice the size for at most 1.5 points, and only outside English":
    "4B 最划算 —— 8B 体量翻倍，最多只多 1.5 分，而且只在英文以外的项目上",

  // Oct 2026: jina-reranker-v3.5, licences
  "~{{fact:jina-reranker-v1-tiny-en.browser_ms_10}} ms per 10 passages (browser)":
    "浏览器中每 10 段约 {{fact:jina-reranker-v1-tiny-en.browser_ms_10}} ms",
  "~{{fact:ms-marco-minilm-l6-v2.browser_ms_10}} ms per 10 passages (browser)":
    "浏览器中每 10 段约 {{fact:ms-marco-minilm-l6-v2.browser_ms_10}} ms",
  "Classic baseline; smallest of the three demo models (23M)":
    "经典基线；三个 Demo 模型中最小的（2300 万参数）",

  // Nov 2026: bce-reranker-base_v1 in the table, and Jina's API rate verified
  "<a href=\"https://huggingface.co/maidalun1020/bce-reranker-base_v1\" rel=\"noopener noreferrer\">bce-reranker-base_v1</a>":
    "<a href=\"https://huggingface.co/maidalun1020/bce-reranker-base_v1\" rel=\"noopener noreferrer\">bce-reranker-base_v1</a>",
  "NetEase Youdao’s Chinese-first XLM-R ({{fact:bce-reranker-base_v1.params}}); {{fact:bce-reranker-base_v1.max_pair_tokens}}-token pairs, with longer passages handled by its own library; scores are absolute, so {{fact:bce-reranker-base_v1.filter_threshold}} works as a cut-off":
    "网易有道面向中文的 XLM-R 模型（{{fact:bce-reranker-base_v1.params}}）；每对 query 加文档 {{fact:bce-reranker-base_v1.max_pair_tokens}} token，更长的段落交给它自己的库处理；分数是绝对值，可以拿 {{fact:bce-reranker-base_v1.filter_threshold}} 当过滤阈值",
  "zh, en, ja, ko · cross-lingual":
    "中、英、日、韩 · 支持跨语种",
  "Rerank-12 {{fact:bce-reranker-base_v1.rerank12_avg}}":
    "Rerank-12 {{fact:bce-reranker-base_v1.rerank12_avg}}",
  "Free trial tokens, then ${{fact:jina-reranker-v3.5.api_usd_per_m}}/M tokens†":
    "送试用 token，之后 ${{fact:jina-reranker-v3.5.api_usd_per_m}}/M token†",
}};

window.I18N_PAGE = { zh: {
  "The 1B BF16 model card documents Transformers and Sentence Transformers inference and vLLM serving with CUDA. The <a href=\"https://docs.nvidia.com/nim/nemo-retriever/text-reranking/latest/support-matrix.html\" rel=\"noopener noreferrer\">NVIDIA support matrix</a> lists 1B BF16 as the default checkpoint. For 1B NVFP4, 8B NVFP4 or 8B BF16, set <code>NIM_ENGINE_MODEL_NAME</code> to the corresponding model ID and check the hardware profile.": "1B BF16 模型卡介绍了在 CUDA 上使用 Transformers、Sentence Transformers 和 vLLM 的方法。<a href=\"https://docs.nvidia.com/nim/nemo-retriever/text-reranking/latest/support-matrix.html\" rel=\"noopener noreferrer\">NVIDIA 支持矩阵</a>将 1B BF16 列为默认权重。要使用 1B NVFP4、8B NVFP4 或 8B BF16，请将 <code>NIM_ENGINE_MODEL_NAME</code> 设为相应模型 ID，并核对硬件配置。",

  "The official <a href=\"https://huggingface.co/nvidia/Nemotron-3.5-Rerank-1B-NVFP4\" rel=\"noopener noreferrer\">1B NVFP4</a> weights use OpenMDW-1.1. For this quantized checkpoint, use vLLM on NVFP4-capable hardware such as Blackwell. For page images, NVIDIA documents structured query and document messages on <code>/classify</code> and warns that the score and rerank endpoints in its tested vLLM version can mishandle image placeholders. Use BF16 for Transformers or Sentence Transformers.": "官方 <a href=\"https://huggingface.co/nvidia/Nemotron-3.5-Rerank-1B-NVFP4\" rel=\"noopener noreferrer\">1B NVFP4</a> 权重采用 OpenMDW-1.1。此量化版本使用 vLLM，需配备 Blackwell 等支持 NVFP4 的硬件。处理页面图片时，NVIDIA 文档使用 <code>/classify</code> 接口发送结构化查询与文档消息，并提示其测试的 vLLM 版本中，score 和 rerank 接口可能无法正确处理图片占位符。使用 Transformers 或 Sentence Transformers 时请选择 BF16。",

  "Open weights + NIM · NVIDIA · <time datetime=\"2026-12-02\">Updated 2 Dec 2026</time>": "开放权重 + NIM · NVIDIA · <time datetime=\"2026-12-02\">更新于 2026 年 12 月 2 日</time>",
  "NVIDIA’s Nemotron-3.5 family now includes <strong>Nemotron-3.5-Rerank-1B-BF16</strong>, released on 30 November 2026: the name is a size class, while the model card states {{fact:nemotron-3.5-rerank-1b.params}} parameters. Like the larger 8B, it scores text, page images or both. The older llama-nemotron text and vision-language models remain separate models, with different licences and evaluation protocols.": "NVIDIA 的 Nemotron-3.5 系列新增 <strong>Nemotron-3.5-Rerank-1B-BF16</strong>，模型卡标注发布于 2026 年 11 月 30 日。名称表示体量档位，实际参数量按模型卡为 {{fact:nemotron-3.5-rerank-1b.params}}。它与较大的 8B 一样，可对文本、页面图片或两者组合打分。旧 llama-nemotron 文本与视觉语言模型仍是不同模型，许可证和评测协议也不同。",
  "Models and weight formats": "模型与权重格式",
  "New Nemotron 1B results": "新 Nemotron 1B 的结果",
  "{{fact:nemotron-3.5-rerank-1b.context_tokens}} tokens": "{{fact:nemotron-3.5-rerank-1b.context_tokens}} token",
  "These models are cross-encoders that return a raw logit per query–document pair: higher means more relevant, and it isn’t a probability. The OpenMDW licence allows commercial use; the older llama-nemotron vision-language model’s NVIDIA Open Model License does too, with the Llama 3.2 licence on top. The 500M has no Hugging Face card; it is available only as a NIM. NVIDIA also sells the 8B through Baseten, DeepInfra, FriendliAI and OpenRouter, and since NIM release 2.4 as a NIM container, <code>nemotron-rerank</code>. That NIM caps each query–passage pair at {{fact:nemotron-3.5-rerank-8b.nim_default_tokens}} tokens by default; set <code>NIM_PIPELINE_MAX_SEQ_LEN</code> to allow the model’s full {{fact:nemotron-3.5-rerank-8b.context_tokens}}. The three llama-nemotron models stay on NIM release 2.3.": "这些都是交叉编码器，对每个查询–文档对输出一个原始 logit：越高越相关，但它不是概率。OpenMDW 许可证允许商用；旧 llama-nemotron 视觉语言模型用的 NVIDIA Open Model License 也允许，另外还要遵守 Llama 3.2 许可证。500M 没有 Hugging Face 模型卡，只以 NIM 提供。NVIDIA 还通过 Baseten、DeepInfra、FriendliAI 和 OpenRouter 提供 8B；从 NIM 2.4 版起，它也有了 NIM 容器 <code>nemotron-rerank</code>。这个 NIM 默认把每个查询–段落对限制在 {{fact:nemotron-3.5-rerank-8b.nim_default_tokens}} token，设置 <code>NIM_PIPELINE_MAX_SEQ_LEN</code> 才能用满模型的 {{fact:nemotron-3.5-rerank-8b.context_tokens}}。三个 llama-nemotron 模型仍留在 NIM 2.3 版。",
  "Nemotron-3.5-Rerank-1B: publisher results": "Nemotron-3.5-Rerank-1B：厂商自测结果",
  "The 1B card reports {{fact:nemotron-3.5-rerank-1b.text_languages}} text-evaluation languages and {{fact:nemotron-3.5-rerank-1b.image_languages}} image-evaluation languages, including Chinese. These are evaluation sets, not a guarantee of equal quality in every supported language. Outputs are raw relevance logits, not probabilities.": "1B 模型卡报告了 {{fact:nemotron-3.5-rerank-1b.text_languages}} 种语言的文本评测和 {{fact:nemotron-3.5-rerank-1b.image_languages}} 种语言的图片评测，包含中文。这表示评测覆盖范围，不保证每种支持语言的质量相同。输出是原始相关性 logit，不是概率。",
  "NVIDIA’s own model-card run: nDCG@10 on a 0–100 scale, reranking the top {{fact:nemotron-3.5-rerank-1b.candidate_k}} from Nemotron-3.5-Embed-1B-BF16. The 1B image longest edge is {{fact:nemotron-3.5-rerank-1b.image_edge}} pixels. ViDoRe V3 input modes are separate results; MIRACL-VISION here is image input. These are not BEIR averages or directly comparable to a result from another candidate pool. Source: <a href=\"https://huggingface.co/nvidia/Nemotron-3.5-Rerank-1B-BF16\" rel=\"noopener noreferrer\">original 1B model card</a>.": "NVIDIA 模型卡自测：nDCG@10，采用 0–100 刻度，对 Nemotron-3.5-Embed-1B-BF16 的前 {{fact:nemotron-3.5-rerank-1b.candidate_k}} 个候选重排。1B 图片长边为 {{fact:nemotron-3.5-rerank-1b.image_edge}} 像素。ViDoRe V3 的各输入方式是不同结果；此处 MIRACL-VISION 使用图片输入。这些不是 BEIR 均分，也不能与不同候选池的结果直接比较。来源：<a href=\"https://huggingface.co/nvidia/Nemotron-3.5-Rerank-1B-BF16\" rel=\"noopener noreferrer\">1B 原始模型卡</a>。",
  "The new 1B card documents Transformers and Sentence Transformers inference and vLLM serving. Its example uses CUDA and custom model code; check the original setup before running it. We have not run a latency or memory benchmark for it. Availability as weights does not establish a hosted API price or NIM support for this new checkpoint.": "新 1B 模型卡提供 Transformers、Sentence Transformers 推理及 vLLM 服务示例。示例使用 CUDA 和自定义模型代码，运行前请核对原始配置。本站未对它做延迟或显存测试。权重可用不代表已有托管 API 报价，也不能据此推断该新检查点支持 NIM。",
  "NVIDIA also released <a href=\"https://huggingface.co/nvidia/Nemotron-3.5-Rerank-8B-NVFP4\" rel=\"noopener noreferrer\">Nemotron-3.5-Rerank-8B-NVFP4</a> on 30 November: an official compressed-tensors quantization of the existing 8B BF16 model, under OpenMDW-1.1. Its card specifies Blackwell hardware and vLLM. Treat it as a weight-format option, not another independent model or a promise of unchanged quality, memory use or speed.": "NVIDIA 同时于 11 月 30 日发布 <a href=\"https://huggingface.co/nvidia/Nemotron-3.5-Rerank-8B-NVFP4\" rel=\"noopener noreferrer\">Nemotron-3.5-Rerank-8B-NVFP4</a>：这是现有 8B BF16 模型的官方 compressed-tensors 量化版本，采用 OpenMDW-1.1。模型卡指定 Blackwell 硬件和 vLLM。它是权重格式选项，不另计为独立新模型，也不保证质量、显存或速度保持不变。",
  "<strong>Yes:</strong> you rerank PDF pages, slides or scans with a commercial-use licence. Compare the new Nemotron-3.5 1B and larger 8B on your own pages and GPU budget; the older llama-nemotron vision-language model is another distinct option.": "<strong>适合：</strong>需要可商用许可证，对 PDF 页面、幻灯片或扫描件重排。在自己的页面与 GPU 预算上比较新 Nemotron-3.5 1B 和较大的 8B；旧 llama-nemotron 视觉语言模型是另一款独立选项。",
  "_title": "NVIDIA Nemotron 重排序：Nemotron-3.5 1B、8B 与 llama-nemotron | reranker.uk",
  "_desc": "NVIDIA Nemotron-3.5 1B 与 8B 文本及页面图片重排序、官方 8B NVFP4 权重及旧 llama-nemotron。许可证、厂商评测协议、部署方式和限制。",

  "<a href=\"/\">Home</a><span>/</span><a href=\"/models/\">Models</a><span>/</span>NVIDIA Nemotron rerankers":
    "<a href=\"/\">首页</a><span>/</span><a href=\"/models/\">模型</a><span>/</span>NVIDIA Nemotron 重排序模型",
  "NVIDIA Nemotron rerankers":
    "NVIDIA Nemotron 重排序模型",
  "Open weights + NIM · NVIDIA · <time datetime=\"2026-11-01\">Updated 1 Nov 2026</time>":
    "开放权重 + NIM · NVIDIA · <time datetime=\"2026-11-01\">更新于 2026 年 11 月 1 日</time>",
  "Commercial use":
    "可商用",
  "Text and page images":
    "文本和页面图片",
  "GPU required":
    "需要 GPU",
  "NVIDIA offers four rerankers for commercial use, three of them as open weights. The newest, <strong>Nemotron-3.5-Rerank-8B</strong> (20 October 2026), scores text, page images or both with one {{fact:nemotron-3.5-rerank-8b.params}}-parameter model and a {{fact:nemotron-3.5-rerank-8b.context_tokens}}-token context. The older <strong>llama-nemotron</strong> family is much smaller: a 1.7B vision-language reranker and 1B and 500M text rerankers, all three served as NVIDIA NIM containers.":
    "NVIDIA 提供四个可商用的重排序模型，其中三个公开权重。最新的 <strong>Nemotron-3.5-Rerank-8B</strong>（2026 年 10 月 20 日）用一个 {{fact:nemotron-3.5-rerank-8b.params}} 参数的模型给文本、页面图片或两者一起打分，上下文 {{fact:nemotron-3.5-rerank-8b.context_tokens}} token。更早的 <strong>llama-nemotron</strong> 系列小得多：一个 1.7B 的视觉语言重排序模型，以及 1B 和 500M 两个文本重排序模型，三者都以 NVIDIA NIM 容器提供。",
  "On this page":
    "本页目录",
  "<a href=\"#models\">The four models</a>":
    "<a href=\"#models\">四个模型</a>",
  "<a href=\"#scores\">Scores, and whose they are</a>":
    "<a href=\"#scores\">分数，以及是谁测的</a>",
  "<a href=\"#usage\">Quick start</a>":
    "<a href=\"#usage\">快速上手</a>",
  "<a href=\"#when\">When to pick NVIDIA</a>":
    "<a href=\"#when\">什么时候选 NVIDIA</a>",
  "<a href=\"#pros-cons\">Pros and cons</a>":
    "<a href=\"#pros-cons\">优缺点</a>",
  "The four models":
    "四个模型",
  "Model":
    "模型",
  "Size":
    "规模",
  "Input":
    "输入",
  "Context":
    "上下文",
  "Licence":
    "许可证",
  "{{fact:nemotron-3.5-rerank-8b.params}}, on Ministral-3-8B":
    "{{fact:nemotron-3.5-rerank-8b.params}}，基于 Ministral-3-8B",
  "Text, page image, or both":
    "文本、页面图片，或两者一起",
  "{{fact:nemotron-3.5-rerank-8b.context_tokens}} tokens":
    "{{fact:nemotron-3.5-rerank-8b.context_tokens}} token",
  "About {{fact:llama-nemotron-rerank-vl-1b-v2.params}}, on Llama 3.2 1B with a SigLIP 2 vision encoder":
    "约 {{fact:llama-nemotron-rerank-vl-1b-v2.params}}，基于 Llama 3.2 1B 加 SigLIP 2 视觉编码器",
  "{{fact:llama-nemotron-rerank-vl-1b-v2.nim_max_tokens}} tokens in NIM":
    "NIM 中 {{fact:llama-nemotron-rerank-vl-1b-v2.nim_max_tokens}} token",
  "NVIDIA Open Model License":
    "NVIDIA Open Model License",
  "1B, on Llama 3.2 1B":
    "1B，基于 Llama 3.2 1B",
  "Text, {{fact:llama-nemotron-rerank-1b-v2.languages}} languages evaluated":
    "文本，评测过 {{fact:llama-nemotron-rerank-1b-v2.languages}} 种语言",
  "{{fact:llama-nemotron-rerank-1b-v2.max_tokens}} tokens":
    "{{fact:llama-nemotron-rerank-1b-v2.max_tokens}} token",
  "Text":
    "文本",
  "{{fact:llama-nemotron-rerank-1b-v2.max_tokens}} tokens in NIM":
    "NIM 中 {{fact:llama-nemotron-rerank-1b-v2.max_tokens}} token",
  "NIM only; no Hugging Face card":
    "仅 NIM；没有 Hugging Face 模型卡",
  "All four are cross-encoders that return a raw logit per query–document pair: higher means more relevant, and it isn’t a probability. The OpenMDW licence allows commercial use; the older llama-nemotron vision-language model’s NVIDIA Open Model License does too, with the Llama 3.2 licence on top. The 500M has no Hugging Face card; it is available only as a NIM. NVIDIA also sells the 8B through Baseten, DeepInfra, FriendliAI and OpenRouter, and since NIM release 2.4 as a NIM container, <code>nemotron-rerank</code>. That NIM caps each query–passage pair at {{fact:nemotron-3.5-rerank-8b.nim_default_tokens}} tokens by default; set <code>NIM_PIPELINE_MAX_SEQ_LEN</code> to allow the model’s full {{fact:nemotron-3.5-rerank-8b.context_tokens}}. The three llama-nemotron models stay on NIM release 2.3.":
    "四个都是交叉编码器，对每个查询–文档对输出一个原始 logit：越高越相关，但它不是概率。OpenMDW 许可证允许商用；旧 llama-nemotron 视觉语言模型用的 NVIDIA Open Model License 也允许，另外还要遵守 Llama 3.2 许可证。500M 没有 Hugging Face 模型卡，只以 NIM 提供。NVIDIA 还通过 Baseten、DeepInfra、FriendliAI 和 OpenRouter 提供 8B；从 NIM 2.4 版起，它也有了 NIM 容器 <code>nemotron-rerank</code>。这个 NIM 默认把每个查询–段落对限制在 {{fact:nemotron-3.5-rerank-8b.nim_default_tokens}} token，设置 <code>NIM_PIPELINE_MAX_SEQ_LEN</code> 才能用满模型的 {{fact:nemotron-3.5-rerank-8b.context_tokens}}。三个 llama-nemotron 模型仍留在 NIM 2.3 版。",
  "Scores, and whose they are":
    "分数，以及是谁测的",
  "ViDoRe V3, page image":
    "ViDoRe V3，页面图片",
  "ViDoRe V3, text":
    "ViDoRe V3，文本",
  "ViDoRe V3, image + text":
    "ViDoRe V3，图片 + 文本",
  "First stage only (Nemotron-3.5-Embed-1B)":
    "只用第一阶段（Nemotron-3.5-Embed-1B）",
  "NVIDIA’s own run, from the model card: NDCG@10, with both rerankers reordering the top 50 candidates from NVIDIA’s Nemotron-3.5-Embed-1B. MIRACL-VISION is page images in 18 languages. NVIDIA’s blog also reports the new ViDoRe v3.1 reranking leaderboard, a different setup, where the 8B scores {{fact:nemotron-3.5-rerank-8b.vidore_v31_leaderboard}} on image-and-text inputs against Qwen3-VL-Reranker-8B’s {{fact:nvidia-rerank-run.qwen3_vl_8b_vidore_v31_leaderboard}}.":
    "NVIDIA 自己的测试，取自模型卡：NDCG@10，两个重排序模型都对 NVIDIA 的 Nemotron-3.5-Embed-1B 召回的前 50 条重新排序。MIRACL-VISION 是 18 种语言的页面图片。NVIDIA 的博客还给出了新的 ViDoRe v3.1 重排序排行榜（另一套设置）：图片加文本输入时，8B 得 {{fact:nemotron-3.5-rerank-8b.vidore_v31_leaderboard}}，Qwen3-VL-Reranker-8B 得 {{fact:nvidia-rerank-run.qwen3_vl_8b_vidore_v31_leaderboard}}。",
  "The lead over Qwen3-VL-Reranker-8B is one to two points on ViDoRe V3 and nearly four on the multilingual MIRACL-VISION. Put the Qwen figure next to the others before reading much into it: Qwen’s own card gives the same model {{fact:qwen3-vl-reranker-8b.vidore_v3}} on ViDoRe V3, and LightOn’s run {{fact:lighton-run.qwen3_vl_8b_vidore_v3}}, each with a different first stage and settings (see the <a href=\"/models/qwen3-vl-reranker.html\">Qwen3-VL-Reranker page</a>). What the table shows clearly is the gain over the first stage: about nine points on ViDoRe V3 and ten on MIRACL-VISION.":
    "相比 Qwen3-VL-Reranker-8B，它在 ViDoRe V3 上领先一到两分，在多语言的 MIRACL-VISION 上领先近四分。不过先把 Qwen 的数字和其他来源放在一起看：Qwen 自己的模型卡给同一个模型的 ViDoRe V3 是 {{fact:qwen3-vl-reranker-8b.vidore_v3}}，LightOn 测的是 {{fact:lighton-run.qwen3_vl_8b_vidore_v3}}，各自的第一阶段和设置都不同（见 <a href=\"/models/qwen3-vl-reranker.html\">Qwen3-VL-Reranker 页面</a>）。这张表最清楚的是相对第一阶段的提升：ViDoRe V3 上约九分，MIRACL-VISION 上约十分。",
  "Page image":
    "页面图片",
  "Image + text":
    "图片 + 文本",
  "First stage only (llama-nemotron-embed-vl-1b-v2)":
    "只用第一阶段（llama-nemotron-embed-vl-1b-v2）",
  "NVIDIA’s own run, from the model card: average Recall@5 over ViDoRe V1, V2 and V3 and two NVIDIA datasets (DigitalCorpora-10k and Earnings V2), reranking the candidates from llama-nemotron-embed-vl-1b-v2. NVIDIA ran jina-reranker-m0 on text and images only, as it doesn’t take both together.":
    "NVIDIA 自己的测试，取自模型卡：在 ViDoRe V1、V2、V3 和两个 NVIDIA 数据集（DigitalCorpora-10k 和 Earnings V2）上的平均 Recall@5，对 llama-nemotron-embed-vl-1b-v2 召回的候选重新排序。NVIDIA 只用文本和图片分别测了 jina-reranker-m0，因为它不能同时接收两者。",
  "On page images alone, jina-reranker-m0 scores higher, but its weights are non-commercial; the NVIDIA model’s advantage is the licence and the combined image-and-text input.":
    "只看页面图片时 jina-reranker-m0 分数更高，但它的权重不可商用；NVIDIA 这个模型的优势在于许可证，以及能同时接收图片和文本。",
  "NVIDIA report this one only as part of their own embed-and-rerank pipeline, with Recall@5 rather than NDCG. Reranking llama-nemotron-embed-1b-v2’s candidates lifts the average over NQ, HotpotQA, FiQA and TechQA from {{fact:llama-nemotron-rerank-1b-v2.embed_only_recall5}}% to {{fact:llama-nemotron-rerank-1b-v2.pipeline_recall5}}%. The same pipeline reaches {{fact:llama-nemotron-rerank-1b-v2.miracl_recall5}}% on NVIDIA’s subsampled multilingual MIRACL and {{fact:llama-nemotron-rerank-1b-v2.mlqa_recall5}}% on cross-lingual MLQA. None of these can be compared with BEIR NDCG@10 figures, so the <a href=\"/models/\">models table</a> shows none.":
    "NVIDIA 只在自家的「向量召回 + 重排序」流程里报告这个模型，而且用的是 Recall@5 而不是 NDCG。对 llama-nemotron-embed-1b-v2 召回的候选重排后，NQ、HotpotQA、FiQA 和 TechQA 上的平均值从 {{fact:llama-nemotron-rerank-1b-v2.embed_only_recall5}}% 提到 {{fact:llama-nemotron-rerank-1b-v2.pipeline_recall5}}%。同一流程在 NVIDIA 抽样的多语言 MIRACL 上是 {{fact:llama-nemotron-rerank-1b-v2.miracl_recall5}}%，在跨语言的 MLQA 上是 {{fact:llama-nemotron-rerank-1b-v2.mlqa_recall5}}%。这些都不能和 BEIR NDCG@10 比，所以<a href=\"/models/\">模型对比表</a>里不列。",
  "Quick start":
    "快速上手",
  "Nemotron-3.5-Rerank-8B with sentence-transformers":
    "用 sentence-transformers 跑 Nemotron-3.5-Rerank-8B",
  "A document can be text, one page image, or both. The example needs Flash Attention 2 installed. NVIDIA’s card tests it with Transformers 5.20.0 and warns that Flash Attention 2 can give wrong results on image inputs in 5.17 to 5.19. It needs a CUDA GPU; NVIDIA list A100 and H100 80GB and GB200.":
    "一个文档可以是文本、一张页面图片，或两者一起。示例需要先装 Flash Attention 2。NVIDIA 的模型卡用 Transformers 5.20.0 测过，并提醒 5.17 到 5.19 版里 Flash Attention 2 处理图片输入可能出错。需要 CUDA GPU；NVIDIA 列出的是 A100、H100 80GB 和 GB200。",
  "Serving the 8B with vLLM":
    "用 vLLM 部署 8B",
  "The card serves it with <code>vllm serve --runner pooling</code> and the chat template that ships with the checkpoint, and scores each pair through the <code>/classify</code> endpoint. Don’t use <code>/score</code> or <code>/rerank</code>: NVIDIA note they can mishandle the model’s image placeholders. Each document takes at most one image.":
    "模型卡用 <code>vllm serve --runner pooling</code> 加上检查点自带的聊天模板来部署，通过 <code>/classify</code> 接口给每一对打分。不要用 <code>/score</code> 或 <code>/rerank</code>：NVIDIA 说明这两个接口可能处理错模型的图片占位符。每个文档最多一张图片。",
  "The llama-nemotron models through NIM":
    "通过 NIM 使用 llama-nemotron 模型",
  "Both open llama-nemotron models load from Hugging Face with <code>transformers</code>, and the vision-language one also with sentence-transformers’ <code>CrossEncoder</code>. For production, NVIDIA package them, and the 500M, as NIM containers (release 2.3), supported on A100, H100, B200, RTX PRO 6000 Blackwell and DGX Spark. The 1B is also callable as a hosted API on build.nvidia.com.":
    "两个公开权重的 llama-nemotron 模型都能从 Hugging Face 用 <code>transformers</code> 加载，视觉语言那个也能用 sentence-transformers 的 <code>CrossEncoder</code>。生产环境里，NVIDIA 把它们和 500M 一起打包成 NIM 容器（2.3 版），支持 A100、H100、B200、RTX PRO 6000 Blackwell 和 DGX Spark。1B 还可以在 build.nvidia.com 上作为托管 API 调用。",
  "When to pick NVIDIA":
    "什么时候选 NVIDIA",
  "<strong>Yes:</strong> you rerank PDF pages, slides or scans, possibly with their extracted text, and need a commercial licence: Nemotron-3.5-Rerank-8B if you have the GPU, llama-nemotron-rerank-vl-1b-v2 if you don’t.":
    "<strong>适合：</strong>你要重排 PDF 页面、幻灯片或扫描件（可能还带着提取出的文本），并且需要可商用的许可证：有 GPU 就用 Nemotron-3.5-Rerank-8B，没有就用 llama-nemotron-rerank-vl-1b-v2。",
  "<strong>Yes:</strong> you already run NVIDIA NIM, and want a reranker that drops into the same stack.":
    "<strong>适合：</strong>你已经在用 NVIDIA NIM，想要一个能直接放进同一套部署的重排序模型。",
  "<strong>Yes:</strong> multilingual text with a small model: the 1B text reranker covers {{fact:llama-nemotron-rerank-1b-v2.languages}} evaluated languages at {{fact:llama-nemotron-rerank-1b-v2.max_tokens}} tokens.":
    "<strong>适合：</strong>用小模型做多语言文本：1B 文本重排序模型评测过 {{fact:llama-nemotron-rerank-1b-v2.languages}} 种语言，支持 {{fact:llama-nemotron-rerank-1b-v2.max_tokens}} token。",
  "<strong>Maybe not:</strong> CPU serving, or a comparison against BEIR scores. Look at <a href=\"/models/bge-reranker.html\">bge-reranker</a> or the <a href=\"/models/gte-reranker.html\">GTE rerankers</a>.":
    "<strong>可能不适合：</strong>只能用 CPU 部署，或者需要和 BEIR 分数对比。可以看看 <a href=\"/models/bge-reranker.html\">bge-reranker</a> 或 <a href=\"/models/gte-reranker.html\">GTE 重排序模型</a>。",
  "Pros and cons":
    "优缺点",
  "Pros":
    "优点",
  "Open weights licensed for commercial use":
    "公开权重，可商用",
  "Text, page images, or both, in one model":
    "一个模型同时处理文本、页面图片或两者",
  "The 8B leads NVIDIA’s ViDoRe V3 and MIRACL-VISION comparison":
    "在 NVIDIA 的 ViDoRe V3 和 MIRACL-VISION 对比里，8B 领先",
  "NIM containers and hosted APIs for production":
    "生产环境有 NIM 容器和托管 API",
  "Cons":
    "缺点",
  "Published scores are NVIDIA’s own, mostly on its own pipelines":
    "公布的分数都是 NVIDIA 自己测的，大多用的是自家流程",
  "The 8B needs a large GPU; none run on CPU in practice":
    "8B 需要大显存 GPU；实际上没有一个适合用 CPU 跑",
  "The 8B’s vLLM serving needs NVIDIA’s exact setup":
    "8B 用 vLLM 部署要严格照 NVIDIA 的配置",
  "Too large for our in-browser demo":
    "太大，放不进本站的浏览器 Demo",
  "Choosing for page images?":
    "要给页面图片选模型？",
  "The scenario guide compares NVIDIA, Qwen3-VL-Reranker, LightOn-rerank and the hosted options for visual documents.":
    "选型指南对比了 NVIDIA、Qwen3-VL-Reranker、LightOn-rerank 和几种托管方案在视觉文档上的表现。",
  "Choose by scenario →":
    "按场景选型 →",
  "All models →":
    "全部模型 →",
  "Other models":
    "其他模型",
  "Images, screenshots and video; 2B and 8B.":
    "图片、截图和视频；2B 和 8B。",
  "Apache 2.0, text and page images, 0.8B to 4B.":
    "Apache 2.0，处理文本和页面图片，0.8B 到 4B。",
  "Jina Reranker":
    "Jina 重排序",
  "Listwise v3.5, and the multimodal m0.":
    "列表式的 v3.5，以及多模态的 m0。",
  "Self-host guide":
    "自建指南",
  "Serving and ops checklist.":
    "部署与运维清单。",
}};

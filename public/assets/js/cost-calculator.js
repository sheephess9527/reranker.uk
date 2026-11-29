/* reranker.uk — rerank cost calculator.
 *
 * Prices come from data/models.json via data-* attributes on #calc-table, so
 * the page, the table and this script can't disagree and the daily source
 * check covers all three. See the assumptions section on the page.
 *
 * Cohere Rerank 4 bills per search: one query plus up to 100 documents, where
 * any document longer than 500 tokens (query included) counts as one document
 * per 500-token chunk — that's Cohere's own pricing FAQ, and until Oct 2026
 * this script ignored it. Its prices are the last Cohere listed (the pricing
 * page dropped them on 21 Oct 2026). Voyage bills per token, with the query
 * counted once per document reranked. Google bills per query of up to 100
 * documents, and so do Amazon Bedrock's Amazon Rerank (per query) and Pinecone
 * (per request). Cohere Rerank 5, Alibaba Cloud, SiliconFlow, ZeroEntropy and
 * Contextual bill input tokens, counted here like Voyage's. Jina also bills
 * input tokens, but v3.5 is listwise: the query and every candidate go into one
 * request, so the query is counted once per query, not once per document. Each
 * is modelled as the vendor states it rather than flattened into one "cost per
 * 1k docs" figure. Yuan-priced options get their own table: converting
 * currencies would add a rate nobody checks.
 */
(function () {
  const zh = () => (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;
  const L = (en, cn) => (zh() ? cn : en);

  const table = document.getElementById("calc-table");
  const fact = (name) => {
    const v = parseFloat(String(table?.dataset[name] ?? "").replace(/,/g, ""));
    return isFinite(v) ? v : NaN;
  };
  const DOCS_PER_SEARCH = fact("docsPerSearch");
  const CHUNK_TOKENS = fact("chunkTokens");

  const OPTIONS = [
    {
      id: "cohere5-pro",
      nameEn: "Cohere Rerank 5 Pro",
      nameZh: "Cohere Rerank 5 Pro",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/cohere-rerank",
      price: fact("cohere5ProPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "cohere5-fast",
      nameEn: "Cohere Rerank 5 Fast",
      nameZh: "Cohere Rerank 5 Fast",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/cohere-rerank",
      price: fact("cohere5FastPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "cohere-pro",
      nameEn: "Cohere Rerank 4 Pro (last listed)",
      nameZh: "Cohere Rerank 4 Pro（最后公布价）",
      historical: true,
      unitEn: "per search",
      unitZh: "按次检索",
      href: "/models/cohere-rerank",
      price: fact("cohereProPerSearch"),
      cost: (w, o) => searches(w) * o.price,
      volume: (w) => fmtInt(searches(w)) + L(" searches", " 次检索"),
    },
    {
      id: "cohere-fast",
      nameEn: "Cohere Rerank 4 Fast (last listed)",
      nameZh: "Cohere Rerank 4 Fast（最后公布价）",
      historical: true,
      unitEn: "per search",
      unitZh: "按次检索",
      href: "/models/cohere-rerank",
      price: fact("cohereFastPerSearch"),
      cost: (w, o) => searches(w) * o.price,
      volume: (w) => fmtInt(searches(w)) + L(" searches", " 次检索"),
    },
    {
      id: "voyage",
      nameEn: "Voyage rerank-3",
      nameZh: "Voyage rerank-3",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/voyage-rerank",
      price: fact("voyagePerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "jina",
      nameEn: "Jina Reranker v3.5",
      nameZh: "Jina Reranker v3.5",
      unitEn: "per token (one listwise request)",
      unitZh: "按 token（每次请求整体计）",
      href: "/models/jina-reranker",
      price: fact("jinaPerM"),
      cost: (w, o) => (listwiseTokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(listwiseTokens(w)),
    },
    {
      id: "google",
      nameEn: "Google Vertex AI ranking",
      nameZh: "Google Vertex AI 排序",
      unitEn: "per query (≤100 docs)",
      unitZh: "按查询（每次 ≤100 篇）",
      href: "/models/#vertex-ai-ranking",
      price: fact("googlePerKQueries"),
      cost: (w, o) => (googleQueries(w) / 1000) * o.price,
      volume: (w) => fmtInt(googleQueries(w)) + L(" queries", " 次查询"),
    },
    {
      id: "alibaba-intl",
      nameEn: "Alibaba Cloud qwen3-rerank (international)",
      nameZh: "阿里云 qwen3-rerank（国际）",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/#alibaba-model-studio",
      price: fact("alibabaIntlPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "zeroentropy",
      nameEn: "ZeroEntropy zerank-2 (API closed)",
      nameZh: "ZeroEntropy zerank-2（API 已关停）",
      historical: true,
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/zerank",
      price: fact("zeroentropyPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "contextual-v2",
      nameEn: "Contextual AI Rerank v2",
      nameZh: "Contextual AI Rerank v2",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/#contextual-api",
      price: fact("contextualV2PerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "contextual-mini",
      nameEn: "Contextual AI Rerank v2-mini",
      nameZh: "Contextual AI Rerank v2-mini",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/#contextual-api",
      price: fact("contextualMiniPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "bedrock-amazon",
      nameEn: "Amazon Bedrock, Amazon Rerank 1.0",
      nameZh: "Amazon Bedrock：Amazon Rerank 1.0",
      unitEn: "per query (≤100 docs)",
      unitZh: "按查询（每次 ≤100 篇）",
      href: "/models/#amazon-bedrock",
      price: fact("bedrockAmazonPerKQueries"),
      cost: (w, o) => (perHundred(w, fact("bedrockDocsPerQuery")) / 1000) * o.price,
      volume: (w) => fmtInt(perHundred(w, fact("bedrockDocsPerQuery"))) + L(" queries", " 次查询"),
    },
    {
      id: "pinecone",
      nameEn: "Pinecone bge-reranker-v2-m3 / pinecone-rerank-v0 (deprecated)",
      nameZh: "Pinecone：bge-reranker-v2-m3 / pinecone-rerank-v0（已弃用）",
      unitEn: "per request (≤100 docs)",
      unitZh: "按请求（每次 ≤100 篇）",
      href: "/guides/rerank-vector-database#pinecone",
      price: fact("pineconePerKRequests"),
      cost: (w, o) => (perHundred(w, fact("pineconeDocsPerRequest")) / 1000) * o.price,
      volume: (w) => fmtInt(perHundred(w, fact("pineconeDocsPerRequest"))) + L(" requests", " 次请求"),
    },
    {
      id: "voyage-lite",
      nameEn: "Voyage rerank-3-lite",
      nameZh: "Voyage rerank-3-lite",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/voyage-rerank",
      price: fact("voyageLitePerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
  ].filter((o) => isFinite(o.price));

  const OPTIONS_CNY = [
    {
      id: "alibaba-cn",
      nameEn: "Alibaba Cloud qwen3-rerank / qwen3.7-text-rerank (Beijing)",
      nameZh: "阿里云百炼 qwen3-rerank / qwen3.7-text-rerank（北京）",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/#alibaba-model-studio",
      price: fact("alibabaCnPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "siliconflow-pro",
      nameEn: "SiliconFlow bge-reranker-v2-m3 (Pro)",
      nameZh: "硅基流动 bge-reranker-v2-m3（Pro）",
      unitEn: "per token",
      unitZh: "按 token",
      href: "/models/#siliconflow",
      price: fact("siliconflowProPerM"),
      cost: (w, o) => (tokens(w) / 1e6) * o.price,
      volume: (w) => fmtTokens(tokens(w)),
    },
    {
      id: "siliconflow-free",
      nameEn: "SiliconFlow bge-reranker-v2-m3 (free)",
      nameZh: "硅基流动 bge-reranker-v2-m3（免费）",
      unitEn: "listed free",
      unitZh: "标注免费",
      href: "/models/#siliconflow",
      price: 0,
      cost: () => 0,
      volume: (w) => fmtTokens(tokens(w)),
    },
  ].filter((o) => isFinite(o.price));

  /** Documents Cohere Rerank 4 bills per candidate: one per started 500-token chunk. */
  function cohereDocsPerCandidate(w) {
    return Math.max(1, Math.ceil((w.queryTokens + w.passageTokens) / CHUNK_TOKENS));
  }

  /** Cohere rounds up to a whole search per 100 billed documents, per query. */
  function searches(w) {
    return w.queries * Math.ceil((w.topk * cohereDocsPerCandidate(w)) / DOCS_PER_SEARCH);
  }

  /** Google: each query counts once per started 100 documents. */
  function googleQueries(w) {
    return w.queries * Math.ceil(w.topk / 100);
  }

  /** Bedrock and Pinecone bill the same way, with their own batch size. */
  function perHundred(w, batch) {
    return w.queries * Math.ceil(w.topk / batch);
  }

  /** Voyage: query tokens × documents + sum of document tokens (their formula). */
  function tokens(w) {
    return w.queries * w.topk * (w.queryTokens + w.passageTokens);
  }

  /** Jina v3.5: the query and every candidate share one listwise request, so the
   *  query is counted once per query instead of once per document. */
  function listwiseTokens(w) {
    return w.queries * (w.queryTokens + w.topk * w.passageTokens);
  }

  const els = {
    queries: document.getElementById("calc-queries"),
    topk: document.getElementById("calc-topk"),
    passage: document.getElementById("calc-passage"),
    queryTokens: document.getElementById("calc-query-tokens"),
    rows: document.getElementById("calc-rows"),
    note: document.getElementById("calc-note"),
    rowsCny: document.getElementById("calc-rows-cny"),
    noteCny: document.getElementById("calc-note-cny"),
    summary: document.getElementById("calc-summary"),
    billing: document.getElementById("calc-billing"),
  };

  const num = (el, fallback) => {
    const v = parseFloat(el?.value);
    return isFinite(v) && v >= 0 ? v : fallback;
  };

  function readWorkload() {
    return {
      queries: Math.floor(num(els.queries, 0)),
      topk: Math.max(1, Math.floor(num(els.topk, 1))),
      passageTokens: Math.max(1, num(els.passage, 1)),
      queryTokens: Math.max(1, num(els.queryTokens, 1)),
    };
  }

  const fmtInt = (n) => Math.round(n).toLocaleString(zh() ? "zh-CN" : "en-GB");

  function fmtTokens(n) {
    const unit = L(" tokens", " token");
    if (n >= 1e9) return (n / 1e9).toFixed(2) + "B" + unit;
    if (n >= 1e6) return (n / 1e6).toFixed(1) + "M" + unit;
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "K" + unit;
    return fmtInt(n) + unit;
  }

  function money(n, sym = "$") {
    if (n === 0) return sym + "0";
    if (n < 0.01) return "<" + sym + "0.01";
    if (n < 1000) return sym + n.toFixed(2);
    return sym + fmtInt(n);
  }
  const yuan = (n) => money(n, "¥");

  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /** Sorts current rates first and returns the cheapest current estimate. */
  function fillTable(tbody, options, w, fmt) {
    const priced = options.map((o) => ({ o, cost: o.cost(w, o) })).sort((a, b) =>
      Number(!!a.o.historical) - Number(!!b.o.historical) || a.cost - b.cost
    );
    const cheapest = priced.find(({ o }) => !o.historical);
    if (tbody) {
      tbody.innerHTML = priced
        .map(({ o, cost }) => {
          const best = o.id === cheapest?.o.id && w.queries > 0;
          return `<tr>
          <td><a href="${L(o.href, `/zh${o.href}`)}">${esc(L(o.nameEn, o.nameZh))}</a>${
            best ? ` <span class="pill good">${esc(L("cheapest", "最便宜"))}</span>` : ""
          }</td>
          <td>${esc(L(o.unitEn, o.unitZh))}</td>
          <td class="mono">${esc(o.volume(w))}</td>
          <td class="mono"><strong>${esc(fmt(cost))}</strong></td>
        </tr>`;
        })
        .join("");
    }
    return cheapest;
  }

  const host = document.getElementById("host-panel");
  const field = (name) => document.getElementById("host-" + name);
  const value = (name) => field(name).value;
  const amount = (name) => field(name).valueAsNumber;

  function renderHost(w) {
    if (!host) return;
    const mode = value("mode");
    const arch = value("arch");
    const indexed = arch !== "none";
    const power = mode === "buy" || value("included") === "no";
    const groups = { [mode]: true, rent: mode !== "buy", power, index: indexed, custom: arch === "custom" };
    for (const group of host.querySelectorAll("[data-group]")) {
      group.hidden = !groups[group.dataset.group];
      group.querySelector("input, select").disabled = group.hidden;
    }
    // A measured complete index replaces the optional multiplier.
    field("factor").disabled = !indexed || value("measured") !== "";
    const currency = value("currency");
    const locale = zh() ? "zh-CN" : "en-US";
    const cash = (n, digits = 2) => n.toLocaleString(locale, {
      style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits,
    });
    const show = (id, message) => { field(id).textContent = message; };
    const rows = field("rows");
    rows.replaceChildren();
    show("capacity", "");
    show("index", "");
    const invalid = (key, en, cn) => {
      field(key).setCustomValidity(L(en, cn));
    };
    invalid("load", "", "");
    invalid("downtime", "", "");
    if (power && amount("load") < amount("idle")) {
      invalid("load", "Load power must be at least idle power.", "负载功耗须大于或等于空闲功耗。");
    }
    if (indexed && amount("downtime") > amount("hours")) {
      invalid("downtime", "Lost service hours exceed powered hours.", "重建占用时数超过开机时数。");
    }

    // Storage rates may be unknown even when the raw vector size is known.
    const bad = host.querySelector("input:enabled:invalid");
    if (bad) {
      show("total", bad.labels[0].textContent + " — " + (bad.validity.customError ? bad.validationMessage : L("Enter a valid value within the field limits.", "请输入符合该字段范围的有效数值。")));
      return;
    }
    const hours = amount("hours");
    const duty = amount("util") / 100;
    const hardware = mode === "buy" ? amount("purchase") / (12 * amount("years"))
      : mode === "hour" ? hours * amount("hourly") : amount("monthly");
    const kWh = power ? hours * (amount("idle") + duty * (amount("load") - amount("idle"))) / 1000 : 0;
    const electricity = power ? kWh * amount("electric") : 0;
    let total = hardware + electricity + amount("ops");
    let complete = true;
    if (indexed) {
      const bytes = arch === "bread" ? Number(host.dataset.int4Bytes.replaceAll(",", "")) : amount("bytes");
      const raw = amount("segments") * bytes / 2 ** 30;
      const measured = value("measured") !== "";
      const size = measured ? amount("measured") : raw * amount("factor");
      const billedGiB = size * amount("copies");
      const storage = billedGiB * amount("storageRate");
      const rebuild = amount("frequency") * amount("rebuild");
      complete = Number.isFinite(storage);
      total += (complete ? storage : 0) + rebuild;
      const unknown = L("unknown", "待填写");
      const indexSize = Number.isFinite(size) ? size.toFixed(2) + " GiB" : unknown;
      show("index", [
        L("Raw vectors", "原始向量") + " " + raw.toFixed(2) + " GiB",
        (measured ? L("Measured index per copy", "实测单副本索引") : L("Estimated index per copy", "估算单副本索引")) + " " + indexSize,
        L("Storage/month", "月存储费") + " " + (complete ? cash(storage) : unknown),
        L("Rebuilds/month (cost)", "月重建费用") + " " + cash(rebuild),
      ].join(" · "));
    }
    if (!Number.isFinite(total)) {
      show("total", L("Budget exceeds numeric range.", "预算超过可计算范围。"));
      return;
    }
    const title = complete ? L("Monthly total", "月总成本") : L("Known monthly subtotal", "已知月成本小计");
    show("total", [
      title + " " + cash(total),
      L("Equipment", "设备") + " " + cash(hardware),
      L("Electricity", "电费") + " " + cash(electricity),
      L("Operations", "运维") + " " + cash(amount("ops")),
      L("Per query", "平均单次") + " " + (complete && w.queries ? cash(total / w.queries, 7) : "—"),
    ].join(" · "));
    const measuredQps = value("qps") !== "";
    const servingHours = hours - (indexed ? amount("downtime") : 0);
    const capacity = Math.floor(servingHours * 3600 * duty * amount("qps"));
    const insufficient = L("Exceeds capacity", "当前配置容量不足");
    show("capacity", measuredQps
      ? L("Estimated monthly capacity", "估算月容量") + " " + fmtInt(capacity) + (w.queries > capacity ? " · " + insufficient : "")
      : L("Capacity unverified", "容量未验证"));
    if (!complete) return;
    for (const o of currency === "USD" ? OPTIONS : OPTIONS_CNY) {
      if (o.historical) continue;
      const unit = o.cost({ ...w, queries: 1 }, o);
      let result;
      if ((o.id === "alibaba-intl" && w.passageTokens > 4000) || (o.id === "alibaba-cn" && w.passageTokens > 30000)) {
        result = L("Passage length exceeds limit", "段落长度超出限制");
      } else if (unit === 0) {
        result = total === 0 ? L("Equal at every volume", "任意查询量均持平") : L("No break-even (free API)", "免费 API，无盈亏平衡点");
      } else {
        const floor = Math.floor(total / unit);
        // Check the adjacent integer at full precision before rounding up.
        const threshold = o.cost({ ...w, queries: floor }, o) >= total ? floor : floor + 1;
        result = Number.isSafeInteger(threshold) ? fmtInt(threshold) : L("Outside numeric range", "超出计算范围");
        if (measuredQps && threshold > capacity) result += " · " + insufficient;
        if (o.id === "alibaba-cn" && w.passageTokens > 4000) result += " · qwen3.7-text-rerank";
      }
      const row = rows.insertRow();
      row.insertCell().textContent = L(o.nameEn, o.nameZh);
      row.insertCell().textContent = result;
    }
  }

  function render() {
    if (!els.rows) return;
    const w = readWorkload();
    renderHost(w);

    const cheapest = fillTable(els.rows, OPTIONS, w, money);
    if (cheapest && w.queries > 0) {
      const perQuery = cheapest.cost / w.queries;
      els.note.textContent = L(
        `Lowest estimate at current listed rates: ${cheapest.o.nameEn} at ${money(cheapest.cost)} a month — about ${money(
          perQuery
        )} per query. Free allowances and batch discounts are not applied.`,
        `按当前公开报价，估算成本最低的是 ${cheapest.o.nameZh}，每月约 ${money(cheapest.cost)}，折合每次查询约 ${money(
          perQuery
        )}。未计入免费额度与批量折扣。`
      );
    } else {
      els.note.textContent = "";
    }

    if (OPTIONS_CNY.length) {
      fillTable(els.rowsCny, OPTIONS_CNY, w, yuan);
      const cheapestPaid = OPTIONS_CNY.filter((o) => o.price > 0)
        .map((o) => ({ o, cost: o.cost(w, o) }))
        .sort((a, b) => a.cost - b.cost)[0];
      const tooLong = w.passageTokens > 4000;
      if (els.noteCny && cheapestPaid) {
        els.noteCny.textContent = L(
          `Cheapest paid option: ${cheapestPaid.o.nameEn} at ${yuan(cheapestPaid.cost)} a month. Free quotas are not applied.` +
            (tooLong ? " qwen3-rerank rejects passages over 4,000 tokens; qwen3.7-text-rerank takes up to 30,000." : ""),
          `付费方案中最便宜的是 ${cheapestPaid.o.nameZh}，每月约 ${yuan(cheapestPaid.cost)}。未计入免费额度。` +
            (tooLong ? "qwen3-rerank 遇到超过 4,000 token 的段落会直接报错；qwen3.7-text-rerank 最多可接收 30,000 token。" : "")
        );
      }
    }

    if (els.summary) {
      els.summary.textContent = L(
        `${fmtInt(w.queries)} queries × ${fmtInt(w.topk)} candidates = ${fmtInt(
          w.queries * w.topk
        )} passages scored, ${fmtTokens(tokens(w))} sent.`,
        `${fmtInt(w.queries)} 次查询 × ${fmtInt(w.topk)} 个候选 = 打分 ${fmtInt(
          w.queries * w.topk
        )} 段，共发送 ${fmtTokens(tokens(w))}。`
      );
    }

    if (els.billing) {
      const perCand = w.queryTokens + w.passageTokens;
      const docs = cohereDocsPerCandidate(w);
      const used = Math.round((perCand / (docs * CHUNK_TOKENS)) * 100);
      els.billing.textContent = L(
        `Each candidate is ${fmtInt(perCand)} tokens with the query. Cohere Rerank 4 bills that as ${fmtInt(docs)} document${
          docs === 1 ? "" : "s"
        } (one per ${fmtInt(CHUNK_TOKENS)} tokens started), so you pay for ${fmtInt(
          docs * CHUNK_TOKENS
        )} tokens' worth and use ${used}% of it. Per-token vendors, Cohere Rerank 5 included, bill the ${fmtInt(perCand)} you send.`,
        `每个候选连同 query 共 ${fmtInt(perCand)} token。Cohere Rerank 4 按每满 ${fmtInt(
          CHUNK_TOKENS
        )} token（不足也算）计一篇，所以算作 ${fmtInt(docs)} 篇文档，相当于为 ${fmtInt(
          docs * CHUNK_TOKENS
        )} token 付费，实际只用了其中 ${used}%。按 token 计费的厂商（包括 Cohere Rerank 5）只按你发送的 ${fmtInt(perCand)} token 计费。`
      );
    }
  }

  host?.addEventListener("input", render);
  [els.queries, els.topk, els.passage, els.queryTokens].forEach((el) => {
    if (el) el.addEventListener("input", render);
  });
  document.addEventListener("i18n:changed", render);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted || performance.getEntriesByType("navigation")[0]?.type === "back_forward") {
      // History traversal can restore form values after pageshow.
      setTimeout(render, 0);
    }
  });
  render();
})();

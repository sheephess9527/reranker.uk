#!/usr/bin/env node
/**
 * reranker.uk build
 *
 * Assembles src/pages/*.html + src/partials/*.html into public/, and produces a
 * fully pre-rendered Chinese mirror under public/zh/ so each locale has a real,
 * crawlable URL instead of a client-side toggle.
 *
 * Per page it also:
 *   - resolves canonical + hreflang for both locales,
 *   - marks the current top-nav item with aria-current,
 *   - injects a BreadcrumbList when the page's meta doesn't already carry one,
 *   - collects a sitemap entry with lastmod taken from git.
 *
 * Edit src/. Never hand-edit public/*.html.
 */
import fs from "fs";
import path from "path";
import vm from "vm";
import crypto from "crypto";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
import { parse } from "node-html-parser";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");
const PUBLIC = path.join(ROOT, "public");
const PAGES = path.join(SRC, "pages");
const PARTIALS = path.join(SRC, "partials");
const I18N_DIR = path.join(SRC, "i18n");

const SITE = "https://reranker.uk";
const ZH_PREFIX = "/zh";

/** Paths that must never be locale-prefixed when rewriting links. */
const LOCALE_NEUTRAL = [
  "/assets/",
  "/sitemap.xml",
  "/robots.txt",
  "/site.webmanifest",
  "/changelog.rss",
  "/news.rss",
  "/llms.txt",
  "/search-index.json",
];

const DEFAULT_META = {
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  og_type: "website",
  og_title: "",
  og_description: "",
  head_extra: "",
  page_scripts: "",
};

/** Pages excluded from the sitemap. */
const NO_SITEMAP = new Set(["404.html"]);

/** changefreq / priority by URL shape — keeps sitemap tuning out of every meta file. */
function sitemapHints(urlPath) {
  if (urlPath === "/") return { changefreq: "weekly", priority: "1.0" };
  if (urlPath === "/demo") return { changefreq: "weekly", priority: "0.9" };
  if (urlPath === "/guides/" || urlPath === "/models/")
    return { changefreq: "monthly", priority: "0.9" };
  if (urlPath === "/privacy") return { changefreq: "yearly", priority: "0.3" };
  if (urlPath === "/news") return { changefreq: "weekly", priority: "0.8" };
  if (urlPath === "/changelog") return { changefreq: "monthly", priority: "0.5" };
  if (urlPath.startsWith("/guides/")) return { changefreq: "monthly", priority: "0.8" };
  if (urlPath.startsWith("/models/")) return { changefreq: "monthly", priority: "0.7" };
  return { changefreq: "monthly", priority: "0.6" };
}

const read = (p) => fs.readFileSync(p, "utf8");
const partial = (name) => read(path.join(PARTIALS, name));

/**
 * Benchmark/pricing facts a page can pull in via a {{fact:<model-id>.<field>}}
 * token instead of a hand-typed literal — the mechanism that would have
 * caught mxbai-rerank-large-v1's BEIR figure drifting to an unsourced 62.1
 * (real figure, per mixedbread's own comparison table: 49.32). A fact with no
 * source_url is a build error, not a silent placeholder; a stale verified_on
 * is a warning, not a build blocker, since re-checking every number on every
 * build isn't realistic — it just needs to surface for the next review pass.
 */
const MODELS_DATA = JSON.parse(read(path.join(ROOT, "data", "models.json")));
const FACT_STALE_MONTHS = 6;
const FACT_TOKEN = /\{\{fact:([a-zA-Z0-9_.-]+)\}\}/g;

function monthsSince(dateStr) {
  const then = new Date(dateStr + "T00:00:00Z").getTime();
  return (Date.now() - then) / (1000 * 60 * 60 * 24 * 30.44);
}

/**
 * Appends ?v=<content hash> to every /assets/ URL a page references, so
 * _headers can let browsers keep CSS, JS and preview cards for a year: an
 * edited file gets a new URL, and the HTML (never cached) points at it.
 * Without this every page view re-asked Cloudflare whether each file had
 * changed — a round trip per file, and a long one from mainland China.
 */
const assetHashes = new Map();
function versionAssets(html) {
  return html.replace(/((?:src|href|content)=")((?:https:\/\/reranker\.uk)?\/assets\/([^"?#]+))"/g, (m, attr, url, rel) => {
    if (!assetHashes.has(rel)) {
      const file = path.join(PUBLIC, "assets", rel);
      assetHashes.set(rel, fs.existsSync(file)
        ? crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 10)
        : null);
    }
    const v = assetHashes.get(rel);
    return v ? `${attr}${url}?v=${v}"` : m;
  });
}

function resolveFacts(html, srcRelPath) {
  return html.replace(FACT_TOKEN, (match, key) => {
    // Split on the last dot: model ids can contain one (jina-reranker-v3.5),
    // field names never do.
    const dot = key.lastIndexOf(".");
    const id = key.slice(0, dot);
    const field = key.slice(dot + 1);
    const fact = MODELS_DATA[id] && MODELS_DATA[id][field];
    if (!fact || fact.value == null || !fact.source_url) {
      throw new Error(
        `data/models.json has no sourced value for "${key}" (referenced in ${srcRelPath}). ` +
          `Add {"value": ..., "source_url": ...} before this can render — an unsourced number doesn't ship.`
      );
    }
    const age = monthsSince(fact.verified_on);
    if (age > FACT_STALE_MONTHS) {
      console.warn(
        `⚠ ${key}: verified_on ${fact.verified_on} is ${age.toFixed(1)} months old (${srcRelPath}) — due for a re-check.`
      );
    }
    // A protocol_note means this number was measured on someone's own setup
    // (dataset subset, first-stage retriever, candidate depth) and isn't
    // directly comparable to its neighbours — the footnote marker is
    // mandatory, not optional, so it can't be typo'd away.
    return String(fact.value) + (fact.protocol_note ? "*" : "");
  });
}

function fill(tpl, vars) {
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    const k = key.toLowerCase();
    return vars[k] != null ? vars[k] : "";
  });
}

const escXml = (s) =>
  String(s).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c]));

const EVALUATION_LANGUAGES = {
  en: ["English", "英文"],
  zh: ["Chinese", "中文"],
  "zh-en": ["Chinese → English", "中→英"],
  "en-zh": ["English → Chinese", "英→中"],
  multi: ["Multilingual average", "多语言平均"],
  mixed: ["English, Chinese and both directions", "中英文及双向合计"],
};

function renderBenchmarkEvidence(root, zh, pageDict) {
  const label = (en, cn) => zh ? cn : en;
  const protocols = MODELS_DATA._benchmark_protocols;
  for (const cell of root.querySelectorAll("[data-benchmark-models], [data-benchmark-facts]")) {
    const modelIds = cell.getAttribute("data-benchmark-models")?.split(" ") || [];
    const refs = cell.getAttribute("data-benchmark-facts")?.split(" ") ||
      modelIds.flatMap((id) => Object.keys(MODELS_DATA[id] || {})
        .filter((field) => MODELS_DATA[id][field].protocol_id)
        .map((field) => id + "." + field));
    if (!refs.length) throw new Error("Unmapped benchmark evidence in " + (modelIds.join(", ") || cell.toString()));

    const taskNames = new Map();
    let firstScore;
    const items = refs.map((ref) => {
      const dot = ref.lastIndexOf(".");
      const id = ref.slice(0, dot);
      const fact = MODELS_DATA[id]?.[ref.slice(dot + 1)];
      const protocol = protocols[fact?.protocol_id];
      const language = EVALUATION_LANGUAGES[fact?.language_key];
      if (!protocol || !language || !fact.source_url || !fact.verified_on ||
          !["string", "number"].includes(typeof fact.value) ||
          String(fact.value).trim() === "" || !Number.isFinite(Number(fact.value))) {
        throw new Error("Invalid benchmark evidence for " + ref);
      }
      const task = protocol.task_id;
      const key = "models.task." + task;
      const taskOption = root.querySelector('#models-task-filter option[value="' + task + '"]');
      const taskName = taskOption?.text || (zh ? pageDict.keys?.[key] || "C-MTEB（重排）" : "C-MTEB (reranking)");
      taskNames.set(task, taskName);

      const model = modelIds.length > 1 ? id + " · " : "";
      const protocolLabel = label(protocol.label, protocol.label_zh);
      const headline = [model + taskName, label(...language), fact.value, protocolLabel].join(" · ");
      firstScore ??= fact.value;
      const unknown = label("Not disclosed", "未披露");
      const datasets = protocol.datasets?.join(", ") || label(protocol.dataset_scope, protocol.dataset_scope_zh) || unknown;
      const candidate = [protocol.candidate_retriever, protocol.candidate_k && label("top " + protocol.candidate_k, "前 " + protocol.candidate_k + " 条")]
        .filter(Boolean).join(" · ") || unknown;
      const metadata = [
        [label("Protocol", "协议"), protocolLabel],
        [label("Datasets", "数据集"), datasets],
        [label("Metric", "指标"), protocol.metric || unknown],
        [label("Aggregation", "汇总方式"), protocol.aggregation === "mean" ? label("Mean", "均值") : null],
        [label("Candidate pool", "候选集"), candidate],
        [label("Version", "版本"), label(protocol.benchmark_version, protocol.benchmark_version_zh || protocol.benchmark_version) || unknown],
        [label("Split", "评测切分"), protocol.split],
        [label("Tested", "测试日期"), fact.evaluated_on || unknown],
        [label("Source checked", "来源核验日期"), fact.verified_on],
        [label("Source revision", "来源版本"), fact.source_revision && (fact.source_revision.length === 40
          ? fact.source_revision.slice(0, 12) : fact.source_revision)],
      ].filter(([, value]) => value).map(([name, value]) =>
        '<div><dt>' + escXml(name) + '</dt><dd>' + escXml(value) + '</dd></div>').join("");
      const source = '<a href="' + escXml(fact.source_url) + '" rel="noopener noreferrer">' +
        escXml(label("Source", "来源")) + '</a>';
      const comparable = protocol.comparable ? "" : '<p>' +
        label("Comparison protocol not fully documented.", "可比协议未完整披露。") + '</p>';
      return '<li data-benchmark-task="' + escXml(task) + '" data-eval-language="' + escXml(fact.language_key) +
        '" data-benchmark-protocol="' + escXml(fact.protocol_id) + '"' + (protocol.comparable ? ' data-comparable' : '') + '>' +
        '<p class="benchmark-score">' + escXml(headline) + '</p><dl>' + metadata + '</dl>' + comparable + source + '</li>';
    });
    const summary = modelIds.length ? [...taskNames.values()].join(" · ") : firstScore;
    cell.removeAttribute("title");
    cell.set_content('<details class="benchmark-evidence"><summary><span class="benchmark-summary">' +
      escXml(summary) + '</span><span class="sr-only"> ' +
      label("Datasets and protocol", "查看数据集与口径") + '</span></summary><ul>' + items.join("") + '</ul></details>');
  }
}

/* ------------------------------------------------------------------ *
 * Source discovery
 * ------------------------------------------------------------------ */

function walk(dir, base = "") {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(base, ent.name);
    if (ent.isDirectory()) out.push(...walk(path.join(dir, ent.name), rel));
    else if (ent.name.endsWith(".html")) out.push(rel.replace(/\\/g, "/"));
  }
  return out;
}

function parsePage(filePath) {
  const raw = read(filePath);
  const metaPath = filePath.replace(/\.html$/, ".meta.json");
  let meta = { ...DEFAULT_META };
  let body = raw.trim();

  if (fs.existsSync(metaPath)) {
    meta = { ...meta, ...JSON.parse(read(metaPath)) };
  } else {
    const metaMatch = raw.match(/<!--\s*@meta\s*([\s\S]*?)\s*-->/);
    if (!metaMatch) throw new Error(`Missing meta in ${filePath}`);
    meta = { ...meta, ...JSON.parse(metaMatch[1]) };
    body = raw.slice(metaMatch[0].length).trim();
  }
  return { meta, body };
}

/** `guides/index.html` → `/guides/`, `demo.html` → `/demo`. Cloudflare's
 * `auto-trailing-slash` html_handling 307-redirects a request for
 * `/page.html` to `/page` (confirmed empirically against production: a
 * manual-redirect fetch of `/demo.html` returns an opaque redirect, while
 * `/demo` returns 200 directly), so every URL this build emits — canonical,
 * hreflang, sitemap, internal links, JSON-LD — targets the post-redirect
 * form rather than bouncing through it once per click. */
function urlPathFor(relPath) {
  const clean = relPath.replace(/index\.html$/, "").replace(/\.html$/, "");
  return "/" + clean;
}

/** Most recent commit date touching a source file, for sitemap lastmod. */
function gitLastmod(files) {
  for (const f of files) {
    try {
      const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", f], {
        cwd: ROOT,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
      if (out) return out;
    } catch {
      /* not a git checkout, or file never committed */
    }
  }
  return new Date().toISOString().slice(0, 10);
}

/* ------------------------------------------------------------------ *
 * i18n dictionaries (same data the browser engine uses)
 * ------------------------------------------------------------------ */

/** Evaluate an i18n bundle in a sandbox and hand back the `window` it wrote to. */
function loadDict(file) {
  const full = path.join(I18N_DIR, file);
  if (!fs.existsSync(full)) return {};
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  new vm.Script(read(full), { filename: full }).runInContext(sandbox);
  return sandbox.window;
}

const SHARED = loadDict("shared.js").I18N_SHARED || {};
const SHARED_KEYS = SHARED.keys || {};

/** The i18n bundle a page pulls in, e.g. `<script src="…/i18n/home.js">` → home.js */
function dictFileFor(meta) {
  const m = /assets\/js\/i18n\/([A-Za-z0-9._-]+\.js)/.exec(meta.page_scripts || "");
  return m ? m[1] : null;
}

/**
 * Dictionaries are a build-time input now that /zh/ is pre-rendered, so the
 * `<script>` tags that used to ship ~200 KB of translations are dropped from
 * the emitted HTML. The files stay in the repo as the translation source.
 */
function stripDictScripts(pageScripts) {
  return (pageScripts || "")
    .replace(/[ \t]*<script[^>]*assets\/js\/i18n\/[^>]*><\/script>\s*\n?/g, "")
    .trim();
}

const norm = (s) => (s || "").replace(/\s+/g, " ").trim();

/** Key shape that ignores link targets, so retargeting a link keeps its translation. */
const hrefBlind = (s) => s.replace(/href="[^"]*"/g, 'href=""');

/**
 * Point the links inside a translated string at wherever the English source
 * now links, positionally. Bails out unless the two agree on link count, so a
 * genuinely restructured paragraph falls through to the untranslated report
 * rather than silently acquiring the wrong hrefs.
 */
function retargetLinks(translated, source) {
  const targets = [...source.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
  const found = translated.match(/href="[^"]*"/g) || [];
  if (found.length !== targets.length) return translated;
  let i = 0;
  return translated.replace(/href="[^"]*"/g, () => `href="${targets[i++]}"`);
}

/** Selectors the legacy innerHTML dictionaries are keyed against (mirrors i18n.js). */
const LEGACY_SEL = [
  "main h1", "main h2", "main h3", "main h4",
  "main p", "main li", "main blockquote",
  "main td", "main th", "main label",
  "main .eyebrow", "main .btn", "main .meta", "main .breadcrumb",
  "main .toc strong", "main .pill",
  "main .card-kicker", "main .card-cta", "main .news-card-meta > span",
].join(", ");

function hasAncestor(el, test) {
  let n = el.parentNode;
  while (n && n.tagName) {
    if (test(n)) return true;
    n = n.parentNode;
  }
  return false;
}

/**
 * Apply the Chinese dictionaries to a parsed document, exactly the way
 * public/assets/js/i18n.js would at runtime — keyed lookups first, then the
 * legacy innerHTML map for article prose.
 */
function translate(root, pageDict) {
  const pageKeys = pageDict.keys || {};
  const legacy = pageDict.zh || {};
  let keyed = 0;
  let prose = 0;
  const missingKeys = [];

  for (const el of root.querySelectorAll("[data-i18n], [data-i18n-html]")) {
    const key = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
    const value = pageKeys[key] != null ? pageKeys[key] : SHARED_KEYS[key];
    if (value == null) {
      missingKeys.push(key);
      continue;
    }
    el.set_content(value);
    keyed++;
  }

  // Attribute-only counterpart, for text a screen reader announces (aria-label)
  // that has no visible child content for the loop above to replace.
  for (const attr of ["aria-label", "placeholder"]) {
    for (const el of root.querySelectorAll(`[data-i18n-${attr}]`)) {
      const key = el.getAttribute(`data-i18n-${attr}`);
      const value = pageKeys[key] != null ? pageKeys[key] : SHARED_KEYS[key];
      if (value == null) {
        missingKeys.push(key);
        continue;
      }
      el.setAttribute(attr, value);
      keyed++;
    }
  }

  if (Object.keys(legacy).length) {
    // Secondary index used when a link target changed but the prose did not.
    const byShape = new Map();
    for (const [k, v] of Object.entries(legacy)) {
      const shape = hrefBlind(k);
      if (shape !== k && !byShape.has(shape)) byShape.set(shape, v);
    }

    for (const el of root.querySelectorAll(LEGACY_SEL)) {
      if (el.closest("pre")) continue;
      if (el.classList.contains("no-i18n")) continue;
      if (el.hasAttribute("data-i18n") || el.hasAttribute("data-i18n-html")) continue;
      if (hasAncestor(el, (n) => n.hasAttribute("data-i18n") || n.hasAttribute("data-i18n-html")))
        continue;
      const source = norm(el.innerHTML);
      let hit = legacy[source];
      if (hit == null) {
        const shaped = byShape.get(hrefBlind(source));
        if (shaped != null) hit = retargetLinks(shaped, source);
      }
      if (hit != null) {
        el.set_content(hit);
        prose++;
      }
    }
  }

  // Attribute text a reader still sees or hears — tooltips on table cells,
  // input placeholders, labels on controls without visible text — looked up
  // in the same dictionary as the prose, by its exact English value.
  for (const el of root.querySelectorAll("main [title], main [placeholder], main [aria-label]")) {
    for (const attr of ["title", "placeholder", "aria-label"]) {
      if (attr === "aria-label" && el.hasAttribute("data-i18n-aria-label")) continue;
      const value = el.getAttribute(attr);
      const hit = value != null ? legacy[norm(value)] : null;
      if (hit != null) {
        el.setAttribute(attr, hit);
        prose++;
      }
    }
  }

  // Text the selector list above doesn't reach: an SVG diagram's labels (its
  // <title>/<desc> are what a screen reader announces), figure captions and
  // table captions, including screen-reader-only ones.
  for (const el of root.querySelectorAll("main svg title, main svg desc, main svg text, main figcaption, main caption")) {
    if (el.hasAttribute("data-i18n") || el.hasAttribute("data-i18n-html")) continue;
    const hit = legacy[norm(el.innerHTML)];
    if (hit != null) {
      el.set_content(hit);
      prose++;
    }
  }

  // A table of contents restates the headings it links to, so on /zh/ each
  // entry takes the translated heading rather than needing its own
  // dictionary entry — five guides' TOCs had stayed English because the
  // entries were worded slightly differently from their headings.
  const hasCjk = (s) => /[一-鿿]/.test(s);
  for (const toc of root.querySelectorAll("main .toc")) {
    const label = toc.querySelector("strong");
    if (label && !hasCjk(label.text) && SHARED_KEYS["shared.toc"]) label.set_content(SHARED_KEYS["shared.toc"]);
    for (const a of toc.querySelectorAll('a[href^="#"]')) {
      const target = root.querySelector(`[id="${a.getAttribute("href").slice(1)}"]`);
      if (!hasCjk(a.text) && target && hasCjk(target.text)) a.set_content(target.innerHTML.trim());
    }
  }

  return { keyed, prose, missingKeys };
}

/* ------------------------------------------------------------------ *
 * Locale link rewriting
 * ------------------------------------------------------------------ */

const isNeutral = (href) => LOCALE_NEUTRAL.some((p) => href === p || href.startsWith(p));

/** Strip the redirect-triggering `.html` from an internal path, preserving
 * any query string or fragment. Leaves external/protocol URLs untouched. */
function stripHtmlExt(p) {
  if (!p.startsWith("/") || p.startsWith("//")) return p;
  if (isNeutral(p)) return p;
  return p.replace(/\.html($|[?#])/, "$1");
}

/**
 * Retargets every internal `<a href>` at the extensionless URL, and does the
 * same inside JSON-LD blocks (BreadcrumbList items, Article.mainEntityOfPage,
 * FAQPage, ItemList, …), which reference absolute reranker.uk URLs rather
 * than hrefs and would otherwise keep pointing structured data at a page
 * that 307s.
 */
function stripExtensionLinks(root) {
  for (const a of root.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (href) a.setAttribute("href", stripHtmlExt(href));
  }
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    s.set_content(s.text.replace(/(https:\/\/reranker\.uk\/[^"'\s]*?)\.html(["'\s]|$)/g, "$1$2"));
  }
}

/**
 * `/guides/` → `/zh/guides/`; leaves assets, anchors and absolute URLs alone.
 * Idempotent, so a link a page already wrote as `/zh/…` is not double-prefixed.
 */
function zhPath(p) {
  if (!p.startsWith("/") || p.startsWith("//")) return p;
  if (isNeutral(p)) return p;
  if (p === ZH_PREFIX || p.startsWith(ZH_PREFIX + "/")) return p;
  return p === "/" ? ZH_PREFIX + "/" : ZH_PREFIX + p;
}

/** Prefix every internal href in an assembled document. */
function localiseLinks(root) {
  for (const a of root.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (!href || !href.startsWith("/") || href.startsWith("//")) continue;
    a.setAttribute("href", zhPath(href));
  }
}

/** Same idea for absolute site URLs embedded in JSON-LD / head markup. */
function localiseHeadExtra(html) {
  return html.replace(/https:\/\/reranker\.uk(\/[^"'\s<>]*)?/g, (full, p) => {
    if (!p || p === "/") return SITE + ZH_PREFIX + "/";
    if (isNeutral(p)) return full;
    if (p === ZH_PREFIX || p.startsWith(ZH_PREFIX + "/")) return full;
    return SITE + ZH_PREFIX + p;
  });
}

/* ------------------------------------------------------------------ *
 * Structured data
 * ------------------------------------------------------------------ */

const CRUMB_LABELS = {
  en: { home: "Home", guides: "Guides", models: "Models" },
  zh: { home: "首页", guides: "指南", models: "模型对比" },
};

const LD_LANG = { en: "en", zh: "zh-Hans" };

/**
 * Hand-written JSON-LD in a page's meta drifts: it kept describing Cohere's
 * v3.5 models after the page moved to Rerank 4, and the /zh/ copies carried
 * English headlines with `inLanguage: "en"`. So the fields that restate the
 * page are filled from the page itself — description and language always,
 * plus on /zh/ the headline/name and breadcrumb labels from the translated
 * title — and only what the page can't supply (dates, publisher, item lists)
 * stays hand-written. Invalid JSON-LD fails the build rather than shipping.
 */
function syncJsonLd(headExtra, { locale, title, description, file }) {
  const headline = title.split("|")[0].trim();
  const crumbLeaf = headline.split("—")[0].trim() || headline;
  const L = CRUMB_LABELS[locale];
  const crumbNames = { Home: L.home, Guides: L.guides, Models: L.models };
  return headExtra.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, body) => {
    let data;
    try {
      data = JSON.parse(body);
    } catch (err) {
      throw new Error(`${file}: invalid JSON-LD in head_extra (${err.message})`);
    }
    for (const node of Array.isArray(data) ? data : data["@graph"] || [data]) {
      const type = node["@type"];
      if (["Article", "WebApplication", "CollectionPage", "WebSite"].includes(type)) {
        node.description = description;
        node.inLanguage = LD_LANG[locale];
        if (locale === "zh" && type === "Article") node.headline = headline;
        if (locale === "zh" && (type === "WebApplication" || type === "CollectionPage")) node.name = headline;
      } else if (type === "ItemList" && locale === "zh") {
        node.name = headline;
      } else if (type === "BreadcrumbList" && locale === "zh") {
        const items = node.itemListElement || [];
        items.forEach((item, i) => {
          if (crumbNames[item.name]) item.name = crumbNames[item.name];
          else if (i === items.length - 1) item.name = crumbLeaf;
        });
      }
    }
    // "<" escaped so no string value can close the <script> early.
    return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
  });
}

/**
 * BreadcrumbList for nested pages whose meta doesn't already declare one.
 * Returns "" for top-level pages and for pages that hand-roll their own.
 */
function breadcrumbJsonLd(urlPath, title, locale, headExtra) {
  if (/BreadcrumbList/.test(headExtra)) return "";
  const segments = urlPath.split("/").filter(Boolean);
  if (!segments.length) return "";

  const L = CRUMB_LABELS[locale];
  const base = locale === "zh" ? SITE + ZH_PREFIX + "/" : SITE + "/";
  const items = [{ name: L.home, item: base }];

  const section = segments[0];
  if ((section === "guides" || section === "models") && segments.length > 1) {
    items.push({ name: L[section], item: base + section + "/" });
  }

  const leaf = title.split("|")[0].split("—")[0].trim() || title;
  items.push({ name: leaf, item: (locale === "zh" ? SITE + ZH_PREFIX : SITE) + urlPath });

  const payload = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
  return `\n  <script type="application/ld+json">${JSON.stringify(payload)}</script>`;
}

/* ------------------------------------------------------------------ *
 * Page assembly
 * ------------------------------------------------------------------ */

/**
 * The page's own social card from scripts/og-images.mjs when it has one,
 * otherwise the site-wide cover.
 */
function ogImage(relPath, zh) {
  const card = path.posix.join("assets/og", zh ? "zh" : "", relPath.split(path.sep).join("/").replace(/\.html$/, ".jpg"));
  if (fs.existsSync(path.join(PUBLIC, card))) {
    return { og_image: `${SITE}/${card}`, og_image_alt: "" };
  }
  return {
    og_image: `${SITE}/assets/img/og-cover.png`,
    og_image_alt: "reranker.uk — understand rerankers and run a cross-encoder in your browser",
  };
}

/**
 * "Previous / next" links on the guides in the reading path, in the order
 * /guides/ lists them (its ol.reading-path) — so reordering that list is the
 * only edit needed. Titles are the neighbouring pages' own <h1>, translated
 * from their dictionaries on /zh/. Inserted before the page's closing
 * .cta-band, where the guide's content ends.
 */
function readingPath() {
  const { body } = parsePage(path.join(PAGES, "guides/index.html"));
  return parse(body).querySelectorAll("ol.reading-path a.card")
    .map((a) => a.getAttribute("href").replace(/^\//, ""));
}

function pageHeading(relPath, zh) {
  const { meta, body } = parsePage(path.join(PAGES, relPath));
  const h1 = norm(parse(body).querySelector("h1").innerHTML);
  if (!zh) return h1;
  const dictFile = dictFileFor(meta);
  return (dictFile && loadDict(dictFile).I18N_PAGE?.zh?.[h1]) || h1;
}

function readingPathPager(relPath, zh) {
  const order = readingPath();
  const i = order.indexOf(relPath);
  if (i === -1) return "";
  const t = (key, en) => (zh && SHARED_KEYS[key]) || en;
  const link = (rel, href, label, title) =>
    `<a class="card guide-pager-link guide-pager-${rel}" href="${href}" rel="${rel}">` +
    `<span class="guide-pager-label">${label}</span><span class="guide-pager-title">${title}</span></a>`;
  const prev = i > 0
    ? link("prev", "/" + order[i - 1], t("shared.pager.prev", "← Previous"), pageHeading(order[i - 1], zh))
    : "";
  const next = i < order.length - 1
    ? link("next", "/" + order[i + 1], t("shared.pager.next", "Next →"), pageHeading(order[i + 1], zh))
    : link("next", "/guides/", t("shared.pager.done", "End of the reading path →"), t("shared.footer.allGuides", "All guides"));
  const step = t("shared.pager.step", "Reading path: {n} of {total}")
    .replace("{n}", i + 1).replace("{total}", order.length);
  return `<nav class="guide-pager" aria-label="${step}">` +
    `<div class="guide-pager-step">${step}</div>${prev}${next}</nav>\n      `;
}

/**
 * The changelog keeps its newest entries open and folds the rest into one
 * <details> per month, so the page stays short as entries pile up (46 by
 * Oct 2026, 29 of them in October). Entries stay in the DOM with their ids:
 * RSS links point at /changelog#<id>, and main.js opens the month a linked
 * entry is in. Dates come from the h2 ids (YYYY-MM-DD…).
 */
const CHANGELOG_OPEN = 10;
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function foldChangelog(root, zh) {
  const entries = root.querySelectorAll("main article.changelog-entry");
  if (entries.length <= CHANGELOG_OPEN) return;
  const monthOf = (el) => (el.querySelector("h2[id]")?.getAttribute("id") || "").slice(0, 7);
  const shownMonths = new Set(entries.slice(0, CHANGELOG_OPEN).map(monthOf));
  const groups = [];
  for (const el of entries.slice(CHANGELOG_OPEN)) {
    const m = monthOf(el);
    if (!groups.length || groups.at(-1).month !== m) groups.push({ month: m, items: [] });
    groups.at(-1).items.push(el);
  }
  let html = "";
  for (const { month, items } of groups) {
    const [y, mo] = month.split("-").map(Number);
    const earlier = shownMonths.has(month);
    const n = items.length;
    const label = zh
      ? `${y} 年 ${mo} 月${earlier ? "更早的更新" : ""}（${n} 条）`
      : `${earlier ? "Earlier in " : ""}${MONTHS_EN[mo - 1]} ${y} (${n} ${n === 1 ? "entry" : "entries"})`;
    html += `<details class="changelog-month"><summary>${label}</summary>${items.map((el) => el.toString()).join("\n")}</details>\n`;
  }
  const last = entries[CHANGELOG_OPEN - 1];
  for (const el of entries.slice(CHANGELOG_OPEN)) el.remove();
  last.insertAdjacentHTML("afterend", "\n" + html);
}

/**
 * Wraps any <article class="article"> that carries a .toc into a two-column
 * desktop layout (.doc-grid → .doc-prose + sticky .doc-aside) while keeping
 * the original inline .toc inside .doc-prose for ≤1020px viewports. Runs after
 * translate() and table aria-label resolution so Chinese TOC links and table
 * regions are already finalised.
 */
function applyDocLayout(root, zh) {
  const article = root.querySelector("main article.article");
  const toc = article?.querySelector(".toc");
  if (!article || !toc) return;
  const cls = (article.getAttribute("class") || "")
    .split(/\s+/)
    .filter((c) => c && c !== "narrow");
  if (!cls.includes("has-toc-layout")) cls.push("has-toc-layout");
  article.setAttribute("class", cls.join(" "));
  const asideLabel = (zh && SHARED_KEYS["shared.toc"]) || "On this page";
  const inner = article.innerHTML;
  const tocHtml = toc.toString();
  article.set_content(
    `<div class="doc-grid"><div class="doc-prose">${inner}</div>` +
      `<aside class="doc-aside" aria-label="${asideLabel}">${tocHtml}</aside></div>`
  );
}

function assemble({ meta, body, relPath, locale, lastmod }) {
  const urlPath = urlPathFor(relPath);
  const enUrl = SITE + urlPath;
  const zhUrl = SITE + zhPath(urlPath);
  const zh = locale === "zh";

  const dictFile = dictFileFor(meta);
  const pageDict = zh && dictFile ? loadDict(dictFile).I18N_PAGE || {} : {};
  const zhStrings = pageDict.zh || {};

  const title = zh && zhStrings._title ? zhStrings._title : meta.title;
  const description = zh && zhStrings._desc ? zhStrings._desc : meta.description;

  let headExtra = meta.head_extra || meta.headExtra || "";
  if (zh) headExtra = localiseHeadExtra(headExtra);
  headExtra = syncJsonLd(headExtra, { locale: zh ? "zh" : "en", title, description, file: relPath });
  headExtra += breadcrumbJsonLd(urlPath, title, zh ? "zh" : "en", headExtra);

  const vars = {
    title,
    description,
    canonical: zh ? zhUrl : enUrl,
    alt_en: enUrl,
    alt_zh: zhUrl,
    html_lang: zh ? "zh-Hans" : "en",
    locale: zh ? "zh" : "en",
    og_locale: zh ? "zh_CN" : "en_GB",
    og_locale_alt: zh ? "en_GB" : "zh_CN",
    robots: meta.robots || DEFAULT_META.robots,
    og_type: meta.og_type || meta.ogType || DEFAULT_META.og_type,
    og_title: (zh && zhStrings._title) || meta.og_title || meta.ogTitle || title,
    og_description: (zh && zhStrings._desc) || meta.og_description || meta.ogDescription || description,
    head_extra: headExtra,
    page_scripts: stripDictScripts(meta.page_scripts || meta.pageScripts),
    ...ogImage(relPath, zh),
  };
  if (!vars.og_image_alt) vars.og_image_alt = vars.og_title;

  let html = fill(partial("head-open.html"), vars);
  html += "\n</head>\n<body>\n";
  html += partial("nav.html");
  const pager = readingPathPager(relPath, zh);
  if (pager) body = body.replace('<div class="cta-band">', pager + '<div class="cta-band">');
  html += "\n" + body + "\n";
  html += fill(partial("footer.html"), { page_scripts: vars.page_scripts });

  // Post-process the assembled document: nav state, translation, link locale.
  const root = parse(html, { comment: true });

  markActiveNav(root, urlPath);

  let stats = { keyed: 0, prose: 0, missingKeys: [] };
  if (zh) {
    stats = translate(root, pageDict);
    localiseLinks(root);
    root.querySelector("html")?.setAttribute("data-prerendered", "zh");
  }
  if (relPath === "models/index.html" || relPath === "models/bge-reranker.html") {
    renderBenchmarkEvidence(root, zh, pageDict);
  }
  stripExtensionLinks(root);
  // A code block wider than the viewport scrolls horizontally, and keyboard
  // users can only scroll what they can focus (WCAG 2.1.1). axe at desktop
  // width flags just the widest one; on a phone nearly all of them overflow.
  for (const pre of root.querySelectorAll("main pre")) {
    if (!pre.hasAttribute("tabindex")) pre.setAttribute("tabindex", "0");
  }
  // Same for wide tables: a .table-wrap scrolls when the table is wider than
  // the column. A focusable region needs a name, taken from the table's
  // caption or the nearest heading above it (already translated on /zh/).
  for (const wrap of root.querySelectorAll("main .table-wrap")) {
    if (wrap.hasAttribute("tabindex")) continue;
    let label = wrap.querySelector("caption")?.text.trim();
    if (!label) {
      const kids = wrap.parentNode.childNodes.filter((n) => n.nodeType === 1);
      for (let i = kids.indexOf(wrap) - 1; i >= 0 && !label; i--) {
        if (/^h[2-4]$/i.test(kids[i].tagName)) label = kids[i].text.trim();
      }
    }
    if (!label) continue;
    wrap.setAttribute("tabindex", "0");
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", label);
  }
  // After localiseLinks: the toggle points at the *other* locale, so it must
  // not be swept up by the /zh prefixing pass.
  setLocaleToggle(root, urlPath, zh ? "zh" : "en");
  if (relPath === "changelog.html") foldChangelog(root, zh);
  applyDocLayout(root, zh);

  const outRel = zh ? path.join("zh", relPath) : relPath;
  const outPath = path.join(PUBLIC, outRel);
  const finalHtml = versionAssets(resolveFacts(root.toString(), outRel));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, "<!DOCTYPE html>\n" + finalHtml.replace(/^<!DOCTYPE html>\s*/i, ""), "utf8");

  // One entry for the site search (main.js): what the reader sees as the
  // page's heading, its description and its section headings, facts resolved.
  const built = parse(finalHtml);
  const clean = (el) => el.text.replace(/\s+/g, " ").trim();
  const search = {
    l: zh ? "zh" : "en",
    u: zh ? zhPath(stripHtmlExt(urlPath)) : stripHtmlExt(urlPath),
    t: clean(built.querySelector("main h1") || built.querySelector("title")),
    d: built.querySelector('meta[name="description"]')?.getAttribute("content") || "",
    // The changelog's headings are release titles, not topics: leave them out.
    h: relPath === "changelog.html" ? [] : built.querySelectorAll("main h2").map(clean).filter(Boolean),
  };

  return { urlPath, enUrl, zhUrl, lastmod, stats, outPath, title, description, search };
}

/**
 * Point the locale toggle at this page's counterpart. Doing it here makes the
 * alternate locale a real, crawlable link rather than a JS-only affordance.
 */
function setLocaleToggle(root, urlPath, locale) {
  const toZh = locale !== "zh";
  const href = toZh ? zhPath(urlPath) : urlPath;
  const label = toZh ? "切换到中文" : "Switch to English";
  for (const a of root.querySelectorAll(".lang-toggle")) {
    a.setAttribute("href", href);
    a.setAttribute("hreflang", toZh ? "zh-Hans" : "en");
    a.setAttribute("aria-label", label);
    a.setAttribute("title", label);
    a.set_content(toZh ? "中文" : "EN");
  }
}

/** Flag the top-nav entry matching this page, for CSS and screen readers. */
function markActiveNav(root, urlPath) {
  const here = urlPath.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
  for (const a of root.querySelectorAll(".nav-links a")) {
    const href = (a.getAttribute("href") || "").replace(/index\.html$/, "").replace(/\/$/, "") || "/";
    const active = href === "/" ? here === "/" : here === href || here.startsWith(href + "/");
    if (active) {
      a.setAttribute("aria-current", "page");
      a.setAttribute("class", ((a.getAttribute("class") || "") + " active").trim());
    }
  }
}

/* ------------------------------------------------------------------ *
 * Sitemap
 * ------------------------------------------------------------------ */

/**
 * /llms.txt — a plain-text map of the site for assistants that read it before
 * citing a source. Generated from the same page tree as the sitemap so it
 * cannot drift, and English-only: it exists to describe what lives where, and
 * the Chinese mirror is the same set of pages.
 */
function writeLlmsTxt(entries) {
  const SECTIONS = [
    ["Guides", (e) => e.urlPath.startsWith("/guides/") && e.urlPath !== "/guides/"],
    ["Model reviews", (e) => e.urlPath.startsWith("/models/") && e.urlPath !== "/models/"],
    ["Tools", (e) => ["/demo", "/rerank-cost-calculator", "/reranker-picker", "/ndcg-calculator"].includes(e.urlPath)],
    ["Index pages", (e) => ["/", "/guides/", "/models/"].includes(e.urlPath)],
    ["About", (e) => ["/news", "/changelog", "/privacy"].includes(e.urlPath)],
  ];

  // Enough leading sentences to be informative, capped so each line stays
  // scannable. Descriptions that open with a question ("What is a reranker?")
  // need the sentence after it to say anything, hence the minimum rather than
  // a plain first-sentence split.
  const summarise = (d) => {
    let out = "";
    for (const s of String(d || "").split(/(?<=[.?!])\s+/)) {
      out = out ? out + " " + s : s;
      if (out.length >= 90) break;
    }
    return out.length > 200 ? out.slice(0, 197).trimEnd() + "…" : out;
  };
  const cleanTitle = (t) => String(t || "").split("|")[0].trim();

  const out = [
    "# reranker.uk",
    "",
    "> An open educational resource on rerankers for retrieval and RAG, with a cross-encoder demo that runs entirely in the browser. Not affiliated with any model vendor.",
    "",
    "Every page also exists in Chinese under /zh/ — for example https://reranker.uk/zh/guides/what-is-a-reranker.",
    "",
    "Benchmark figures carry their protocol: rows marked with an asterisk on /models/ use MTEB-R or vendor-specific protocols rather than the classic BEIR 18-dataset average, and where a vendor publishes no comparable number the table says so rather than estimating one.",
    "",
  ];

  const used = new Set();
  for (const [heading, match] of SECTIONS) {
    const rows = entries.filter((e) => !used.has(e.urlPath) && match(e));
    if (!rows.length) continue;
    rows.forEach((e) => used.add(e.urlPath));
    out.push(`## ${heading}`, "");
    for (const e of rows) {
      out.push(`- [${cleanTitle(e.title)}](${e.enUrl}): ${summarise(e.description)}`);
    }
    out.push("");
  }

  out.push("## Also", "", "- [Reranker news feed](https://reranker.uk/news.rss): RSS of vendor releases, price changes and retirements.", "- [Changelog feed](https://reranker.uk/changelog.rss): RSS of site updates.", "");
  fs.writeFileSync(path.join(PUBLIC, "llms.txt"), out.join("\n"), "utf8");
  return used.size;
}

function writeSitemap(entries) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  for (const e of entries) {
    const { changefreq, priority } = sitemapHints(e.urlPath);
    for (const loc of [e.enUrl, e.zhUrl]) {
      lines.push(
        "  <url>",
        `    <loc>${escXml(loc)}</loc>`,
        `    <lastmod>${e.lastmod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escXml(e.enUrl)}" />`,
        `    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${escXml(e.zhUrl)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(e.enUrl)}" />`,
        "  </url>"
      );
    }
  }

  lines.push("</urlset>", "");
  fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), lines.join("\n"), "utf8");
  return entries.length * 2;
}

/**
 * Generates public/_headers (Cloudflare Workers Static Assets' header
 * mechanism, same syntax as Cloudflare Pages). The one inline <script> the
 * site ships — early theme detection in head-open.html, to avoid a flash of
 * the wrong theme — needs a CSP script-src hash to run under a strict
 * policy without falling back to 'unsafe-inline'. That hash is computed
 * here from the partial's actual current content, not hand-copied, so it
 * can't drift out of sync the way the mxbai BEIR figure did.
 *
 * The policy is enforcing. It ran report-only from 27 Sep 2026 while the
 * daily real-network test loaded every demo model through it (that caught
 * the HuggingFace CDN redirect and the blob: gaps below), and was promoted
 * on 15 Oct 2026 once the demo had been loaded from a network in mainland
 * China — the hf-mirror.com path no runner can reach — with no CSP or CORS
 * errors in the console. tests/live-csp.real.spec.js loads every live page
 * daily and fails on any violation.
 */
function writeHeadersFile() {
  const themeScript = partial("head-open.html").match(/<script>([\s\S]*?)<\/script>/)[1];
  const scriptHash = crypto.createHash("sha256").update(themeScript, "utf8").digest("base64");

  // static.cloudflareinsights.com: Cloudflare Web Analytics, which Cloudflare
  // injects into pages on reranker.uk itself (not on workers.dev previews).
  // The first live-csp run after enforcing caught it being blocked on every
  // page, 15 Oct 2026. Injected, it reports to /cdn-cgi/rum on this origin,
  // so connect-src needs nothing extra (Cloudflare's Web Analytics FAQ, "What
  // do I need to add to my Content Security Policy"). Host, not path: the
  // injected URL is beacon.min.js/<version>, which a path source wouldn't match.
  const scriptSrc = `script-src 'self' https://cdn.jsdelivr.net https://static.cloudflareinsights.com 'wasm-unsafe-eval' 'sha256-${scriptHash}'`;
  const csp = [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline'", // the site uses inline style="" attributes throughout
    "img-src 'self' data:",
    "font-src 'self'",
    // HuggingFace serves small files (config, tokenizer) from huggingface.co
    // but 302s large LFS files like model_quantized.onnx to a separate CDN
    // host, and CSP checks the redirect target. The daily real-network smoke
    // test caught this: connect-src listed huggingface.co, yet the .onnx
    // download still violated. Observed Sep 2026: huggingface.co →
    // cas-bridge.xethub-eu.hf.co (regional Xet storage, hence the wildcard
    // rather than one host). The *.hf-mirror.com entry is defensive — its
    // redirect behaviour is unverified, since CI runs from the US and always
    // wins the race to huggingface.co.
    "connect-src 'self' https://cdn.jsdelivr.net https://huggingface.co https://*.huggingface.co https://*.hf.co https://hf-mirror.com https://*.hf-mirror.com",
    "worker-src 'self' blob:", // ONNX Runtime Web may run inference off the main thread
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  const lines = [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  X-Frame-Options: DENY",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
    `  Content-Security-Policy: ${csp}`,
    "",
    // Every /assets/ URL in the HTML carries ?v=<content hash> (see
    // versionAssets), so these can be cached for a year. Images stay at a
    // day: site.webmanifest names its icons without a version.
    ...["/assets/css/*", "/assets/js/*", "/assets/og/*"].flatMap((p) => [
      p,
      "  Cache-Control: public, max-age=31536000, immutable",
      "",
    ]),
    "/assets/img/*",
    "  Cache-Control: public, max-age=86400",
    "",
    // Cross-origin isolation, on the demo pages only: it unlocks
    // SharedArrayBuffer, which ONNX Runtime Web needs to score on more than
    // one thread. `credentialless` rather than `require-corp` because the
    // demo pulls scripts from jsDelivr and weights from HuggingFace, and
    // credentialless needs nothing from them; a browser that doesn't
    // support it ignores the header and stays single-threaded.
    //
    // Once isolated, ONNX Runtime Web goes multi-threaded and loads its
    // threaded build through a blob: URL — the daily real-network test caught
    // that as a script-src violation. The demo pages therefore swap the
    // site-wide policy for one that also allows blob: scripts. A blob: URL can
    // only be minted by script already running on the page, so this adds
    // little; every other page keeps the stricter policy. ("! Name" is
    // Cloudflare's _headers syntax for dropping a header a broader rule set.)
    // Measured on a 4-vCPU GitHub runner, Oct 2026: scoring ~1.9x faster.
    ...["/demo", "/zh/demo"].flatMap((p) => [
      p,
      "  ! Content-Security-Policy",
      `  Content-Security-Policy: ${csp.replace(scriptSrc, `${scriptSrc} blob:`)}`,
      "  Cross-Origin-Opener-Policy: same-origin",
      "  Cross-Origin-Embedder-Policy: credentialless",
      "",
    ]),
  ];
  fs.writeFileSync(path.join(PUBLIC, "_headers"), lines.join("\n"), "utf8");
}

/* ------------------------------------------------------------------ *
 * Entry point
 * ------------------------------------------------------------------ */

function buildAll() {
  assetHashes.clear(); // --watch: an edited asset needs a new hash
  const pages = walk(PAGES);
  const sitemap = [];
  const gaps = [];
  const searchIndex = [];
  let written = 0;

  for (const relPath of pages) {
    const srcHtml = path.join(PAGES, relPath);
    const srcMeta = srcHtml.replace(/\.html$/, ".meta.json");
    const { meta, body } = parsePage(srcHtml);
    const lastmod = gitLastmod([
      path.relative(ROOT, srcHtml),
      path.relative(ROOT, srcMeta),
    ]);

    const en = assemble({ meta, body, relPath, locale: "en", lastmod });
    const zh = assemble({ meta, body, relPath, locale: "zh", lastmod });
    written += 2;

    if (zh.stats.missingKeys.length) {
      gaps.push(`${relPath}: ${[...new Set(zh.stats.missingKeys)].join(", ")}`);
    }
    if (!NO_SITEMAP.has(relPath)) {
      sitemap.push(en);
      searchIndex.push(en.search, zh.search);
    }
  }
  fs.writeFileSync(path.join(PUBLIC, "search-index.json"), JSON.stringify(searchIndex) + "\n", "utf8");

  const urls = writeSitemap(sitemap);
  const listed = writeLlmsTxt(sitemap);
  writeHeadersFile();

  console.log(`Built ${written} pages → public/ (${pages.length} en + ${pages.length} zh)`);
  console.log(`Sitemap: ${urls} URLs with hreflang alternates`);
  console.log(`llms.txt: ${listed} pages listed`);
  console.log(`Search index: ${searchIndex.length} entries`);
  if (gaps.length) {
    console.warn(`\nUntranslated i18n keys in ${gaps.length} page(s):`);
    for (const g of gaps) console.warn("  " + g);
  }
  return written;
}

buildAll();

if (process.argv.includes("--watch")) {
  console.log("Watching src/pages and src/partials…");
  let queued = null;
  for (const target of [PAGES, PARTIALS]) {
    fs.watch(target, { recursive: true }, () => {
      clearTimeout(queued);
      queued = setTimeout(() => {
        try {
          buildAll();
        } catch (e) {
          console.error(e.message);
        }
      }, 80);
    });
  }
}

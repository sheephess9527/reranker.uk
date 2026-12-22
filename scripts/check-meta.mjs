#!/usr/bin/env node
/**
 * Checks built HTML metadata across every English and Chinese page in public/:
 *
 *   - non-empty <title> and <meta name="description">;
 *   - display width within Google SERP budgets (CJK/fullwidth = 2, ASCII = 1):
 *       title <= 60, description <= 160 (and >= 60);
 *   - no duplicated brand suffix (e.g. "reranker.uk | reranker.uk");
 *   - no unresolved {{fact:...}} tokens in title or description;
 *   - unique titles and descriptions within each locale.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "node-html-parser";

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const TITLE_MAX = 60;
const DESC_MIN = 60;
const DESC_MAX = 160;

/** Approximate SERP display width: CJK/fullwidth characters count as 2, ASCII/narrow as 1. */
function displayWidth(str) {
  let w = 0;
  for (const ch of str) {
    const code = ch.codePointAt(0) ?? 0;
    const wide =
      (code >= 0x1100 && code <= 0x115f) ||
      (code >= 0x2e80 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe10 && code <= 0xfe6f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6) ||
      (code >= 0x20000 && code <= 0x3fffd);
    w += wide ? 2 : 1;
  }
  return w;
}

const files = fs
  .readdirSync(PUBLIC, { recursive: true })
  .filter((f) => f.endsWith(".html"))
  .sort();

const problems = [];
const seenTitles = { en: new Map(), zh: new Map() };
const seenDescs = { en: new Map(), zh: new Map() };

for (const rel of files) {
  const locale = rel.startsWith("zh" + path.sep) ? "zh" : "en";
  const html = fs.readFileSync(path.join(PUBLIC, rel), "utf8");
  const root = parse(html);
  const title = (root.querySelector("title")?.text || "").replace(/\s+/g, " ").trim();
  const desc = (root.querySelector('meta[name="description"]')?.getAttribute("content") || "")
    .replace(/\s+/g, " ")
    .trim();

  if (!title) {
    problems.push(`${rel}: missing <title>`);
  } else {
    const tw = displayWidth(title);
    if (tw > TITLE_MAX) problems.push(`${rel}: title width ${tw} > ${TITLE_MAX} ("${title}")`);
    if (/reranker\.uk\s*\|.*reranker\.uk/i.test(title)) {
      problems.push(`${rel}: duplicate brand suffix in title ("${title}")`);
    }
    if (/\{\{fact:/.test(title)) problems.push(`${rel}: unresolved fact token in title`);
    if (seenTitles[locale].has(title)) {
      problems.push(`${rel}: duplicate title with ${seenTitles[locale].get(title)} ("${title}")`);
    } else {
      seenTitles[locale].set(title, rel);
    }
  }

  if (!desc) {
    problems.push(`${rel}: missing <meta name="description">`);
  } else {
    const dw = displayWidth(desc);
    if (dw < DESC_MIN) problems.push(`${rel}: description width ${dw} < ${DESC_MIN} ("${desc}")`);
    if (dw > DESC_MAX) problems.push(`${rel}: description width ${dw} > ${DESC_MAX} ("${desc}")`);
    if (/\{\{fact:/.test(desc)) problems.push(`${rel}: unresolved fact token in description`);
    if (seenDescs[locale].has(desc)) {
      problems.push(`${rel}: duplicate description with ${seenDescs[locale].get(desc)}`);
    } else {
      seenDescs[locale].set(desc, rel);
    }
  }
}

for (const p of problems) console.log(`✗ ${p}`);
console.log(
  problems.length
    ? `\n${problems.length} metadata problem(s) across ${files.length} pages.`
    : `Checked ${files.length} pages (EN + ZH titles <= ${TITLE_MAX}w, descriptions ${DESC_MIN}–${DESC_MAX}w, all unique): OK.`,
);
process.exit(problems.length ? 1 : 0);

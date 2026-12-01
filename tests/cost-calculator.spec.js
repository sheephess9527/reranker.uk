// @ts-check
import { test, expect } from "@playwright/test";

/**
 * The cost calculator reads every price from data-* attributes rendered from
 * data/models.json. A missing or renamed attribute silently drops a vendor
 * (the script filters out NaN prices), so this checks each one is there and
 * that the billing rules move the numbers the way the vendors describe.
 */
const rows = (page, id) =>
  page.$$eval(`#${id} tr`, (trs) => trs.map((tr) => [...tr.cells].map((c) => c.innerText.trim())));

test("each vendor shows a price or an explicit coverage limitation", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/rerank-cost-calculator");
  const usd = await rows(page, "calc-rows");
  const cny = await rows(page, "calc-rows-cny");
  expect(usd.map((r) => r[0].replace(/\s*cheapest$/, "")).sort()).toEqual(
    [
      "Alibaba Cloud qwen3-rerank (international)",
      "Cohere Rerank 4 Fast (last listed)",
      "Cohere Rerank 4 Pro (last listed)",
      "Cohere Rerank 5 Fast",
      "Cohere Rerank 5 Pro",
      "Google Vertex AI ranking",
      "Jina Reranker v3.5",
      "Voyage rerank-3",
      "Voyage rerank-3-lite",
      "ZeroEntropy zerank-2 (API closed)",
      "Amazon Bedrock, Amazon Rerank 1.0",
      "Pinecone bge-reranker-v2-m3",
      "Contextual AI Rerank v2",
      "Contextual AI Rerank v2-mini",
    ].sort()
  );
  expect(cny).toHaveLength(3);
  for (const r of usd) expect(r[3]).toMatch(/^(?:\$[\d,.]+|—)$/);
  for (const r of cny) expect(r[3]).toMatch(/^(?:¥[\d,.]+|—)$/);
  await expect(page.locator("#calc-note-cny")).toContainText("Cheapest paid option");
  expect(errors).toEqual([]);
});

for (const locale of [
  {
    route: "/rerank-cost-calculator",
    linkPrefix: "",
    historical: /last listed|API closed/,
    badge: "cheapest",
    note: "Lowest estimate at current listed rates:",
  },
  {
    route: "/zh/rerank-cost-calculator",
    linkPrefix: "/zh",
    historical: /最后公布价|API 已关停/,
    badge: "最便宜",
    note: "按当前公开报价，估算成本最低的是",
  },
]) {
  test(`historical USD rates remain visible without winning the comparison on ${locale.route}`, async ({ page }) => {
    await page.goto(locale.route);
    const usd = page.locator("#calc-rows tr");
    const historical = usd.filter({ hasText: locale.historical });
    const winner = usd.filter({ has: page.getByText(locale.badge, { exact: true }) });

    await expect(historical).toHaveCount(3);
    await expect(historical.filter({ hasText: "ZeroEntropy" }).locator("td").last()).toHaveText("—");
    await expect(winner).toHaveCount(1);
    await expect(winner).not.toContainText(locale.historical);
    await expect(usd.first().locator(".pill")).toHaveText(locale.badge);
    await expect(usd.nth(-3)).toContainText(locale.historical);
    await expect(usd.nth(-2)).toContainText(locale.historical);
    await expect(usd.last()).toContainText(locale.historical);
    const note = page.locator("#calc-note");
    await expect(note).toContainText(locale.note);
    await expect(note).toContainText(await winner.locator("a").innerText());
    await expect(note).not.toContainText(locale.historical);
  });

  test(`cost links retain the page language on ${locale.route}`, async ({ page }) => {
    await page.goto(locale.route);
    const links = page.locator("#calc-rows a, #calc-rows-cny a");
    await expect(links).toHaveCount(17);
    const hrefs = await links.evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")));
    for (const href of hrefs) {
      expect(href).toMatch(new RegExp(`^${locale.linkPrefix}/(?:models|guides)/`));
    }
  });
}

test("Google counts one query per started 100 documents", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  await page.fill("#calc-queries", "1000");
  await page.fill("#calc-topk", "100");
  const at100 = (await rows(page, "calc-rows")).find((r) => r[0].startsWith("Google"));
  expect(at100[2]).toBe("1,000 queries");
  expect(at100[3]).toBe("$1.00");
  await page.fill("#calc-topk", "101");
  const at101 = (await rows(page, "calc-rows")).find((r) => r[0].startsWith("Google"));
  expect(at101[2]).toBe("2,000 queries");
  expect(at101[3]).toBe("$2.00");
});

test("going back from a model link recalculates with the restored workload", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  const passage = page.locator("#calc-passage");
  await passage.press("ControlOrMeta+a");
  await passage.pressSequentially("1000");
  const note = page.locator("#calc-note");
  await expect(note).toContainText("Google Vertex AI ranking at $100.00");

  await page.locator("#calc-rows").getByRole("link", { name: "Google Vertex AI ranking" }).click();
  await expect(page).toHaveURL(/\/models\/#vertex-ai-ranking$/);
  await page.goBack();

  await expect(passage).toHaveValue("1000");
  await expect(note).toContainText("Google Vertex AI ranking at $100.00");
  await expect(page.locator("#calc-summary")).toContainText("5.08B tokens");
});

test("Bedrock and Pinecone count one query or request per started 100 documents", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  await page.fill("#calc-queries", "1000");
  await page.fill("#calc-topk", "100");
  let r = await rows(page, "calc-rows");
  expect(r.find((x) => x[0].startsWith("Amazon Bedrock")).slice(2)).toEqual(["1,000 queries", "$1.00"]);
  expect(r.find((x) => x[0].startsWith("Pinecone")).slice(2)).toEqual(["1,000 requests", "$2.00"]);
  await page.fill("#calc-topk", "250");
  r = await rows(page, "calc-rows");
  expect(r.find((x) => x[0].startsWith("Amazon Bedrock")).slice(2)).toEqual(["3,000 queries", "$3.00"]);
  expect(r.find((x) => x[0].startsWith("Pinecone")).slice(2)).toEqual(["3,000 requests", "$6.00"]);
});

test("Cohere Rerank 5 bills tokens like Voyage, at the same list prices", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  await page.fill("#calc-queries", "1000");
  await page.fill("#calc-topk", "100");
  await page.fill("#calc-passage", "485");
  await page.fill("#calc-query-tokens", "15");
  // 1,000 × 100 × 500 = 50M tokens: $2.50 at $0.05 per 1M, $1.00 at $0.02
  const r = await rows(page, "calc-rows");
  const cost = (name) => r.find((x) => x[0].replace(/\s*cheapest$/, "") === name).slice(2);
  expect(cost("Cohere Rerank 5 Pro")).toEqual(["50.0M tokens", "$2.50"]);
  expect(cost("Cohere Rerank 5 Fast")).toEqual(["50.0M tokens", "$1.00"]);
  expect(cost("Voyage rerank-3")).toEqual(cost("Cohere Rerank 5 Pro"));
  expect(cost("Voyage rerank-3-lite")).toEqual(cost("Cohere Rerank 5 Fast"));
});

test("Jina counts one listwise request, so the query is billed once", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  await page.fill("#calc-queries", "1000");
  await page.fill("#calc-topk", "100");
  await page.fill("#calc-passage", "485");
  await page.fill("#calc-query-tokens", "15");
  const r = await rows(page, "calc-rows");
  const jina = r.find((x) => x[0].startsWith("Jina"));
  const voyage = r.find((x) => x[0].startsWith("Voyage rerank-3") && !x[0].includes("lite"));
  // Jina: 1,000 × (15 + 100 × 485) = 48.5M tokens → $2.43 at $0.05 per 1M.
  expect(jina[2]).toBe("48.5M tokens");
  expect(jina[3]).toBe("$2.43");
  // Voyage bills the query once per document: 1,000 × 100 × 500 = 50M → $2.50.
  expect(voyage[2]).toBe("50.0M tokens");
  expect(voyage[3]).toBe("$2.50");
});

test("long passages warn about qwen3-rerank's 4,000-token limit", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  await expect(page.locator("#calc-note-cny")).not.toContainText("4,000");
  await page.fill("#calc-passage", "4500");
  await expect(page.locator("#calc-rows-cny")).toContainText("qwen3.7 only");
});

test("the Chinese page names the options in Chinese", async ({ page }) => {
  await page.goto("/zh/rerank-cost-calculator");
  const cny = await rows(page, "calc-rows-cny");
  expect(cny.some((r) => r[0].includes("阿里云百炼"))).toBe(true);
  await expect(page.locator("#calc-note-cny")).toContainText("付费方案中最便宜的是");
});

for (const prefix of ["", "/zh"]) {
  test(`self-host budget and integer break-even boundaries on ${prefix || "/"}`, async ({ page }) => {
    await page.goto(prefix + "/rerank-cost-calculator");
    const total = page.locator("#host-total");
    const threshold = (name) => page.locator("#host-rows tr").filter({ hasText: name }).locator("td").last();
    const voyage = threshold(/Voyage rerank-3(?!-lite)/);
    const bedrock = threshold(/Amazon Rerank/);
    const purchase = 1200 / 36 + 730 * 0.1 * 0.12 + 20;
    async function checkBoundary(cell, cost, unit) {
      const first = Number((await cell.innerText()).replaceAll(",", ""));
      expect((first - 1) * unit).toBeLessThan(cost);
      expect(first * unit).toBeGreaterThanOrEqual(cost);
    }
    await expect(total).toContainText("62.09");
    await expect(total).toContainText("0.0006209");
    await checkBoundary(voyage, purchase, 0.0005375);
    await checkBoundary(bedrock, purchase, 0.001);
    await page.locator("#calc-topk").fill("101");
    await checkBoundary(bedrock, purchase, 0.002);
    await page.locator("#calc-topk").fill("50");
    await page.locator("#host-mode").selectOption("hour");
    await expect(total).toContainText("202.50");
    await checkBoundary(voyage, 202.5, 0.0005375);
    await checkBoundary(bedrock, 202.5, 0.001);
    await page.locator("#host-mode").selectOption("month");
    await expect(total).toContainText("202.50");
    await page.locator("#host-included").selectOption("no");
    await expect(total).toContainText("211.26");
    await page.locator("#host-util").fill("0");
    await expect(total).toContainText("207.76");
    await page.locator("#host-qps").fill("10");
    await expect(voyage).toContainText(/capacity|容量不足/);
    await page.locator("#calc-queries").fill("0");
    await expect(total).toContainText("—");
    await page.locator("#host-currency").selectOption("CNY");
    await expect(page.locator("#host-rows")).not.toContainText("Voyage");
    await expect(page.locator("#host-rows")).toContainText(/Unverified|待核实/);
    await page.locator("#host-mode").selectOption("buy");
    await page.locator("#host-years").fill("0");
    await expect(page.locator("#host-rows tr")).toHaveCount(0);
    await expect(total).toContainText(/Depreciation|折旧/);
  });
}

test("stored vectors, complete index and incremental rebuild budget", async ({ page }) => {
  await page.goto("/rerank-cost-calculator");
  await page.locator("#host-panel summary").click();
  await page.locator("#host-arch").selectOption("bread");
  const index = page.locator("#host-index");
  await expect(index).toContainText("3.87 GiB");
  await expect(page.locator("#host-total")).toContainText("subtotal");
  await expect(page.locator("#host-rows tr")).toHaveCount(0);
  await page.locator("#host-segments").fill("10000000");
  await expect(index).toContainText("38.74 GiB");
  await page.locator("#host-factor").fill("2");
  await page.locator("#host-storageRate").fill("0.5");
  await expect(index).toContainText("Estimated index per copy 77.49 GiB");
  await page.locator("#host-measured").fill("50");
  await page.locator("#host-copies").fill("2");
  await page.locator("#host-rebuild").fill("12");
  await page.locator("#host-frequency").fill("0.5");
  await expect(index).toContainText("Measured index per copy 50.00 GiB");
  await expect(page.locator("#host-total")).toContainText("118.09");
  await page.locator("#host-downtime").fill("10");
  await page.locator("#host-qps").fill("1");
  await expect(page.locator("#host-capacity")).toContainText("648,000");
  await page.locator("#host-arch").selectOption("custom");
  await page.locator("#host-bytes").fill("256");
  await expect(index).toContainText("2.38 GiB");
  await page.locator("#host-arch").selectOption("none");
  await expect(page.locator("#host-total")).toContainText("62.09");
});

for (const prefix of ["", "/zh"]) {
  test(`coverage in all comparison views on ${prefix || "/"}`, async ({ page }) => {
    await page.goto(prefix + "/rerank-cost-calculator");
    async function workload(n, d, q) {
      for (const [id, value] of [["topk", n], ["passage", d], ["query-tokens", q]]) {
        await page.locator("#calc-" + id).fill(String(value));
      }
    }
    const row = (name) => page.locator("#calc-rows tr, #calc-rows-cny tr").filter({ hasText: name }).first();
    await workload(100, 2000, 15);
    for (const [name, state] of [["Jina", "truncate"], ["Google", "unknown"], ["Pinecone", "reject"]]) {
      await expect(row(name)).toHaveAttribute("data-state", state);
      await expect(row(name).locator("td").last()).toHaveText("—");
      const reason = (await row(name).locator("td").nth(1).innerText()).split("\n").pop();
      await expect(page.locator("#host-rows tr").filter({ hasText: name })).toContainText(reason);
    }
    await expect(page.locator("#host-rows tr").filter({ hasText: "Voyage rerank-3-lite" })).toContainText("15,408");
    await expect(row("Voyage rerank-3-lite").locator("td").last()).toHaveText("$403.00");
    await expect(page.locator("#calc-note")).not.toContainText(/Jina|Google|Pinecone/);
    await expect(row(/qwen3-rerank.*(international|国际)/)).toHaveAttribute("data-state", "batch");
    for (const [name, n, d, q, state] of [
      ["Jina", 16, 8191, 16, "full"], ["Jina", 16, 8191, 17, "truncate"],
      ["Jina", 1, 8192, 1, "full"], ["Jina", 1, 8193, 1, "truncate"],
      ["Google", 200, 1024, 15, "full"], ["Google", 201, 1024, 15, "batch"],
      ["Google", 1, 1025, 15, "unknown"], ["Pinecone", 1, 1023, 1, "full"],
      ["Pinecone", 1, 1024, 1, "reject"], ["Voyage", 1000, 599, 1, "full"],
      ["Voyage", 1000, 600, 1, "batch"], ["Voyage", 1001, 10, 1, "batch"],
      ["Voyage", 1, 24000, 8000, "full"], ["Voyage", 1, 24000, 8001, "truncate"],
      ["Cohere Rerank 5", 1, 4096, 1, "full"], ["Cohere Rerank 5", 10001, 10, 1, "batch"],
      ["Cohere Rerank 5", 1, 4097, 1, "truncate"], ["Amazon", 1, 511, 1, "full"], ["Amazon", 1, 512, 1, "unknown"],
      [/qwen3-rerank.*(international|国际)/, 1, 4001, 15, "reject"],
      [/qwen3.7.*(Beijing|北京)/, 1, 30001, 15, "reject"],
    ]) {
      await workload(n, d, q);
      await expect(row(name)).toHaveAttribute("data-state", state);
    }
    await workload(1, 140000, 9000);
    await expect(page.locator("#calc-note")).toContainText(/No comparable|暂无可比/);
    await expect(page.locator("#calc-note-cny")).toContainText(/No comparable|暂无可比/);
    await expect(page.locator("#calc-rows .pill, #calc-rows-cny .pill")).toHaveCount(0);
  });
}

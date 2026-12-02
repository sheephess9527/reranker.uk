/* Models comparison table — sort, filter, demo deep links */
(function () {
  const DEMO_MODELS = {
    "jina-reranker": "jinaai/jina-reranker-v1-tiny-en",
    "mxbai-rerank": "mixedbread-ai/mxbai-rerank-xsmall-v1",
    "ms-marco": "Xenova/ms-marco-MiniLM-L-6-v2",
  };

  const table = document.getElementById("models-table");
  const tbody = table?.querySelector("tbody");
  const filterInput = document.getElementById("models-filter");
  const typeFilter = document.getElementById("models-type-filter");
  const archFilter = document.getElementById("models-arch-filter");
  const inputFilter = document.getElementById("models-input-filter");
  const licenseFilter = document.getElementById("models-license-filter");
  const taskFilter = document.getElementById("models-task-filter");
  const languageFilter = document.getElementById("models-language-filter");
  const clearFilters = document.getElementById("models-clear-filters");
  const noMatches = document.getElementById("models-no-matches");
  if (!table || !tbody) return;

  const rows = Array.from(tbody.querySelectorAll("tr"));
  const evidenceByRow = new Map(rows.map((row) => {
    const summary = row.querySelector(".benchmark-summary");
    return [row, {
      summary,
      defaultSummary: summary?.textContent,
      results: Array.from(row.querySelectorAll("[data-benchmark-task]")),
    }];
  }));
  const filters = Object.entries({
    type: typeFilter, arch: archFilter, input: inputFilter,
    license: licenseFilter, task: taskFilter, language: languageFilter,
  });
  const initialParams = new URLSearchParams(location.search);
  for (const [key, select] of filters) {
    const value = initialParams.get(key);
    if (select && Array.from(select.options).some(option => option.value === value)) {
      select.value = value;
    }
  }

  function updateFilterUrl() {
    const url = new URL(location.href);
    for (const [key, select] of filters) {
      if (select && select.value !== "all") url.searchParams.set(key, select.value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, "", url);
  }
  const filterGroup = document.getElementById("benchmark-filters");
  if (filterGroup) filterGroup.hidden = false;

  function isZh() {
    return (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;
  }
  function L(en, zh) {
    return isZh() ? zh : en;
  }

  function rowText(row) {
    return row.textContent.toLowerCase();
  }

  function applyFilters() {
    const q = (filterInput?.value || "").trim().toLowerCase();
    const type = typeFilter?.value || "all";
    const arch = archFilter?.value || "all";
    const input = inputFilter?.value || "all";
    const licence = licenseFilter?.value || "all";
    const task = taskFilter?.value || "all";
    const language = languageFilter?.value || "all";
    const filteringEvidence = task !== "all" || language !== "all";
    rows.forEach((row) => {
      const types = (row.dataset.type || "").split(/\s+/);
      const typeOk = type === "all" || types.includes(type);
      // LightOn reranks pointwise or listwise, so a row can carry both.
      const arches = (row.dataset.arch || "").split(/\s+/);
      const archOk = arch === "all" || arches.includes(arch);
      // data-modal marks the models that also take page images, screenshots or
      // video; every other row ranks text alone.
      const multimodal = row.dataset.modal === "1";
      const inputOk = input === "all" || (input === "multimodal" ? multimodal : !multimodal);
      // data-license is only set where there are weights to license. A hosted-only
      // API has none, so it answers neither licence question.
      const licenceOk = licence === "all" || row.dataset.license === licence;
      const textOk = !q || rowText(row).includes(q);
      const evidence = evidenceByRow.get(row);
      const matching = evidence.results.filter((result) => {
        const match = (task === "all" || result.dataset.benchmarkTask === task) &&
          (language === "all" || result.dataset.evalLanguage === language);
        result.hidden = !match;
        return match;
      });
      if (evidence.summary) {
        evidence.summary.textContent = filteringEvidence
          ? matching.map((result) => result.querySelector(".benchmark-score").textContent).join(" / ")
          : evidence.defaultSummary;
      }
      const benchmarkOk = !filteringEvidence || matching.length > 0;
      row.hidden = !(typeOk && archOk && inputOk && licenceOk && textOk && benchmarkOk);
    });
    const visible = rows.filter((r) => !r.hidden).length;
    if (noMatches) noMatches.hidden = visible !== 0;
    const countEl = document.getElementById("models-count");
    if (countEl) {
      countEl.textContent = L(
        `${visible} of ${rows.length} models`,
        `显示 ${visible} / ${rows.length} 个模型`
      );
    }
  }

  function sortBy(key, dir) {
    const sign = dir === "desc" ? -1 : 1;
    const sorted = rows.slice().sort((a, b) => {
      const av = a.dataset[key] || "";
      const bv = b.dataset[key] || "";
      return av.localeCompare(bv, undefined, { numeric: true, sensitivity: "base" }) * sign;
    });
    sorted.forEach((r) => tbody.appendChild(r));
  }

  let sortKey = "name";
  let sortDir = "asc";

  table.querySelectorAll("th[data-sort]").forEach((th) => {
    th.style.cursor = "pointer";
    th.setAttribute("role", "button");
    th.setAttribute("tabindex", "0");
    const activate = () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = sortDir === "asc" ? "desc" : "asc";
      else {
        sortKey = key;
        sortDir = "asc";
      }
      table.querySelectorAll("th[data-sort]").forEach((h) => {
        h.classList.remove("sort-asc", "sort-desc");
        h.removeAttribute("aria-sort");
      });
      th.classList.add(sortDir === "asc" ? "sort-asc" : "sort-desc");
      th.setAttribute("aria-sort", sortDir === "asc" ? "ascending" : "descending");
      sortBy(sortKey, sortDir);
      applyFilters();
    };
    th.addEventListener("click", activate);
    th.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  if (filterInput) filterInput.addEventListener("input", applyFilters);
  filters.forEach(([, filter]) => filter?.addEventListener("change", () => {
    applyFilters();
    updateFilterUrl();
  }));
  clearFilters?.addEventListener("click", () => {
    if (filterInput) filterInput.value = "";
    filters.forEach(([, filter]) => { if (filter) filter.value = "all"; });
    updateFilterUrl();
    applyFilters();
  });

  rows.forEach((row) => {
    const slug = row.dataset.demo;
    if (!slug || !DEMO_MODELS[slug]) return;
    const cell = row.querySelector(".demo-link-cell");
    if (!cell) return;
    const m = DEMO_MODELS[slug];
    const a = document.createElement("a");
    a.href = `${isZh() ? "/zh" : ""}/demo?m=${encodeURIComponent(m)}`;
    a.className = "btn btn-ghost btn-sm";
    a.textContent = L("Try in demo", "在 Demo 中试用");
    cell.appendChild(a);
  });

  function translateFilterUI() {
    if (filterInput) {
      filterInput.placeholder = L("Filter models…", "筛选模型…");
      filterInput.setAttribute("aria-label", L("Filter models", "筛选模型"));
    }
    if (typeFilter) {
      const map = [
        ["all", "All types", "全部类型"],
        ["open", "Open weights", "开源权重"],
        ["api", "Hosted API", "托管 API"],
        ["browser", "Browser runnable", "浏览器可运行"],
      ];
      map.forEach(([val, en, zh]) => {
        const opt = typeFilter.querySelector(`option[value="${val}"]`);
        if (opt) opt.textContent = L(en, zh);
      });
    }
    if (archFilter) {
      const map = [
        ["all", "All architectures", "全部架构"],
        ["cross-encoder", "Cross-encoder", "Cross-encoder"],
        ["listwise", "Listwise", "Listwise"],
        ["late-interaction", "Late-interaction", "Late-interaction"],
      ];
      map.forEach(([val, en, zh]) => {
        const opt = archFilter.querySelector(`option[value="${val}"]`);
        if (opt) opt.textContent = L(en, zh);
      });
    }
    if (inputFilter) {
      const map = [
        ["all", "All inputs", "全部输入"],
        ["text", "Text only", "仅文本"],
        ["multimodal", "Text + images", "文本 + 图片"],
      ];
      map.forEach(([val, en, zh]) => {
        const opt = inputFilter.querySelector(`option[value="${val}"]`);
        if (opt) opt.textContent = L(en, zh);
      });
      inputFilter.setAttribute("aria-label", L("Filter by what the model ranks", "按模型打分的输入类型筛选"));
      inputFilter.title = L(
        "Some rerankers also rank page images, screenshots or video, not just text.",
        "有些重排序模型除文本外还能给页面图片、截图或视频打分。"
      );
    }
    if (licenseFilter) {
      const map = [
        ["all", "All licences", "全部许可"],
        ["commercial", "Commercial use", "可商用"],
        ["noncommercial", "Non-commercial", "仅限非商用"],
      ];
      map.forEach(([val, en, zh]) => {
        const opt = licenseFilter.querySelector(`option[value="${val}"]`);
        if (opt) opt.textContent = L(en, zh);
      });
      licenseFilter.setAttribute("aria-label", L("Filter open-weight models by licence", "按许可证筛选开源权重模型"));
      licenseFilter.title = L(
        "Applies to open weights only — a hosted API is covered by the vendor's service terms, so hosted-only rows drop out of either licence.",
        "只针对开源权重 —— 托管 API 适用厂商的服务条款，所以在任一许可证下，纯托管行都不会出现。"
      );
    }
    const demoTh = table.querySelector("thead th:last-child");
    if (demoTh && !demoTh.dataset.sort) {
      demoTh.textContent = L("Demo", "Demo");
    }
  }

  function setupComparison() {
    const panel = document.getElementById("candidate-comparison");
    const selected = new Set();
    const controls = new Map();
    const nameOf = row => row.cells[0].querySelector("a")?.textContent || row.dataset.name;
    const saved = new URL(location.href).searchParams.getAll("compare");
    for (const slug of saved) {
      const row = rows.find(item => item.dataset.name === slug);
      if (row && selected.size < 3) selected.add(row);
    }

    function change(row, checked) {
      if (checked && selected.size < 3) selected.add(row);
      else selected.delete(row);
      const url = new URL(location.href);
      url.searchParams.delete("compare");
      for (const item of selected) url.searchParams.append("compare", item.dataset.name);
      history.replaceState(history.state, "", url);
      render();
    }

    for (const row of rows) {
      const box = document.createElement("input");
      box.type = "checkbox";
      box.className = "compare-candidate";
      box.setAttribute("aria-label", L("Compare ", "对比 ") + nameOf(row));
      box.addEventListener("change", () => change(row, box.checked));
      row.cells[0].prepend(box);
      controls.set(row, box);
    }

    function render() {
      for (const [row, box] of controls) {
        box.checked = selected.has(row);
        box.disabled = !box.checked && selected.size === 3;
      }
      panel.hidden = false;
      panel.replaceChildren();
      const heading = document.createElement("h2");
      heading.textContent = L("Compare candidates", "对比候选模型") + " (" + selected.size + "/3)";
      heading.tabIndex = -1;
      panel.append(heading);
      if (selected.size < 2) {
        const hint = document.createElement("p");
        hint.textContent = L("Select two or three model names using the checkboxes in the table.", "在模型表里勾选两到三个候选，即可并排对比。");
        panel.append(hint);
      }
      for (const row of selected) {
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "btn btn-ghost btn-sm";
        remove.textContent = L("Remove ", "移除 ") + nameOf(row);
        remove.addEventListener("click", () => {
          change(row, false);
          panel.querySelector("h2").focus();
        });
        panel.append(remove);
      }
      if (selected.size < 2) return;

      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      wrap.tabIndex = 0;
      const grid = document.createElement("table");
      grid.setAttribute("aria-label", L("Selected model comparison", "已选模型对比"));
      wrap.append(grid);
      panel.append(wrap);
      const header = grid.createTHead().insertRow();
      const body = grid.createTBody();
      function headerCell(tr, title, scope) {
        const cell = document.createElement("th");
        cell.scope = scope;
        cell.textContent = title;
        tr.append(cell);
      }
      headerCell(header, L("Compare", "对比项"), "col");
      for (const row of selected) headerCell(header, nameOf(row), "col");

      function addField(title, fill) {
        const tr = body.insertRow();
        headerCell(tr, title, "row");
        for (const row of selected) fill(tr.insertCell(), row);
      }
      addField(L("Input", "输入"), (cell, row) => {
        cell.textContent = row.dataset.modal === "1" ? L("Text + images", "文本和图像") : L("Text", "文本");
      });
      const delivery = {
        open: L("Self-hosted weights", "自行部署权重"),
        api: L("Hosted API", "托管 API"),
        browser: L("Runs in the browser", "可在浏览器运行"),
      };
      addField(L("Deployment options", "部署方式"), (cell, row) => {
        cell.textContent = row.dataset.type.split(/\s+/).map(type => delivery[type] || type).join(" / ");
      });
      addField(L("Licence / access", "许可与访问方式"), (cell, row) => {
        for (const node of row.cells[2].childNodes) cell.append(node.cloneNode(true));
      });
      for (const [index, title] of [[5, L("Deployment / latency", "部署与延迟")], [6, L("Pricing", "价格")]]) {
        addField(title, (cell, row) => { cell.textContent = row.cells[index].textContent.trim(); });
      }
      const groups = new Map();
      for (const row of selected) {
        for (const result of evidenceByRow.get(row).results) {
          if (!result.hasAttribute("data-comparable")) continue;
          const key = result.dataset.benchmarkProtocol + "/" + result.dataset.evalLanguage;
          if (!groups.has(key)) groups.set(key, new Map());
          const entries = groups.get(key);
          if (!entries.has(row)) entries.set(row, []);
          entries.get(row).push(result);
        }
      }
      let shared = false;
      for (const entries of groups.values()) {
        if (entries.size < 2) continue;
        shared = true;
        addField(L("Same protocol", "相同评测协议"), (cell, row) => {
          cell.textContent = "—";
          if (!entries.has(row)) return;
          cell.replaceChildren();
          for (const result of entries.get(row)) {
            cell.append(result.querySelector(".benchmark-score").cloneNode(true), result.querySelector("a").cloneNode(true));
          }
        });
      }
      if (!shared) {
        const note = document.createElement("p");
        note.textContent = L("These candidates have no shared, documented evaluation protocol in the table.", "表中这些候选没有共同且可比的评测协议。");
        wrap.before(note);
      }
      addField(L("Datasets and candidate pools", "数据集与候选集"), (cell, row) => {
        const results = evidenceByRow.get(row).results;
        for (const result of results) {
          const detail = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = result.querySelector("dd").textContent + " · " + result.dataset.evalLanguage;
          detail.append(summary, result.querySelector("dl").cloneNode(true), result.querySelector("a").cloneNode(true));
          cell.append(detail);
        }
        if (!results.length) {
          cell.textContent = L("See model details for available evidence. ", "可用证据见模型详情。");
          const link = row.cells[0].querySelector("a");
          if (link) cell.append(link.cloneNode(true));
        }
      });
    }
    render();
  }

  setupComparison();

  translateFilterUI();
  applyFilters();

  document.addEventListener("i18n:changed", () => {
    translateFilterUI();
    applyFilters();
    rows.forEach((row) => {
      const slug = row.dataset.demo;
      if (!slug || !DEMO_MODELS[slug]) return;
      const link = row.querySelector(".demo-link-cell a");
      if (link) link.textContent = L("Try in demo", "在 Demo 中试用");
    });
  });
})();
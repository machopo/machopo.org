/* Web Platform Tests dashboard — overview, trends, changes, and 3-level drilldown */
(function () {
  "use strict";

  const DATA_BASE = `${window.MachopoSite.DATA_BASE}wpt`;
  const SUBTEST_PAGE_SIZE = 200;
  const SUBTEST_PAGE_STEP = 500;
  const FILE_PAGE_SIZE = 250;

  const state = {
    latest: null,
    history: null,
    tree: null,
    diff: null,
    subtestLimit: SUBTEST_PAGE_SIZE,
    fileLimit: FILE_PAGE_SIZE,
    activeDiffTab: "regressions",
    expandedDiff: false,
  };

  function getViewParams() {
    const q = window.MachopoSite.getQuery();
    const scope = q.get("scope") === "enrolled" ? "enrolled" : "all";
    const dir = (q.get("dir") || "").replace(/^\/+|\/+$/g, "");
    const test = q.get("test") || "";
    const metric = q.get("metric") === "files" ? "files" : "subtests";
    const status = q.get("status") || "all";
    const search = q.get("q") || "";
    const sort = q.get("sort") || "name";
    const order = q.get("order") === "desc" ? "desc" : "asc";
    const tab = q.get("tab") || "";
    return { scope, dir, test, metric, status, search, sort, order, tab };
  }

  function buildLink(overrides) {
    const cur = getViewParams();
    const next = new URLSearchParams();
    const merged = {
      scope: cur.scope,
      dir: cur.dir,
      test: cur.test,
      metric: cur.metric === "files" ? "files" : "",
      status: cur.status === "all" ? "" : cur.status,
      q: cur.search,
      sort: cur.sort === "name" ? "" : cur.sort,
      order: cur.order === "desc" ? "desc" : "",
      tab: cur.tab,
      ...overrides,
    };
    if (merged.scope === "all") delete merged.scope;
    for (const [k, v] of Object.entries(merged)) {
      if (v !== null && v !== undefined && v !== "") {
        next.set(k, String(v));
      }
    }
    const qs = next.toString();
    return qs ? `./?${qs}` : "./";
  }

  function syncScopeButtons(scope) {
    document.querySelectorAll("#scope-toggle button").forEach((btn) => {
      const active = btn.getAttribute("data-scope") === scope;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderDeltaHtml(deltaVal, label) {
    const D = window.MachopoSite;
    if (deltaVal === null || deltaVal === undefined) {
      return `<span class="delta-flat">${D.escapeHtml(label || "First recorded run")}</span>`;
    }
    if (deltaVal > 0) return `<span class="delta-up num">+${D.formatInt(deltaVal)}</span>`;
    if (deltaVal < 0) return `<span class="delta-down num">${D.formatInt(deltaVal)}</span>`;
    return `<span class="delta-flat num">±0</span>`;
  }

  function renderLegend() {
    const items = [
      ["pass", "Pass"],
      ["fail", "Fail"],
      ["error", "Error"],
      ["timeout", "Timeout"],
      ["crash", "Crash"],
      ["skip", "Skip"],
    ];
    return `<div class="legend-row">${items.map(([k, lbl]) =>
      `<span class="legend-item"><span class="legend-dot seg-${k}"></span>${lbl}</span>`
    ).join("")}</div>`;
  }

  function renderBreadcrumbs(dirPath, testId, scope) {
    const D = window.MachopoSite;
    const scopeLabel = scope === "enrolled" ? "Enrolled WPT" : "All WPT";
    const crumbs = [`<a href="${D.escapeHtml(buildLink({ dir: "", test: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(scopeLabel)}</a>`];
    const parts = dirPath ? dirPath.split("/").filter(Boolean) : [];
    parts.forEach((seg, idx) => {
      const sub = parts.slice(0, idx + 1).join("/");
      const isLast = !testId && idx === parts.length - 1;
      crumbs.push(`<span class="breadcrumb-sep">/</span>`);
      if (isLast) {
        crumbs.push(`<span class="breadcrumb-current mono">${D.escapeHtml(seg)}</span>`);
      } else {
        crumbs.push(`<a class="mono" href="${D.escapeHtml(buildLink({ dir: sub, test: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(seg)}</a>`);
      }
    });
    if (testId) {
      const leaf = testId.split("/").pop() || testId;
      crumbs.push(`<span class="breadcrumb-sep">/</span>`);
      crumbs.push(`<span class="breadcrumb-current mono">${D.escapeHtml(leaf)}</span>`);
    }
    return `<nav class="breadcrumb" aria-label="Breadcrumb">${crumbs.join("")}</nav>`;
  }

  function parentDirOfTest(testId) {
    const clean = testId.split("?", 1)[0].replace(/^\/+/, "");
    const parts = clean.split("/");
    return parts.length > 1 ? parts.slice(0, -1).join("/") : "";
  }

  function sourceFileOfTest(testId) {
    const path = testId.split("?", 1)[0].replace(/^\/+/, "");
    const anyIdx = path.indexOf(".any.");
    if (anyIdx !== -1) return path.slice(0, anyIdx) + ".any.js";
    for (const kind of ["window", "worker"]) {
      const suffix = `.${kind}.html`;
      if (path.endsWith(suffix)) return path.slice(0, -".html".length) + ".js";
    }
    return path;
  }

  function resolveShardForTest(testId, tree) {
    const clean = testId.split("?", 1)[0].replace(/^\/+/, "");
    const parts = clean.split("/");
    if (!tree || !tree.directories) {
      return parts.length > 1 ? parts[0] : "_root";
    }
    if (parts.length === 1) return "_root";
    // Walk up directory hierarchy to find the tightest shard list.
    for (let depth = parts.length - 1; depth >= 1; depth--) {
      const d = parts.slice(0, depth).join("/");
      const node = tree.directories[d];
      if (node && Array.isArray(node.shards) && node.shards.length === 1) {
        return node.shards[0];
      }
    }
    // Fallback for sharded top-level directory.
    const top = parts[0];
    const topNode = tree.directories[top];
    if (topNode && Array.isArray(topNode.shards) && topNode.shards.length > 1) {
      const candidate = parts.length > 2 ? `${top}/${parts[1]}` : `${top}/_root`;
      if (topNode.shards.includes(candidate)) return candidate;
      return topNode.shards[0];
    }
    return top;
  }

  function directShardForDir(dirPath, node) {
    if (!node || !Array.isArray(node.shards) || !node.shards.length) return null;
    if (node.shards.length === 1) return node.shards[0];
    const rootShard = `${dirPath}/_root`;
    if (node.shards.includes(rootShard)) return rootShard;
    return null;
  }

  async function ensureTree() {
    if (state.tree) return state.tree;
    const res = await window.MachopoSite.fetchJson(`${DATA_BASE}/tree.json`);
    if (res.ok && res.data) {
      state.tree = res.data;
      return state.tree;
    }
    return null;
  }

  async function ensureDiff() {
    if (state.diff) return state.diff;
    const res = await window.MachopoSite.fetchJson(`${DATA_BASE}/diff.json`);
    if (res.ok && res.data) {
      state.diff = res.data;
      return state.diff;
    }
    return null;
  }

  function sortDirectoryRows(rows, scope, sortKey, order) {
    const mul = order === "desc" ? -1 : 1;
    return [...rows].sort((a, b) => {
      const af = a[scope].files;
      const bf = b[scope].files;
      const as = a[scope].subtests;
      const bs = b[scope].subtests;
      let cmp = 0;
      if (sortKey === "files_pct") {
        cmp = (af.total ? af.pass / af.total : 0) - (bf.total ? bf.pass / bf.total : 0);
      } else if (sortKey === "subtests_pct") {
        cmp = (as.total ? as.pass / as.total : 0) - (bs.total ? bs.pass / bs.total : 0);
      } else if (sortKey === "files_total") {
        cmp = af.total - bf.total;
      } else if (sortKey === "subtests_total") {
        cmp = as.total - bs.total;
      } else if (sortKey === "crash") {
        cmp = af.crash - bf.crash;
      } else {
        cmp = a.dir.localeCompare(b.dir);
      }
      if (cmp === 0) cmp = a.dir.localeCompare(b.dir);
      return cmp * mul;
    });
  }

  function renderDirTable(rows, scope, params, labelPrefix = "") {
    const D = window.MachopoSite;
    const q = params.search.trim().toLowerCase();
    const visible = rows.filter((r) => {
      if (scope === "enrolled" && r.enrolled.files.total === 0) return false;
      if (q && !r.dir.toLowerCase().includes(q)) return false;
      return true;
    });
    const sorted = sortDirectoryRows(visible, scope, params.sort, params.order);

    const sortArrow = (key) => {
      if (params.sort !== key) return "";
      return params.order === "desc" ? " ↓" : " ↑";
    };

    const body = sorted.length
      ? sorted.map((row) => {
          const f = row[scope].files;
          const s = row[scope].subtests;
          const display = labelPrefix && row.dir.startsWith(labelPrefix)
            ? row.dir.slice(labelPrefix.length)
            : row.dir;
          const crashCell = f.crash > 0
            ? `<span class="badge badge-crash num">${D.formatInt(f.crash)}</span>`
            : `<span style="color:var(--text-faint)" class="num">0</span>`;
          return `
            <tr>
              <td><a class="dir-link" href="${D.escapeHtml(buildLink({ dir: row.dir, test: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(display)}/</a></td>
              <td class="align-right num"><strong>${D.formatPct(s.pass, s.total)}</strong> <span style="color:var(--text-muted)">(${D.formatInt(s.pass)}/${D.formatInt(s.total)})</span></td>
              <td class="align-right num"><strong>${D.formatPct(f.pass, f.total)}</strong> <span style="color:var(--text-muted)">(${D.formatInt(f.pass)}/${D.formatInt(f.total)})</span></td>
              <td style="min-width:150px">${D.renderStackedBar(f)}</td>
              <td class="align-right">${crashCell}</td>
            </tr>
          `;
        }).join("")
      : `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:20px">No matching directories.</td></tr>`;

    return `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th class="sortable" data-sort="name">Directory${sortArrow("name")}</th>
              <th class="sortable align-right" data-sort="subtests_pct">Subtests passing${sortArrow("subtests_pct")}</th>
              <th class="sortable align-right" data-sort="files_pct">Files passing${sortArrow("files_pct")}</th>
              <th>Distribution</th>
              <th class="sortable align-right" data-sort="crash">Crash${sortArrow("crash")}</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    `;
  }

  function renderChangesPanel(latest, params) {
    const D = window.MachopoSite;
    const diffSummary = latest.diff || {
      total_regressions: 0,
      total_improvements: 0,
      total_enroll_candidates: 0,
      regressions: [],
      improvements: [],
      enroll_candidates: [],
    };
    const fullDiff = state.expandedDiff && state.diff ? state.diff : null;
    const regressions = fullDiff ? fullDiff.regressions : diffSummary.regressions;
    const improvements = fullDiff ? fullDiff.improvements : diffSummary.improvements;
    const candidates = fullDiff ? fullDiff.enroll_candidates : diffSummary.enroll_candidates;

    let tab = params.tab || state.activeDiffTab;
    if (!["regressions", "improvements", "enroll"].includes(tab)) {
      tab = diffSummary.total_regressions > 0 ? "regressions" : "enroll";
    }
    if (!params.tab && diffSummary.total_regressions === 0 && diffSummary.total_improvements === 0 && diffSummary.total_enroll_candidates > 0) {
      tab = state.activeDiffTab === "regressions" ? "enroll" : state.activeDiffTab;
    }
    state.activeDiffTab = tab;

    let rowsHtml = "";
    if (tab === "regressions") {
      rowsHtml = regressions.length
        ? `<div class="table-scroll"><table class="data-table"><thead><tr><th>Test</th><th>Previous</th><th>Current</th><th class="align-right">Subtests</th><th class="align-right">Delta</th></tr></thead><tbody>` +
          regressions.map((r) => `
            <tr>
              <td><a class="file-link" href="${D.escapeHtml(buildLink({ test: r.id, dir: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(r.id)}</a> ${r.enrolled ? '<span class="badge badge-accent">enrolled</span>' : ""}</td>
              <td>${D.renderStatusBadge(r.prev_status)}</td>
              <td>${D.renderStatusBadge(r.status)}</td>
              <td class="align-right num">${D.formatInt(r.subtests_pass)} / ${D.formatInt(r.subtests_total)}</td>
              <td class="align-right num delta-down">${D.formatInt(r.delta)}</td>
            </tr>
          `).join("") + `</tbody></table></div>`
        : `<p style="color:var(--text-muted);margin:6px 0">No regressions detected compared to the previous sweep.</p>`;
    } else if (tab === "improvements") {
      rowsHtml = improvements.length
        ? `<div class="table-scroll"><table class="data-table"><thead><tr><th>Test</th><th>Previous</th><th>Current</th><th class="align-right">Subtests</th><th class="align-right">Delta</th></tr></thead><tbody>` +
          improvements.map((r) => `
            <tr>
              <td><a class="file-link" href="${D.escapeHtml(buildLink({ test: r.id, dir: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(r.id)}</a> ${r.enrolled ? '<span class="badge badge-accent">enrolled</span>' : ""}</td>
              <td>${D.renderStatusBadge(r.prev_status)}</td>
              <td>${D.renderStatusBadge(r.status)}</td>
              <td class="align-right num">${D.formatInt(r.subtests_pass)} / ${D.formatInt(r.subtests_total)}</td>
              <td class="align-right num delta-up">+${D.formatInt(r.delta)}</td>
            </tr>
          `).join("") + `</tbody></table></div>`
        : `<p style="color:var(--text-muted);margin:6px 0">No improvements detected compared to the previous sweep.</p>`;
    } else {
      rowsHtml = candidates.length
        ? `<div class="table-scroll"><table class="data-table"><thead><tr><th>Directory (unenrolled, 0 crash)</th><th class="align-right">Files passing</th><th class="align-right">Subtests passing</th></tr></thead><tbody>` +
          candidates.map((c) => `
            <tr>
              <td><a class="dir-link" href="${D.escapeHtml(buildLink({ dir: c.dir, test: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(c.dir)}/</a></td>
              <td class="align-right num"><strong>${(c.file_pass_rate * 100).toFixed(1)}%</strong> (${D.formatInt(c.files_pass)}/${D.formatInt(c.files_total)})</td>
              <td class="align-right num"><strong>${(c.subtest_pass_rate * 100).toFixed(1)}%</strong> (${D.formatInt(c.subtests_pass)}/${D.formatInt(c.subtests_total)})</td>
            </tr>
          `).join("") + `</tbody></table></div>`
        : `<p style="color:var(--text-muted);margin:6px 0">No enroll candidate directories met the threshold in this sweep.</p>`;
    }

    const totalForTab = tab === "regressions"
      ? diffSummary.total_regressions
      : tab === "improvements"
        ? diffSummary.total_improvements
        : diffSummary.total_enroll_candidates;
    const shownForTab = tab === "regressions" ? regressions.length : tab === "improvements" ? improvements.length : candidates.length;
    const moreBtn = !state.expandedDiff && totalForTab > shownForTab
      ? `<div class="load-more-row"><button type="button" class="btn" id="btn-load-full-diff">Load full list (${D.formatInt(totalForTab)} items from diff.json)</button></div>`
      : "";

    return `
      <section class="section-card" id="changes-panel">
        <div class="section-head">
          <h2 class="section-title">Changes &amp; Enroll Candidates</h2>
          <span class="section-meta">Unenrolled directories with ≥5 files, 0 crashes, and ≥70% file or ≥80% subtest pass rate</span>
        </div>
        <div class="tab-row">
          <button type="button" class="tab-btn ${tab === "regressions" ? "active" : ""}" data-diff-tab="regressions">
            Regressions <span class="badge ${diffSummary.total_regressions > 0 ? "badge-fail" : "badge-muted"} num">${D.formatInt(diffSummary.total_regressions)}</span>
          </button>
          <button type="button" class="tab-btn ${tab === "improvements" ? "active" : ""}" data-diff-tab="improvements">
            Improvements <span class="badge ${diffSummary.total_improvements > 0 ? "badge-pass" : "badge-muted"} num">${D.formatInt(diffSummary.total_improvements)}</span>
          </button>
          <button type="button" class="tab-btn ${tab === "enroll" ? "active" : ""}" data-diff-tab="enroll">
            Enroll candidates <span class="badge badge-accent num">${D.formatInt(diffSummary.total_enroll_candidates)}</span>
          </button>
        </div>
        ${rowsHtml}
        ${moreBtn}
      </section>
    `;
  }

  function renderOverview(params) {
    const D = window.MachopoSite;
    const root = document.getElementById("wpt-content");
    const latest = state.latest;
    const run = latest.run;
    const scope = params.scope;
    const bucket = run[scope];
    const files = bucket.files;
    const subtests = bucket.subtests;
    const delta = latest.delta;
    const diffSummary = latest.diff || { total_regressions: 0, total_improvements: 0, total_enroll_candidates: 0 };

    const subDelta = delta ? (scope === "enrolled" ? delta.enrolled_subtests_pass : delta.all_subtests_pass) : null;
    const fileDelta = delta ? (scope === "enrolled" ? delta.enrolled_files_pass : delta.all_files_pass) : null;
    const notEnrolledFiles = Math.max(0, run.all.files.total - run.enrolled.files.total);

    const kpi3Title = scope === "enrolled" ? "Non-passing (enrolled)" : "Non-passing / Unenrolled";
    const kpi3Main = files.crash > 0
      ? `<span style="color:var(--status-crash)">${D.formatInt(files.crash)} crash</span>`
      : `${D.formatInt(files.fail + files.error + files.timeout)} failing`;
    const kpi3Sub = `fail ${D.formatInt(files.fail)} · err ${D.formatInt(files.error)} · timeout ${D.formatInt(files.timeout)} · skip ${D.formatInt(files.skip)}` +
      (scope === "all" ? ` · unenrolled ${D.formatInt(notEnrolledFiles)}` : "");

    root.innerHTML = `
      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Subtests passing</div>
          <div class="kpi-value num">${D.formatPct(subtests.pass, subtests.total)} ${renderDeltaHtml(subDelta, "")}</div>
          <div class="kpi-sub num">${D.formatInt(subtests.pass)} / ${D.formatInt(subtests.total)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Test files passing</div>
          <div class="kpi-value num">${D.formatPct(files.pass, files.total)} ${renderDeltaHtml(fileDelta, "")}</div>
          <div class="kpi-sub num">${D.formatInt(files.pass)} / ${D.formatInt(files.total)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${D.escapeHtml(kpi3Title)}</div>
          <div class="kpi-value num">${kpi3Main}</div>
          <div class="kpi-sub num">${kpi3Sub}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Latest run</div>
          <div class="kpi-value mono" style="font-size:18px">${D.escapeHtml(D.shortRev(run.machopo_rev))}</div>
          <div class="kpi-sub">${D.escapeHtml(D.formatDate(run.timestamp))}<br><span class="mono">${D.escapeHtml(run.machine)} · ${D.escapeHtml(run.profile)} · ${D.escapeHtml(D.formatDuration(run.duration_s))}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Changes &amp; candidates</div>
          <div class="kpi-value num" style="font-size:18px">
            <span class="${diffSummary.total_regressions > 0 ? "delta-down" : "delta-flat"}">${D.formatInt(diffSummary.total_regressions)} reg</span>
            <span class="delta-up">+${D.formatInt(diffSummary.total_improvements)} imp</span>
          </div>
          <div class="kpi-sub"><a href="#changes-panel">${D.formatInt(diffSummary.total_enroll_candidates)} enroll candidates</a></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">${params.metric === "files" ? "Test files passing over time" : "Subtests passing over time"}</h2>
            <span class="section-meta">Solid orange: passing · Dashed gray: total in manifest (${scope === "enrolled" ? "Enrolled" : "All WPT"})</span>
          </div>
          <div class="segmented" role="group" aria-label="Trend metric" id="trend-metric-toggle">
            <button type="button" data-metric="subtests" class="${params.metric === "subtests" ? "active" : ""}">Subtests</button>
            <button type="button" data-metric="files" class="${params.metric === "files" ? "active" : ""}">Test files</button>
          </div>
        </div>
        <div id="wpt-trend-chart"></div>
      </section>

      ${renderChangesPanel(latest, params)}

      <section class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Top-level directories (${D.formatInt((latest.top_dirs || []).length)})</h2>
          </div>
          ${renderLegend()}
        </div>
        <div class="toolbar">
          <div class="toolbar-group">
            <input type="search" class="input input-search" id="dir-search" placeholder="Filter directories (e.g. dom, css, html)…" value="${D.escapeHtml(params.search)}">
          </div>
          <div class="section-meta">Click any directory to drill into subdirectories and test files.</div>
        </div>
        ${renderDirTable(latest.top_dirs || [], scope, params)}
      </section>
    `;

    const runs = (state.history && state.history.runs && state.history.runs.length)
      ? state.history.runs
      : [run];
    window.MachopoCharts.renderWptTrendChart(document.getElementById("wpt-trend-chart"), runs, {
      scope,
      metric: params.metric,
    });

    wireOverviewInteractions();
  }

  async function renderDirectoryView(params) {
    const D = window.MachopoSite;
    const root = document.getElementById("wpt-content");
    root.innerHTML = `${renderBreadcrumbs(params.dir, "", params.scope)}<div class="state-box"><h3>Loading directory…</h3><p class="mono">${D.escapeHtml(params.dir)}/</p></div>`;

    const tree = await ensureTree();
    if (!tree || !tree.directories || !tree.directories[params.dir]) {
      root.innerHTML = `
        ${renderBreadcrumbs(params.dir, "", params.scope)}
        ${D.renderStateBox("Directory not found", `Directory "${params.dir}" is not present in tree.json.`)}
      `;
      wireNavLinks();
      return;
    }

    const node = tree.directories[params.dir];
    const scope = params.scope;
    const filesStats = node[scope].files;
    const subStats = node[scope].subtests;

    const childRows = (node.children || [])
      .filter((c) => tree.directories[c])
      .map((c) => ({ dir: c, ...tree.directories[c] }));

    const shardId = directShardForDir(params.dir, node);
    let directFiles = [];
    let shardErr = null;
    if (shardId) {
      const res = await D.fetchJson(`${DATA_BASE}/dirs/${shardId}.json`);
      if (res.ok && res.data && Array.isArray(res.data.files)) {
        const prefix = params.dir + "/";
        directFiles = res.data.files.filter((rec) => {
          const pdir = parentDirOfTest(rec.id);
          if (childRows.length > 0) {
            return pdir === params.dir;
          }
          return pdir === params.dir || rec.id.replace(/^\/+/, "").startsWith(prefix);
        });
      } else {
        shardErr = res.error || "Failed to load shard";
      }
    }

    const statusFilter = params.status;
    const q = params.search.trim().toLowerCase();
    const filteredFiles = directFiles.filter((rec) => {
      if (scope === "enrolled" && !rec.enrolled) return false;
      const stName = D.statusNameFromCode(rec.status);
      if (statusFilter === "failing") {
        if (stName === "pass" || stName === "skip") return false;
      } else if (statusFilter !== "all" && stName !== statusFilter) {
        return false;
      }
      if (q && !rec.id.toLowerCase().includes(q)) return false;
      return true;
    });

    const shownFiles = filteredFiles.slice(0, state.fileLimit);
    const pills = [
      ["all", "All"],
      ["failing", "Failing"],
      ["pass", "Pass"],
      ["fail", "Fail"],
      ["error", "Error"],
      ["timeout", "Timeout"],
      ["crash", "Crash"],
      ["skip", "Skip"],
    ];

    const filesTableHtml = shardErr
      ? D.renderStateBox("Could not load file details", shardErr)
      : directFiles.length === 0
        ? (childRows.length > 0
            ? `<p style="color:var(--text-muted);margin:0">All tests under <code class="mono">${D.escapeHtml(params.dir)}/</code> live in the subdirectories above.</p>`
            : `<p style="color:var(--text-muted);margin:0">No test files recorded in this directory.</p>`)
        : `
          <div class="toolbar">
            <div class="pill-group" role="group" aria-label="Status filter">
              ${pills.map(([val, lbl]) => `<button type="button" class="pill ${statusFilter === val ? "active" : ""}" data-status-filter="${val}">${lbl}</button>`).join("")}
            </div>
            <div class="toolbar-group">
              <input type="search" class="input input-search" id="file-search" placeholder="Filter test files…" value="${D.escapeHtml(params.search)}">
              <span class="section-meta num">${D.formatInt(filteredFiles.length)} / ${D.formatInt(directFiles.length)} files</span>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Test file</th>
                  <th>Status</th>
                  <th>Type</th>
                  <th>Expected</th>
                  <th class="align-right">Subtests</th>
                  <th class="align-right">Duration</th>
                </tr>
              </thead>
              <tbody>
                ${shownFiles.length ? shownFiles.map((rec) => {
                  const stName = D.statusNameFromCode(rec.status);
                  const expClass = rec.expected === "unexpected" ? "badge-warn" : rec.expected === "disabled" ? "badge-muted" : rec.expected === "expected" ? "badge-pass" : "badge-muted";
                  const shortPath = rec.id.replace(/^\/+/, "").startsWith(params.dir + "/")
                    ? rec.id.replace(/^\/+/, "").slice(params.dir.length + 1)
                    : rec.id;
                  return `
                    <tr>
                      <td><a class="file-link" href="${D.escapeHtml(buildLink({ test: rec.id, dir: "", status: "", q: "" }))}" data-nav>${D.escapeHtml(shortPath)}</a></td>
                      <td>${D.renderStatusBadge(stName)}</td>
                      <td><span class="mono" style="font-size:12px;color:var(--text-muted)">${D.escapeHtml(rec.type)}</span></td>
                      <td><span class="badge ${expClass}">${D.escapeHtml(rec.expected)}</span></td>
                      <td class="align-right num">${D.formatInt(rec.subtests_pass)} / ${D.formatInt(rec.subtests_total)}</td>
                      <td class="align-right num" style="color:var(--text-muted)">${rec.duration_ms ? `${D.formatInt(rec.duration_ms)} ms` : "—"}</td>
                    </tr>
                  `;
                }).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:20px">No matching test files.</td></tr>`}
              </tbody>
            </table>
          </div>
          ${filteredFiles.length > shownFiles.length
            ? `<div class="load-more-row"><button type="button" class="btn" id="btn-more-files">Show more files (${D.formatInt(filteredFiles.length - shownFiles.length)} remaining)</button></div>`
            : ""}
        `;

    root.innerHTML = `
      ${renderBreadcrumbs(params.dir, "", scope)}

      <section class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title mono">${D.escapeHtml(params.dir)}/</h2>
            <span class="section-meta num">
              Subtests: <strong>${D.formatPct(subStats.pass, subStats.total)}</strong> (${D.formatInt(subStats.pass)} / ${D.formatInt(subStats.total)}) ·
              Files: <strong>${D.formatPct(filesStats.pass, filesStats.total)}</strong> (${D.formatInt(filesStats.pass)} / ${D.formatInt(filesStats.total)})
              ${filesStats.crash > 0 ? ` · <span style="color:var(--status-crash);font-weight:650">${D.formatInt(filesStats.crash)} crash</span>` : ""}
            </span>
          </div>
          ${renderLegend()}
        </div>
        ${D.renderStackedBar(filesStats, { large: true })}
      </section>

      ${childRows.length > 0 ? `
        <section class="section-card">
          <div class="section-head">
            <h2 class="section-title">Subdirectories (${D.formatInt(childRows.length)})</h2>
            <input type="search" class="input input-search" id="dir-search" placeholder="Filter subdirectories…" value="${D.escapeHtml(params.search)}">
          </div>
          ${renderDirTable(childRows, scope, params, params.dir + "/")}
        </section>
      ` : ""}

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">${childRows.length > 0 ? "Direct test files" : "Test files"}</h2>
          ${shardId ? `<span class="section-meta mono">shard: ${D.escapeHtml(shardId)}.json</span>` : ""}
        </div>
        ${filesTableHtml}
      </section>
    `;

    wireDirectoryInteractions();
  }

  async function renderTestView(params) {
    const D = window.MachopoSite;
    const root = document.getElementById("wpt-content");
    const testId = params.test.startsWith("/") ? params.test : "/" + params.test;
    const parentDir = parentDirOfTest(testId);

    root.innerHTML = `${renderBreadcrumbs(parentDir, testId, params.scope)}<div class="state-box"><h3>Loading test details…</h3><p class="mono">${D.escapeHtml(testId)}</p></div>`;

    const tree = await ensureTree();
    const shardId = resolveShardForTest(testId, tree);
    const res = await D.fetchJson(`${DATA_BASE}/dirs/${shardId}.json`);
    if (!res.ok || !res.data || !Array.isArray(res.data.files)) {
      root.innerHTML = `
        ${renderBreadcrumbs(parentDir, testId, params.scope)}
        ${D.renderStateBox("Could not load test shard", `Failed to fetch dirs/${shardId}.json (${res.error || "unknown error"}).`)}
      `;
      wireNavLinks();
      return;
    }

    const rec = res.data.files.find((f) => f.id === testId);
    if (!rec) {
      root.innerHTML = `
        ${renderBreadcrumbs(parentDir, testId, params.scope)}
        ${D.renderStateBox("Test file not found", `${testId} was not found in shard ${shardId}.json.`)}
      `;
      wireNavLinks();
      return;
    }

    const stName = D.statusNameFromCode(rec.status);
    const wptRev = (state.latest && state.latest.run && state.latest.run.wpt_rev) || "master";
    const srcFile = sourceFileOfTest(testId);
    const upstreamUrl = `https://github.com/web-platform-tests/wpt/blob/${encodeURIComponent(wptRev)}/${srcFile.split("/").map(encodeURIComponent).join("/")}`;
    const subtests = Array.isArray(rec.subtests) ? rec.subtests : [];

    const filter = params.status;
    const q = params.search.trim().toLowerCase();
    const filtered = subtests.filter((item) => {
      const name = String(item[0] || "");
      const code = item[1];
      const msg = String(item[2] || "");
      const sName = D.statusNameFromCode(code);
      if (filter === "failing" && sName === "pass") return false;
      if (filter === "pass" && sName !== "pass") return false;
      if (filter !== "all" && filter !== "failing" && filter !== "pass" && sName !== filter) return false;
      if (q && !name.toLowerCase().includes(q) && !msg.toLowerCase().includes(q)) return false;
      return true;
    });

    const shown = filtered.slice(0, state.subtestLimit);
    const pills = [
      ["all", `All (${D.formatInt(subtests.length)})`],
      ["failing", `Failing (${D.formatInt(subtests.filter((s) => s[1] !== 0).length)})`],
      ["pass", `Passing (${D.formatInt(subtests.filter((s) => s[1] === 0).length)})`],
    ];

    const subtestBody = subtests.length === 0
      ? `<p style="color:var(--text-muted);margin:0">No individual subtests (single-outcome ${D.escapeHtml(rec.type)} test; counted as 1 unit).</p>`
      : `
        <div class="toolbar">
          <div class="pill-group" role="group" aria-label="Subtest filter">
            ${pills.map(([val, lbl]) => `<button type="button" class="pill ${filter === val ? "active" : ""}" data-status-filter="${val}">${lbl}</button>`).join("")}
          </div>
          <div class="toolbar-group">
            <input type="search" class="input input-search" id="subtest-search" placeholder="Search subtests or assertion messages…" value="${D.escapeHtml(params.search)}">
            <span class="section-meta num">Showing ${D.formatInt(shown.length)} of ${D.formatInt(filtered.length)}</span>
          </div>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:95px">Status</th>
                <th>Subtest &amp; message</th>
              </tr>
            </thead>
            <tbody>
              ${shown.length ? shown.map((item) => {
                const name = item[0] || "(unnamed subtest)";
                const sName = D.statusNameFromCode(item[1]);
                const msg = item[2] ? `<pre class="subtest-msg">${D.escapeHtml(item[2])}</pre>` : "";
                return `
                  <tr>
                    <td style="vertical-align:top">${D.renderStatusBadge(sName)}</td>
                    <td>
                      <div style="font-weight:500;word-break:break-word">${D.escapeHtml(name)}</div>
                      ${msg}
                    </td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="2" style="text-align:center;color:var(--text-muted);padding:20px">No matching subtests.</td></tr>`}
            </tbody>
          </table>
        </div>
        ${filtered.length > shown.length
          ? `<div class="load-more-row"><button type="button" class="btn" id="btn-more-subtests">Show ${D.formatInt(Math.min(SUBTEST_PAGE_STEP, filtered.length - shown.length))} more (${D.formatInt(filtered.length - shown.length)} remaining)</button></div>`
          : ""}
      `;

    root.innerHTML = `
      ${renderBreadcrumbs(parentDir, testId, params.scope)}

      <section class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title mono" style="word-break:break-all">${D.escapeHtml(testId)}</h2>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px">
              ${D.renderStatusBadge(stName)}
              <span class="badge badge-muted mono">${D.escapeHtml(rec.type)}</span>
              <span class="badge ${rec.enrolled ? "badge-accent" : "badge-muted"}">${rec.enrolled ? "enrolled" : "unenrolled"}</span>
              <span class="badge ${rec.expected === "unexpected" ? "badge-warn" : "badge-muted"}">expected: ${D.escapeHtml(rec.expected)}</span>
              <span class="section-meta num">Subtests: <strong>${D.formatInt(rec.subtests_pass)} / ${D.formatInt(rec.subtests_total)}</strong></span>
              <span class="section-meta num">Duration: ${rec.duration_ms ? `${D.formatInt(rec.duration_ms)} ms` : "—"}</span>
            </div>
          </div>
          <a class="btn" href="${D.escapeHtml(upstreamUrl)}" target="_blank" rel="noopener">View source in WPT ↗</a>
        </div>
        ${rec.message ? `<pre class="subtest-msg">${D.escapeHtml(rec.message)}</pre>` : ""}
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">Subtests</h2>
          <span class="section-meta mono">shard: ${D.escapeHtml(shardId)}.json</span>
        </div>
        ${subtestBody}
      </section>
    `;

    wireTestInteractions();
  }

  function wireNavLinks() {
    document.querySelectorAll("a[data-nav]").forEach((link) => {
      link.addEventListener("click", (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
        ev.preventDefault();
        state.subtestLimit = SUBTEST_PAGE_SIZE;
        state.fileLimit = FILE_PAGE_SIZE;
        window.history.pushState(null, "", link.getAttribute("href"));
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
  }

  function wireDirSortAndSearch() {
    const D = window.MachopoSite;
    const searchEl = document.getElementById("dir-search");
    if (searchEl) {
      let timer = null;
      searchEl.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          D.updateQuery({ q: searchEl.value.trim() || null });
          renderCurrentView();
          const nextEl = document.getElementById("dir-search");
          if (nextEl) {
            nextEl.focus();
            nextEl.setSelectionRange(nextEl.value.length, nextEl.value.length);
          }
        }, 120);
      });
    }
    document.querySelectorAll("th.sortable[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.getAttribute("data-sort");
        const cur = getViewParams();
        const nextOrder = cur.sort === key && cur.order === "asc" ? "desc" : (key === "name" ? "asc" : "desc");
        D.updateQuery({ sort: key === "name" ? null : key, order: nextOrder === "asc" ? null : nextOrder });
        renderCurrentView();
      });
    });
  }

  function wireOverviewInteractions() {
    const D = window.MachopoSite;
    wireNavLinks();
    wireDirSortAndSearch();

    document.querySelectorAll("#trend-metric-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.getAttribute("data-metric");
        D.updateQuery({ metric: m === "files" ? "files" : null });
        renderCurrentView();
      });
    });

    document.querySelectorAll("button[data-diff-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-diff-tab");
        state.activeDiffTab = tab;
        D.updateQuery({ tab });
        renderCurrentView();
      });
    });

    const loadFullBtn = document.getElementById("btn-load-full-diff");
    if (loadFullBtn) {
      loadFullBtn.addEventListener("click", async () => {
        loadFullBtn.disabled = true;
        loadFullBtn.textContent = "Loading diff.json…";
        await ensureDiff();
        state.expandedDiff = true;
        renderCurrentView();
      });
    }
  }

  function wireDirectoryInteractions() {
    const D = window.MachopoSite;
    wireNavLinks();
    wireDirSortAndSearch();

    document.querySelectorAll("button[data-status-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-status-filter");
        state.fileLimit = FILE_PAGE_SIZE;
        D.updateQuery({ status: val === "all" ? null : val });
        renderCurrentView();
      });
    });

    const fileSearch = document.getElementById("file-search");
    if (fileSearch) {
      let timer = null;
      fileSearch.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.fileLimit = FILE_PAGE_SIZE;
          D.updateQuery({ q: fileSearch.value.trim() || null });
          renderCurrentView();
          const nextEl = document.getElementById("file-search");
          if (nextEl) {
            nextEl.focus();
            nextEl.setSelectionRange(nextEl.value.length, nextEl.value.length);
          }
        }, 120);
      });
    }

    const moreBtn = document.getElementById("btn-more-files");
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        state.fileLimit += FILE_PAGE_SIZE;
        renderCurrentView();
      });
    }
  }

  function wireTestInteractions() {
    const D = window.MachopoSite;
    wireNavLinks();

    document.querySelectorAll("button[data-status-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-status-filter");
        state.subtestLimit = SUBTEST_PAGE_SIZE;
        D.updateQuery({ status: val === "all" ? null : val });
        renderCurrentView();
      });
    });

    const subSearch = document.getElementById("subtest-search");
    if (subSearch) {
      let timer = null;
      subSearch.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.subtestLimit = SUBTEST_PAGE_SIZE;
          D.updateQuery({ q: subSearch.value.trim() || null });
          renderCurrentView();
          const nextEl = document.getElementById("subtest-search");
          if (nextEl) {
            nextEl.focus();
            nextEl.setSelectionRange(nextEl.value.length, nextEl.value.length);
          }
        }, 120);
      });
    }

    const moreBtn = document.getElementById("btn-more-subtests");
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        state.subtestLimit += SUBTEST_PAGE_STEP;
        renderCurrentView();
      });
    }
  }

  async function renderCurrentView() {
    const params = getViewParams();
    syncScopeButtons(params.scope);
    if (!state.latest || !state.latest.run) {
      return;
    }
    if (params.test) {
      await renderTestView(params);
    } else if (params.dir) {
      await renderDirectoryView(params);
    } else {
      renderOverview(params);
    }
  }

  async function initWpt() {
    const D = window.MachopoSite;
    const root = document.getElementById("wpt-content");

    document.querySelectorAll("#scope-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextScope = btn.getAttribute("data-scope");
        D.updateQuery({ scope: nextScope === "all" ? null : nextScope });
        renderCurrentView();
      });
    });

    window.addEventListener("popstate", () => {
      state.subtestLimit = SUBTEST_PAGE_SIZE;
      state.fileLimit = FILE_PAGE_SIZE;
      renderCurrentView();
    });

    const [latestRes, historyRes] = await Promise.all([
      D.fetchJson(`${DATA_BASE}/latest.json`),
      D.fetchJson(`${DATA_BASE}/history.json`),
    ]);

    if (!latestRes.ok || !latestRes.data || !latestRes.data.run) {
      root.innerHTML = D.renderStateBox(
        "No WPT data available",
        latestRes.ok ? "The latest WPT dataset is empty." : `Could not load ${DATA_BASE}/latest.json (${latestRes.error}).`,
        "Run `python3 scripts/metrics.py wpt-full` to generate data."
      );
      return;
    }

    state.latest = latestRes.data;
    state.history = historyRes.ok ? historyRes.data : { runs: [latestRes.data.run] };

    const run = state.latest.run;
    const foot = document.getElementById("wpt-footer-meta");
    if (foot) {
      foot.textContent = `Updated ${D.formatDate(run.timestamp)} · machopo ${D.shortRev(run.machopo_rev)} · WPT ${D.shortRev(run.wpt_rev)}`;
    }

    await renderCurrentView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWpt);
  } else {
    initWpt();
  }
})();

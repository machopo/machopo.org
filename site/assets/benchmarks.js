/* Speedometer 3.1 interactive benchmarks view for machopo.org */
(function () {
  "use strict";

  const DATA_BASE = "../data/benchmarks";

  const state = {
    latest: null,
    history: null,
    expandedSuites: new Set(),
  };

  function getViewParams() {
    const q = window.MachopoSite.getQuery();
    const machine = q.get("machine") || "";
    const chart = q.get("chart") === "ratio" ? "ratio" : "score";
    const metric = ["total", "sync", "async"].includes(q.get("metric")) ? q.get("metric") : "total";
    const stat = ["median", "p95", "min", "first"].includes(q.get("stat")) ? q.get("stat") : "median";
    const sort = ["ratio_desc", "ratio_asc", "machopo_desc", "chrome_desc", "name"].includes(q.get("sort"))
      ? q.get("sort")
      : "ratio_desc";
    const show = ["all", "regressions", "invalid"].includes(q.get("show")) ? q.get("show") : "all";
    const search = q.get("q") || "";
    return { machine, chart, metric, stat, sort, show, search };
  }

  function sumSubtestPhase(tests, key) {
    if (!Array.isArray(tests) || !tests.length) return null;
    let total = 0;
    let count = 0;
    for (const t of tests) {
      const val = t[key];
      if (val !== null && val !== undefined && Number.isFinite(Number(val))) {
        total += Number(val);
        count += 1;
      }
    }
    return count > 0 ? total : null;
  }

  function extractSuiteValues(suite, metric, stat) {
    const D = window.MachopoSite;
    if (!suite || !suite.valid) {
      return { valid: false, machopoMs: null, chromeMs: null, speed: null };
    }
    if (metric === "sync") {
      const m = sumSubtestPhase(suite.tests, "machopo_sync_ms");
      const c = sumSubtestPhase(suite.tests, "chrome_sync_ms");
      return { valid: true, machopoMs: m, chromeMs: c, speed: m && c != null ? c / m : null };
    }
    if (metric === "async") {
      const m = sumSubtestPhase(suite.tests, "machopo_async_ms");
      const c = sumSubtestPhase(suite.tests, "chrome_async_ms");
      return { valid: true, machopoMs: m, chromeMs: c, speed: m && c != null ? c / m : null };
    }
    const mKey = `machopo_${stat}_ms`;
    const cKey = `chrome_${stat}_ms`;
    const m = suite[mKey] != null ? Number(suite[mKey]) : null;
    const c = suite[cKey] != null ? Number(suite[cKey]) : null;
    const speed = stat === "median" && suite.ratio != null
      ? D.timeRatioToSpeed(suite.ratio)
      : (m && c != null ? c / m : null);
    return { valid: true, machopoMs: m, chromeMs: c, speed };
  }

  function renderMachinePicker(machines, selectedId) {
    const D = window.MachopoSite;
    const wrap = document.getElementById("machine-picker-wrap");
    if (!wrap) return;
    const ids = Object.keys(machines || {});
    if (!ids.length) {
      wrap.innerHTML = "";
      return;
    }
    const options = ids.map((id) => {
      const info = machines[id] || {};
      const label = info.label || id;
      return `<option value="${D.escapeHtml(id)}" ${id === selectedId ? "selected" : ""}>${D.escapeHtml(label)}</option>`;
    }).join("");
    wrap.innerHTML = `
      <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--text-muted)">
        <span>Machine</span>
        <select class="select" id="machine-select" aria-label="Select hardware machine">${options}</select>
      </label>
    `;
    const sel = document.getElementById("machine-select");
    if (sel) {
      sel.addEventListener("change", () => {
        state.expandedSuites.clear();
        D.updateQuery({ machine: sel.value });
        renderCurrent();
      });
    }
  }

  function renderSuiteDetail(name, suite, base) {
    const D = window.MachopoSite;
    const baseShort = (base && base.shortName) || "Chrome";
    if (!suite.valid) {
      const reasons = [];
      if (suite.status && suite.status !== "done") reasons.push(`status: ${suite.status}`);
      if (Array.isArray(suite.problems) && suite.problems.length) reasons.push(suite.problems.join("; "));
      if (suite.error) reasons.push(suite.error);
      return `<div class="suite-detail"><div class="alert alert-danger" style="margin:0"><strong>Invalid suite:</strong> ${D.escapeHtml(reasons.join(" · ") || "Did not produce valid measurements.")}</div></div>`;
    }

    const mem = suite.memory_by_process_mib;
    const memHtml = mem
      ? `<span>Peak RAM: <strong class="num">${mem.total != null ? mem.total.toFixed(1) : "—"} MiB</strong> (browser ${mem.browser != null ? mem.browser.toFixed(1) : "—"} + renderer ${mem.renderer != null ? mem.renderer.toFixed(1) : "—"})</span>`
      : (suite.peak_memory_mib != null ? `<span>Peak RAM: <strong class="num">${suite.peak_memory_mib.toFixed(1)} MiB</strong></span>` : "");

    const statsHtml = `
      <div class="suite-detail-meta num">
        <span>machopo median <strong>${D.formatMs(suite.machopo_median_ms)}</strong> · p95 ${D.formatMs(suite.machopo_p95_ms)} · min ${D.formatMs(suite.machopo_min_ms)} · first ${D.formatMs(suite.machopo_first_ms)}</span>
        ${suite.chrome_median_ms != null ? `<span>${D.escapeHtml(baseShort)} median <strong>${D.formatMs(suite.chrome_median_ms)}</strong> · p95 ${D.formatMs(suite.chrome_p95_ms)} · min ${D.formatMs(suite.chrome_min_ms)}</span>` : ""}
        ${memHtml}
      </div>
    `;

    const tests = Array.isArray(suite.tests) ? suite.tests : [];
    if (!tests.length) {
      return `<div class="suite-detail">${statsHtml}<p style="margin:0;color:var(--text-muted);font-size:12.5px">No per-sub-test breakdown recorded for ${D.escapeHtml(name)}.</p></div>`;
    }

    const rows = tests.map((t) => {
      const mTotal = (t.machopo_sync_ms || 0) + (t.machopo_async_ms || 0);
      const cTotal = (t.chrome_sync_ms != null || t.chrome_async_ms != null)
        ? (t.chrome_sync_ms || 0) + (t.chrome_async_ms || 0)
        : null;
      const speed = t.ratio != null ? D.timeRatioToSpeed(t.ratio) : (mTotal > 0 && cTotal != null ? cTotal / mTotal : null);
      return `
        <tr>
          <td class="mono" style="font-size:12px">${D.escapeHtml(t.name)}</td>
          <td class="align-right num">${D.formatMs(t.machopo_sync_ms)}</td>
          <td class="align-right num">${D.formatMs(t.machopo_async_ms)}</td>
          <td class="align-right num">${D.formatMs(t.chrome_sync_ms)}</td>
          <td class="align-right num">${D.formatMs(t.chrome_async_ms)}</td>
          <td class="align-right"><span class="badge ${D.speedBadgeClass(speed)} num">${D.formatRatio(speed)}</span></td>
        </tr>
      `;
    }).join("");

    return `
      <div class="suite-detail">
        ${statsHtml}
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Sub-test</th>
                <th class="align-right">machopo Sync</th>
                <th class="align-right">machopo Async</th>
                <th class="align-right">${D.escapeHtml(baseShort)} Sync</th>
                <th class="align-right">${D.escapeHtml(baseShort)} Async</th>
                <th class="align-right">Speed</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderHowWeMeasure(entry, machineInfo, base) {
    const D = window.MachopoSite;
    const env = entry.environment || {};
    const fields = [
      ["Machine", (machineInfo && machineInfo.label) || entry.machine_id],
      ["OS", env.os || (machineInfo && machineInfo.os) || "—"],
      ["CPU", env.cpu || (machineInfo && machineInfo.cpu) || "—"],
      ["Cores / Affinity", env.cores != null ? `${env.cores} cores (${env.cpus || "all"})` : "—"],
      ["GPU", env.gpu || (machineInfo && machineInfo.gpu) || "—"],
      ["Power", env.power || "—"],
      ["Renderers", env.renderers || "—"],
      ["Machopo build", `${entry.profile || env.profile || "perf"} (ThinLTO, no PGO)`],
      ["Machopo commit", entry.machopo_rev || env.machopo || "—"],
      ["Baseline browser", `${base.name} ${base.version} (${base.buildDesc})`],
      ["Iterations", entry.iterations != null ? String(entry.iterations) : "—"],
      ["Measured at", D.formatDate(entry.timestamp)],
    ];

    return `
      <details class="method-box">
        <summary>How we measure</summary>
        <p style="margin:10px 0 0;color:var(--text-muted);font-size:13px">
          Both Machopo (<code>--remote-debugging-pipe --headless</code>, <code>perf</code> profile: ThinLTO, no PGO) and
          ${D.escapeHtml(base.name)} ${D.escapeHtml(base.version)} (${D.escapeHtml(base.buildDesc)},
          <code>--headless=new --remote-debugging-pipe</code>) run each Speedometer 3.1 suite back-to-back in a fresh
          browser process on the same isolated hardware, with DOM summary validation against ${D.escapeHtml(base.shortName)}'s first iteration on every suite.
          Suite numbers report the median across iterations (with p95, min, and first iteration also captured).
          The composite Speedometer 3.1 score is computed as <code>1000 / geomean(suite_medians)</code> when all 20 default suites are valid;
          if any suite is invalid, the composite score is reported as <code>N/A</code> and only the valid subset's
          relative speed (<code>${D.escapeHtml(base.shortName)} / Machopo</code> geometric mean; &gt;1.00× means Machopo is faster, higher is better) is shown. Each historical point records
          its exact comparison browser, version, and PGO mode; a &gt;5% shift on the same machine, browser, and version
          triggers a baseline drift warning, and a &gt;5% suite slowdown triggers a regression alert.
        </p>
        <dl class="method-grid">
          ${fields.map(([k, v]) => `<div class="method-item"><dt>${D.escapeHtml(k)}</dt><dd>${D.escapeHtml(v)}</dd></div>`).join("")}
        </dl>
      </details>
    `;
  }

  function renderCurrent() {
    const D = window.MachopoSite;
    const root = document.getElementById("bench-content");
    const latest = state.latest;
    if (!latest || !latest.by_machine || !Object.keys(latest.by_machine).length) {
      root.innerHTML = D.renderStateBox(
        "No Speedometer 3.1 data available",
        "No benchmark runs have been exported yet.",
        "Run `python3 scripts/bench.py speedometer` then `python3 scripts/metrics.py bench-export`."
      );
      return;
    }

    const params = getViewParams();
    const machineIds = Object.keys(latest.by_machine);
    const selectedId = latest.by_machine[params.machine]
      ? params.machine
      : (latest.default_machine && latest.by_machine[latest.default_machine] ? latest.default_machine : machineIds[0]);

    renderMachinePicker(latest.machines || {}, selectedId);

    const entry = latest.by_machine[selectedId];
    const base = D.baselineInfo(entry);
    const machineInfo = (latest.machines && latest.machines[selectedId]) || { label: selectedId };
    const machineRuns = ((state.history && state.history.runs) || []).filter((r) => r.machine_id === selectedId);
    const regressions = Array.isArray(entry.regressions) ? entry.regressions : [];
    const regNames = new Set(regressions.map((r) => r.suite));

    const subEl = document.getElementById("bench-subtitle");
    if (subEl) {
      subEl.textContent = `Hardware-isolated performance tracking against ${base.name} ${base.version} (${base.buildDesc}).`;
    }
    const foot = document.getElementById("bench-footer-meta");
    if (foot) {
      foot.textContent = `Updated ${D.formatDate(entry.timestamp)} · ${machineInfo.label || selectedId} · machopo ${D.shortRev(entry.machopo_rev)} (no PGO) · ${base.shortName} ${base.version} (${base.pgoTag})`;
    }

    // Alerts.
    let alertsHtml = "";
    if (entry.chrome_baseline_drift) {
      let driftPct = "";
      if (entry.chrome_drift_pct != null && Number.isFinite(Number(entry.chrome_drift_pct))) {
        const v = Number(entry.chrome_drift_pct);
        driftPct = ` (${v > 0 ? "+" : ""}${v.toFixed(1)}%)`;
      }
      alertsHtml += `
        <div class="alert alert-warn">
          <strong>${D.escapeHtml(base.shortName)} baseline drift detected${D.escapeHtml(driftPct)}:</strong>
          ${D.escapeHtml(base.shortName)}'s own score shifted more than 5% on the same machine and version (${D.escapeHtml(base.version)}),
          indicating background load, thermal throttling, or power profile changes. Treat absolute millisecond changes cautiously.
        </div>
      `;
    }
    if (regressions.length > 0) {
      const topList = regressions.slice(0, 6).map((r) => {
        if (r.reason) {
          return `<code>${D.escapeHtml(r.suite)}</code> (${D.escapeHtml(r.reason)})`;
        }
        const pct = r.ratio_change_pct != null ? r.ratio_change_pct : r.machopo_change_pct;
        if (pct != null && Number.isFinite(Number(pct))) {
          const v = Number(pct);
          return `<code>${D.escapeHtml(r.suite)}</code> (${v > 0 ? "+" : ""}${v.toFixed(1)}%)`;
        }
        return `<code>${D.escapeHtml(r.suite)}</code>`;
      }).join(", ");
      alertsHtml += `
        <div class="alert alert-danger">
          <strong>${D.formatInt(regressions.length)} suite regression${regressions.length === 1 ? "" : "s"} (&gt;5% vs previous run on this machine):</strong>
          ${topList}${regressions.length > 6 ? "…" : ""}
        </div>
      `;
    }

    // KPI cards.
    const scoreText = entry.score_machopo != null ? entry.score_machopo.toFixed(2) : "N/A";
    const scoreSub = entry.score_machopo != null
      ? `${entry.valid_suites}/${entry.total_suites} valid suites · ${entry.iterations} iterations · higher is better`
      : `Partial run (${entry.valid_suites}/${entry.total_suites} valid suites) — composite score requires all 20`;
    const speed = D.timeRatioToSpeed(entry.ratio_geomean);
    const speedText = D.formatRatio(speed);
    const speedBadge = speed != null
      ? `<span class="badge ${D.speedBadgeClass(speed)}">${speed >= 1 ? "faster" : `vs ${D.escapeHtml(base.shortName)}`}</span>`
      : "";
    const chromeSub = entry.score_chrome != null
      ? `${base.shortName} ${entry.score_chrome.toFixed(2)} (v${base.version}, ${base.pgoTag}) · higher is better`
      : `${base.shortName} v${base.version} (${base.pgoTag}) · higher is better`;
    const memText = entry.peak_memory_mib != null ? `${entry.peak_memory_mib.toFixed(1)} MiB` : "—";

    // Prepare suite rows.
    const suitesMap = entry.suites || {};
    const suiteItems = Object.entries(suitesMap).map(([name, suite]) => {
      const vals = extractSuiteValues(suite, params.metric, params.stat);
      return {
        name,
        suite,
        regressed: regNames.has(name),
        ...vals,
      };
    });

    const q = params.search.trim().toLowerCase();
    const filtered = suiteItems.filter((item) => {
      if (params.show === "regressions" && !item.regressed) return false;
      if (params.show === "invalid" && item.valid) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (a.valid !== b.valid) return a.valid ? -1 : 1;
      if (params.sort === "name") return a.name.localeCompare(b.name);
      if (params.sort === "ratio_asc") return (b.speed ?? -1) - (a.speed ?? -1);
      if (params.sort === "machopo_desc") return (b.machopoMs ?? -1) - (a.machopoMs ?? -1);
      if (params.sort === "chrome_desc") return (b.chromeMs ?? -1) - (a.chromeMs ?? -1);
      return (a.speed ?? Infinity) - (b.speed ?? Infinity);
    });

    const maxMs = Math.max(
      1,
      ...filtered.filter((x) => x.valid).flatMap((x) => [x.machopoMs || 0, x.chromeMs || 0])
    );

    const rowsHtml = filtered.length
      ? filtered.map((item) => {
          const isOpen = state.expandedSuites.has(item.name);
          const regBadge = item.regressed ? `<span class="badge badge-fail">regression</span>` : "";
          let middleHtml = "";
          let rightHtml = "";

          if (!item.valid) {
            const errText = item.suite.error || (Array.isArray(item.suite.problems) && item.suite.problems[0]) || item.suite.status || "invalid";
            middleHtml = `<div style="color:var(--status-fail);font-size:12.5px;font-weight:600">error: ${D.escapeHtml(errText)}</div>`;
            rightHtml = `<span class="badge badge-fail">INVALID</span>`;
          } else {
            const mPct = item.machopoMs != null ? Math.min(100, (item.machopoMs / maxMs) * 100) : 0;
            const cPct = item.chromeMs != null ? Math.min(100, (item.chromeMs / maxMs) * 100) : 0;
            middleHtml = `
              <div class="dual-bars">
                <div class="bar-line">
                  <span class="bar-tag">machopo</span>
                  <div class="bar-track"><div class="bar-fill bar-fill-machopo" style="width:${mPct.toFixed(2)}%"></div></div>
                  <span class="bar-ms num">${D.formatMs(item.machopoMs)}</span>
                </div>
                <div class="bar-line">
                  <span class="bar-tag">${D.escapeHtml(base.shortName)}</span>
                  <div class="bar-track"><div class="bar-fill bar-fill-chrome" style="width:${cPct.toFixed(2)}%"></div></div>
                  <span class="bar-ms num">${D.formatMs(item.chromeMs)}</span>
                </div>
              </div>
            `;
            const memNote = item.suite.peak_memory_mib != null
              ? `<span class="num" style="font-size:11px;color:var(--text-faint)">${item.suite.peak_memory_mib.toFixed(0)} MiB</span>`
              : "";
            rightHtml = `<span class="badge ${D.speedBadgeClass(item.speed)} num">${D.formatRatio(item.speed)}</span>${memNote}`;
          }

          return `
            <div class="suite-row ${isOpen ? "expanded" : ""}" data-suite-row="${D.escapeHtml(item.name)}">
              <div class="suite-summary" role="button" tabindex="0" aria-expanded="${isOpen ? "true" : "false"}" data-suite-toggle="${D.escapeHtml(item.name)}">
                <div class="suite-name-col">
                  <span class="suite-chevron" aria-hidden="true">▸</span>
                  <span class="suite-name">${D.escapeHtml(item.name)}</span>
                  ${regBadge}
                </div>
                <div>${middleHtml}</div>
                <div class="suite-ratio-col">${rightHtml}</div>
              </div>
              ${isOpen ? renderSuiteDetail(item.name, item.suite, base) : ""}
            </div>
          `;
        }).join("")
      : `<div style="padding:22px;text-align:center;color:var(--text-muted)">No suites match the current filter.</div>`;

    const statDisabled = params.metric !== "total";

    root.innerHTML = `
      ${alertsHtml}

      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">machopo Speedometer 3.1</div>
          <div class="kpi-value num">${D.escapeHtml(scoreText)}</div>
          <div class="kpi-sub">${D.escapeHtml(scoreSub)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Speed vs ${D.escapeHtml(base.shortName)}</div>
          <div class="kpi-value num">${D.escapeHtml(speedText)} ${speedBadge}</div>
          <div class="kpi-sub">${D.escapeHtml(chromeSub)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Peak memory &amp; build</div>
          <div class="kpi-value num">${D.escapeHtml(memText)}</div>
          <div class="kpi-sub mono">${D.escapeHtml(D.shortRev(entry.machopo_rev))} · ${D.escapeHtml(entry.profile)} (no PGO) · ${D.escapeHtml(D.formatShortDate(entry.timestamp))}</div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">${params.chart === "ratio" ? `Relative speed vs ${D.escapeHtml(base.shortName)} over time` : "Speedometer 3.1 score over time"}</h2>
            <span class="section-meta">${D.escapeHtml(machineInfo.label || selectedId)} · ${params.chart === "ratio" ? `Higher is better (1.00× = ${D.escapeHtml(base.shortName)} parity · &gt;1.00× = faster · hover points for browser &amp; PGO)` : `Higher is better · Orange: machopo (no PGO) · Blue dashed: ${D.escapeHtml(base.shortName)} (${D.escapeHtml(base.pgoTag)})`}</span>
          </div>
          <div class="segmented" role="group" aria-label="Trend mode" id="bench-chart-toggle">
            <button type="button" data-chart="score" class="${params.chart === "score" ? "active" : ""}">Score</button>
            <button type="button" data-chart="ratio" class="${params.chart === "ratio" ? "active" : ""}">Speed (×)</button>
          </div>
        </div>
        <div id="bench-trend-chart"></div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Every suite (${D.formatInt(filtered.length)} of ${D.formatInt(suiteItems.length)})</h2>
            <span class="section-meta">Click any suite row to expand sub-test Sync / Async timings and process RSS.</span>
          </div>
          <div class="legend-row">
            <span class="legend-item"><span class="legend-dot" style="background:var(--accent)"></span>machopo (no PGO)</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--chrome)"></span>${D.escapeHtml(base.shortName)} (${D.escapeHtml(base.pgoTag)})</span>
          </div>
        </div>

        <div class="toolbar">
          <div class="toolbar-group">
            <div class="segmented" role="group" aria-label="Metric phase" id="metric-toggle">
              <button type="button" data-metric="total" class="${params.metric === "total" ? "active" : ""}">Total</button>
              <button type="button" data-metric="sync" class="${params.metric === "sync" ? "active" : ""}">Sync</button>
              <button type="button" data-metric="async" class="${params.metric === "async" ? "active" : ""}">Async</button>
            </div>
            <select class="select" id="stat-select" aria-label="Statistic" ${statDisabled ? "disabled title=\"Sub-test Sync/Async uses medians\"" : ""}>
              <option value="median" ${params.stat === "median" ? "selected" : ""}>Median</option>
              <option value="p95" ${params.stat === "p95" ? "selected" : ""}>p95</option>
              <option value="min" ${params.stat === "min" ? "selected" : ""}>Min</option>
              <option value="first" ${params.stat === "first" ? "selected" : ""}>First iter</option>
            </select>
            <select class="select" id="sort-select" aria-label="Sort order">
              <option value="ratio_desc" ${params.sort === "ratio_desc" ? "selected" : ""}>Slowest speed first</option>
              <option value="ratio_asc" ${params.sort === "ratio_asc" ? "selected" : ""}>Fastest speed first</option>
              <option value="machopo_desc" ${params.sort === "machopo_desc" ? "selected" : ""}>Slowest machopo ms</option>
              <option value="chrome_desc" ${params.sort === "chrome_desc" ? "selected" : ""}>Slowest ${D.escapeHtml(base.shortName)} ms</option>
              <option value="name" ${params.sort === "name" ? "selected" : ""}>Suite name A–Z</option>
            </select>
            <select class="select" id="show-select" aria-label="Filter suites">
              <option value="all" ${params.show === "all" ? "selected" : ""}>All suites</option>
              <option value="regressions" ${params.show === "regressions" ? "selected" : ""}>Regressions (${regressions.length})</option>
              <option value="invalid" ${params.show === "invalid" ? "selected" : ""}>Invalid (${suiteItems.filter((s) => !s.valid).length})</option>
            </select>
          </div>
          <div class="toolbar-group">
            <input type="search" class="input input-search" id="suite-search" placeholder="Filter suites…" value="${D.escapeHtml(params.search)}">
          </div>
        </div>

        <div class="suite-list">${rowsHtml}</div>
      </section>

      ${renderHowWeMeasure(entry, machineInfo, base)}
    `;

    const runsForChart = machineRuns.length ? machineRuns : [entry];
    window.MachopoCharts.renderBenchTrendChart(document.getElementById("bench-trend-chart"), runsForChart, {
      mode: params.chart,
    });

    wireInteractions();
  }

  function wireInteractions() {
    const D = window.MachopoSite;

    document.querySelectorAll("#bench-chart-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-chart");
        D.updateQuery({ chart: mode === "ratio" ? "ratio" : null });
        renderCurrent();
      });
    });

    document.querySelectorAll("#metric-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.getAttribute("data-metric");
        D.updateQuery({ metric: m === "total" ? null : m });
        renderCurrent();
      });
    });

    const statSel = document.getElementById("stat-select");
    if (statSel) {
      statSel.addEventListener("change", () => {
        D.updateQuery({ stat: statSel.value === "median" ? null : statSel.value });
        renderCurrent();
      });
    }

    const sortSel = document.getElementById("sort-select");
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        D.updateQuery({ sort: sortSel.value === "ratio_desc" ? null : sortSel.value });
        renderCurrent();
      });
    }

    const showSel = document.getElementById("show-select");
    if (showSel) {
      showSel.addEventListener("change", () => {
        D.updateQuery({ show: showSel.value === "all" ? null : showSel.value });
        renderCurrent();
      });
    }

    const searchEl = document.getElementById("suite-search");
    if (searchEl) {
      let timer = null;
      searchEl.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          D.updateQuery({ q: searchEl.value.trim() || null });
          renderCurrent();
          const next = document.getElementById("suite-search");
          if (next) {
            next.focus();
            next.setSelectionRange(next.value.length, next.value.length);
          }
        }, 120);
      });
    }

    document.querySelectorAll("[data-suite-toggle]").forEach((el) => {
      const toggle = () => {
        const name = el.getAttribute("data-suite-toggle");
        if (state.expandedSuites.has(name)) {
          state.expandedSuites.delete(name);
        } else {
          state.expandedSuites.add(name);
        }
        renderCurrent();
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          toggle();
        }
      });
    });
  }

  async function initBenchmarks() {
    const D = window.MachopoSite;
    const root = document.getElementById("bench-content");

    window.addEventListener("popstate", () => renderCurrent());

    const [latestRes, historyRes] = await Promise.all([
      D.fetchJson(`${DATA_BASE}/latest.json`),
      D.fetchJson(`${DATA_BASE}/history.json`),
    ]);

    if (!latestRes.ok || !latestRes.data) {
      root.innerHTML = D.renderStateBox(
        "No Speedometer 3.1 data available",
        `Could not load ${DATA_BASE}/latest.json (${latestRes.error || "empty"}).`,
        "Run `python3 scripts/bench.py speedometer` then `python3 scripts/metrics.py bench-export`."
      );
      return;
    }

    state.latest = latestRes.data;
    state.history = historyRes.ok ? historyRes.data : { runs: [] };
    renderCurrent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBenchmarks);
  } else {
    initBenchmarks();
  }
})();

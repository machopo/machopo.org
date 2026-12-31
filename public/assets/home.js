/* Landing page live metric hydration for machopo.org */
(function () {
  "use strict";

  async function initHome() {
    const D = window.MachopoSite;
    const [wptRes, benchRes] = await Promise.all([
      D.fetchJson(`${D.DATA_BASE}wpt/latest.json`),
      D.fetchJson(`${D.DATA_BASE}benchmarks/latest.json`),
    ]);
    const { none, unavailable } = document.getElementById("home-summary").dataset;

    const wptPctEl = document.getElementById("home-wpt-pct");
    const wptDetailEl = document.getElementById("home-wpt-detail");
    const wptBarEl = document.getElementById("home-wpt-bar");
    const wptMetaEl = document.getElementById("home-wpt-meta");

    if (wptRes.ok && wptRes.data && wptRes.data.run) {
      const run = wptRes.data.run;
      const allSub = run.all.subtests;
      const allFiles = run.all.files;
      const enrSub = run.enrolled.subtests;
      wptPctEl.textContent = D.formatPct(allSub.pass, allSub.total);
      wptDetailEl.textContent = D.fillText(wptDetailEl.dataset.text, {
        pass: D.formatInt(allSub.pass),
        total: D.formatInt(allSub.total),
        files: D.formatInt(allFiles.pass),
        allFiles: D.formatInt(allFiles.total),
        enrolled: D.formatPct(enrSub.pass, enrSub.total),
      });
      wptBarEl.innerHTML = D.renderStackedBar(allFiles, { large: true });
      wptMetaEl.textContent = `${D.formatShortDate(run.timestamp)} · ${D.shortRev(run.machopo_rev)}`;
    } else {
      wptPctEl.textContent = none;
      wptDetailEl.textContent = wptDetailEl.dataset.none;
      wptMetaEl.textContent = wptRes.error || unavailable;
    }

    const benchScoreEl = document.getElementById("home-bench-score");
    const benchDetailEl = document.getElementById("home-bench-detail");
    const benchExtraEl = document.getElementById("home-bench-extra");
    const benchMetaEl = document.getElementById("home-bench-meta");

    if (benchRes.ok && benchRes.data && benchRes.data.by_machine) {
      const mid = benchRes.data.default_machine || Object.keys(benchRes.data.by_machine)[0];
      const entry = mid ? benchRes.data.by_machine[mid] : null;
      const machine = mid && benchRes.data.machines ? benchRes.data.machines[mid] : null;
      if (entry) {
        const base = D.baselineInfo(entry);
        const speed = D.timeRatioToSpeed(entry.ratio_geomean);
        const speedText = speed != null && speed >= 1
          ? D.fillText(benchDetailEl.dataset.faster, { speed: D.formatRatio(speed) })
          : D.formatRatio(speed);
        benchScoreEl.textContent = entry.score_machopo != null
          ? `${entry.score_machopo.toFixed(2)}`
          : D.formatRatio(speed);
        const { text, alone } = benchDetailEl.dataset;
        benchDetailEl.textContent = D.fillText(entry.score_chrome != null ? text : alone, {
          browser: base.shortName,
          score: entry.score_chrome?.toFixed(2),
          speed: speedText,
          valid: entry.valid_suites,
          all: entry.total_suites,
        });
        const memPart = entry.peak_memory_mib != null
          ? D.fillText(benchExtraEl.dataset.memory, { size: entry.peak_memory_mib.toFixed(1) })
          : "";
        const labelPart = machine ? machine.label : mid;
        benchExtraEl.textContent = [labelPart, `${base.shortName} ${base.version}`, memPart].filter(Boolean).join(" · ");
        benchMetaEl.textContent = `${D.formatShortDate(entry.timestamp)} · ${D.shortRev(entry.machopo_rev)}`;
      } else {
        benchScoreEl.textContent = none;
        benchDetailEl.textContent = benchDetailEl.dataset.noRun;
      }
    } else {
      benchScoreEl.textContent = none;
      benchDetailEl.textContent = benchDetailEl.dataset.none;
      benchMetaEl.textContent = benchRes.error || unavailable;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHome);
  } else {
    initHome();
  }
})();

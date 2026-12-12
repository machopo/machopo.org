/* Landing page live metric hydration for machopo.org */
(function () {
  "use strict";

  async function initHome() {
    const D = window.MachopoSite;
    const [wptRes, benchRes] = await Promise.all([
      D.fetchJson("./data/wpt/latest.json"),
      D.fetchJson("./data/benchmarks/latest.json"),
    ]);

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
      wptDetailEl.textContent =
        `${D.formatInt(allSub.pass)} / ${D.formatInt(allSub.total)} subtests · ` +
        `${D.formatInt(allFiles.pass)} / ${D.formatInt(allFiles.total)} files (` +
        `Enrolled ${D.formatPct(enrSub.pass, enrSub.total)})`;
      wptBarEl.innerHTML = D.renderStackedBar(allFiles, { large: true });
      wptMetaEl.textContent = `${D.formatShortDate(run.timestamp)} · ${D.shortRev(run.machopo_rev)}`;
    } else {
      wptPctEl.textContent = "No data";
      wptDetailEl.textContent = "No published WPT sweep yet.";
      wptMetaEl.textContent = wptRes.error || "unavailable";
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
        const speedText = speed != null
          ? `${D.formatRatio(speed)}${speed >= 1 ? " faster" : ""}`
          : "—";
        benchScoreEl.textContent = entry.score_machopo != null
          ? `${entry.score_machopo.toFixed(2)}`
          : D.formatRatio(speed);
        const chromePart = entry.score_chrome != null
          ? `vs ${base.shortName} ${entry.score_chrome.toFixed(2)} (${speedText}, ${base.pgoTag})`
          : `speed ${speedText}`;
        benchDetailEl.textContent = `${chromePart} · ${entry.valid_suites}/${entry.total_suites} valid suites`;
        const memPart = entry.peak_memory_mib != null ? `Peak RAM: ${entry.peak_memory_mib.toFixed(1)} MiB` : "";
        const labelPart = machine ? machine.label : mid;
        benchExtraEl.textContent = [labelPart, `${base.shortName} ${base.version}`, memPart].filter(Boolean).join(" · ");
        benchMetaEl.textContent = `${D.formatShortDate(entry.timestamp)} · ${D.shortRev(entry.machopo_rev)}`;
      } else {
        benchScoreEl.textContent = "No data";
        benchDetailEl.textContent = "No Speedometer runs exported yet.";
      }
    } else {
      benchScoreEl.textContent = "No data";
      benchDetailEl.textContent = "No published Speedometer data yet.";
      benchMetaEl.textContent = benchRes.error || "unavailable";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHome);
  } else {
    initHome();
  }
})();

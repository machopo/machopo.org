/* Native SVG trend charts for machopo.org (zero external dependencies) */
(function () {
  "use strict";

  function niceMax(value) {
    if (!Number.isFinite(value) || value <= 0) return 10;
    const exp = Math.pow(10, Math.floor(Math.log10(value)));
    const norm = value / exp;
    let step = 10;
    if (norm <= 1.2) step = 1.2;
    else if (norm <= 1.5) step = 1.5;
    else if (norm <= 2) step = 2;
    else if (norm <= 2.5) step = 2.5;
    else if (norm <= 3) step = 3;
    else if (norm <= 4) step = 4;
    else if (norm <= 5) step = 5;
    else if (norm <= 6) step = 6;
    else if (norm <= 8) step = 8;
    return step * exp;
  }

  function renderWptTrendChart(container, runs, options = {}) {
    const D = window.MachopoSite;
    if (!runs || !runs.length) {
      container.innerHTML = D.renderStateBox("No WPT history yet", "Run `python3 scripts/metrics.py wpt-full` to record the first data point.");
      return;
    }

    const scope = options.scope === "enrolled" ? "enrolled" : "all";
    const metric = options.metric === "files" ? "files" : "subtests";
    const W = 840;
    const H = 230;
    const pad = { top: 18, right: 20, bottom: 30, left: 60 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const points = runs.map((run) => {
      const bucket = (run[scope] && run[scope][metric]) || { pass: 0, total: 0 };
      return {
        run,
        pass: Number(bucket.pass || 0),
        total: Number(bucket.total || 0),
      };
    });

    const maxVal = niceMax(Math.max(...points.map((p) => Math.max(p.total, p.pass)), 1));
    const xAt = (i) => (points.length === 1 ? pad.left + plotW * 0.5 : pad.left + (i / (points.length - 1)) * plotW);
    const yAt = (v) => pad.top + plotH - (Math.max(0, v) / maxVal) * plotH;

    const gridTicks = 4;
    let gridSvg = "";
    for (let t = 0; t <= gridTicks; t++) {
      const val = (maxVal / gridTicks) * t;
      const y = yAt(val);
      gridSvg += `<line class="chart-grid" x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" />`;
      gridSvg += `<text class="chart-axis-text" x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${D.escapeHtml(D.formatCompact(val))}</text>`;
    }

    // X-axis date labels (at most 6 evenly spaced).
    const labelCount = Math.min(points.length, 6);
    const labelIndices = new Set();
    if (points.length === 1) {
      labelIndices.add(0);
    } else {
      for (let i = 0; i < labelCount; i++) {
        labelIndices.add(Math.round((i / (labelCount - 1)) * (points.length - 1)));
      }
    }
    let xAxisSvg = "";
    for (const idx of labelIndices) {
      const x = xAt(idx);
      const label = D.formatShortDate(points[idx].run.timestamp);
      xAxisSvg += `<text class="chart-axis-text" x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle">${D.escapeHtml(label)}</text>`;
    }

    let seriesSvg = "";
    if (points.length === 1) {
      const p = points[0];
      const cx = xAt(0);
      const yTotal = yAt(p.total);
      const yPass = yAt(p.pass);
      seriesSvg += `<line x1="${pad.left}" y1="${yTotal.toFixed(1)}" x2="${W - pad.right}" y2="${yTotal.toFixed(1)}" stroke="var(--text-faint)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.7" />`;
      seriesSvg += `<line x1="${pad.left}" y1="${yPass.toFixed(1)}" x2="${W - pad.right}" y2="${yPass.toFixed(1)}" stroke="var(--accent)" stroke-width="2" opacity="0.45" />`;
      seriesSvg += `<circle cx="${cx.toFixed(1)}" cy="${yTotal.toFixed(1)}" r="4.5" fill="var(--bg-elevated)" stroke="var(--text-faint)" stroke-width="2" />`;
      seriesSvg += `<circle cx="${cx.toFixed(1)}" cy="${yPass.toFixed(1)}" r="5.5" fill="var(--accent)" stroke="var(--bg-elevated)" stroke-width="2" />`;
    } else {
      const totalPath = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.total).toFixed(1)}`).join(" ");
      const passPath = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.pass).toFixed(1)}`).join(" ");
      const areaPath = `${passPath} L${xAt(points.length - 1).toFixed(1)},${(pad.top + plotH).toFixed(1)} L${xAt(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;
      seriesSvg += `<path d="${areaPath}" fill="var(--accent-soft)" />`;
      seriesSvg += `<path d="${totalPath}" fill="none" stroke="var(--text-faint)" stroke-width="1.5" stroke-dasharray="5 4" />`;
      seriesSvg += `<path d="${passPath}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" />`;
      points.forEach((p, i) => {
        seriesSvg += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.pass).toFixed(1)}" r="3.2" fill="var(--accent)" />`;
      });
    }

    const hitCols = points.map((p, i) => {
      const cx = xAt(i);
      const prevX = i === 0 ? pad.left : (xAt(i - 1) + cx) / 2;
      const nextX = i === points.length - 1 ? W - pad.right : (cx + xAt(i + 1)) / 2;
      return `<rect data-idx="${i}" x="${prevX.toFixed(1)}" y="${pad.top}" width="${Math.max(nextX - prevX, 12).toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair" />`;
    }).join("");

    const noteHtml = points.length === 1
      ? `<div class="chart-note">Baseline run recorded (${D.escapeHtml(D.formatShortDate(points[0].run.timestamp))}). The trend curve will connect automatically once more runs are published.</div>`
      : "";

    container.innerHTML = `
      <div class="chart-wrap">
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="WPT passing trend chart">
          ${gridSvg}
          ${xAxisSvg}
          ${seriesSvg}
          <line class="hover-line" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" visibility="hidden" />
          <circle class="hover-dot" cx="0" cy="0" r="5" fill="var(--accent)" stroke="var(--bg-elevated)" stroke-width="2" visibility="hidden" />
          ${hitCols}
        </svg>
        <div class="chart-tooltip"></div>
      </div>
      ${noteHtml}
    `;

    const svg = container.querySelector("svg");
    const tip = container.querySelector(".chart-tooltip");
    const hoverLine = container.querySelector(".hover-line");
    const hoverDot = container.querySelector(".hover-dot");

    function showTip(idx) {
      const p = points[idx];
      const prev = idx > 0 ? points[idx - 1] : null;
      const delta = prev ? p.pass - prev.pass : null;
      const deltaHtml = delta === null ? "" : (
        delta > 0
          ? `<div class="delta-up num">+${D.formatInt(delta)} vs previous</div>`
          : delta < 0
            ? `<div class="delta-down num">${D.formatInt(delta)} vs previous</div>`
            : `<div class="delta-flat num">No change vs previous</div>`
      );
      const cx = xAt(idx);
      const cy = yAt(p.pass);
      hoverLine.setAttribute("x1", cx.toFixed(1));
      hoverLine.setAttribute("x2", cx.toFixed(1));
      hoverLine.setAttribute("visibility", "visible");
      hoverDot.setAttribute("cx", cx.toFixed(1));
      hoverDot.setAttribute("cy", cy.toFixed(1));
      hoverDot.setAttribute("visibility", "visible");

      tip.innerHTML = `
        <div style="font-weight:650">${D.escapeHtml(D.formatDate(p.run.timestamp))}</div>
        <div class="mono" style="color:var(--text-muted);font-size:11px;margin-bottom:4px">machopo ${D.escapeHtml(D.shortRev(p.run.machopo_rev))} · wpt ${D.escapeHtml(D.shortRev(p.run.wpt_rev))}</div>
        <div class="num"><strong>${D.formatPct(p.pass, p.total)}</strong> (${D.formatInt(p.pass)} / ${D.formatInt(p.total)})</div>
        ${deltaHtml}
      `;
      tip.classList.add("visible");
      const wrapRect = container.querySelector(".chart-wrap").getBoundingClientRect();
      const leftPct = cx / W;
      const tipX = Math.min(Math.max(leftPct * wrapRect.width - 90, 8), Math.max(8, wrapRect.width - 210));
      tip.style.left = `${tipX}px`;
      tip.style.top = "8px";
    }

    function hideTip() {
      hoverLine.setAttribute("visibility", "hidden");
      hoverDot.setAttribute("visibility", "hidden");
      tip.classList.remove("visible");
    }

    svg.querySelectorAll("rect[data-idx]").forEach((rect) => {
      rect.addEventListener("mouseenter", () => showTip(Number(rect.getAttribute("data-idx"))));
    });
    svg.addEventListener("mouseleave", hideTip);
  }

  function renderBenchTrendChart(container, runs, options = {}) {
    const D = window.MachopoSite;
    if (!runs || !runs.length) {
      container.innerHTML = D.renderStateBox("No benchmark history for this machine", "Run `python3 scripts/bench.py speedometer` and `python3 scripts/metrics.py bench-export` to add a run.");
      return;
    }

    const mode = options.mode === "ratio" ? "ratio" : "score";
    const W = 840;
    const H = 230;
    const pad = { top: 18, right: 20, bottom: 30, left: 56 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const values = [];
    runs.forEach((r) => {
      if (mode === "ratio") {
        const sp = D.timeRatioToSpeed(r.ratio_geomean);
        if (sp !== null) values.push(sp);
      } else {
        if (r.score_machopo !== null && r.score_machopo !== undefined) values.push(Number(r.score_machopo));
        if (r.score_chrome !== null && r.score_chrome !== undefined) values.push(Number(r.score_chrome));
      }
    });
    if (!values.length) {
      container.innerHTML = D.renderStateBox(
        mode === "score" ? "No complete 20-suite Speedometer scores yet" : "No relative speed values yet",
        mode === "score"
          ? "Composite Speedometer 3.1 scores require all 20 default suites to be valid. Switch to Speed (×) to view valid subsets."
          : "No comparison speeds were recorded in these runs."
      );
      return;
    }

    const maxVal = mode === "ratio" ? niceMax(Math.max(...values, 1.5)) : niceMax(Math.max(...values, 1));
    const xAt = (i) => (runs.length === 1 ? pad.left + plotW * 0.5 : pad.left + (i / (runs.length - 1)) * plotW);
    const yAt = (v) => pad.top + plotH - (Math.max(0, v) / maxVal) * plotH;

    let gridSvg = "";
    const gridTicks = 4;
    for (let t = 0; t <= gridTicks; t++) {
      const val = (maxVal / gridTicks) * t;
      const y = yAt(val);
      const txt = mode === "ratio" ? `${val.toFixed(2)}×` : val.toFixed(0);
      gridSvg += `<line class="chart-grid" x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" />`;
      gridSvg += `<text class="chart-axis-text" x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${D.escapeHtml(txt)}</text>`;
    }

    if (mode === "ratio" && maxVal >= 1) {
      const yOne = yAt(1);
      const uniqueNames = new Set(runs.map((r) => D.baselineInfo(r).shortName));
      const parityName = uniqueNames.size === 1 ? [...uniqueNames][0] : "baseline";
      gridSvg += `<line x1="${pad.left}" y1="${yOne.toFixed(1)}" x2="${W - pad.right}" y2="${yOne.toFixed(1)}" stroke="var(--chrome)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7" />`;
      gridSvg += `<text class="chart-axis-text" x="${W - pad.right}" y="${(yOne - 5).toFixed(1)}" text-anchor="end" style="fill:var(--chrome)">1.00× ${D.escapeHtml(parityName)} parity</text>`;
    }

    const labelCount = Math.min(runs.length, 6);
    const labelIndices = new Set();
    if (runs.length === 1) {
      labelIndices.add(0);
    } else {
      for (let i = 0; i < labelCount; i++) {
        labelIndices.add(Math.round((i / (labelCount - 1)) * (runs.length - 1)));
      }
    }
    let xAxisSvg = "";
    for (const idx of labelIndices) {
      xAxisSvg += `<text class="chart-axis-text" x="${xAt(idx).toFixed(1)}" y="${H - 8}" text-anchor="middle">${D.escapeHtml(D.formatShortDate(runs[idx].timestamp))}</text>`;
    }

    // Detect baseline browser / PGO transitions so the comparison curve breaks cleanly instead of
    // connecting two different browsers (while keeping the orange machopo score curve continuous).
    const transitions = [];
    for (let i = 1; i < runs.length; i++) {
      const prevBase = D.baselineInfo(runs[i - 1]);
      const curBase = D.baselineInfo(runs[i]);
      if (prevBase.key !== curBase.key) {
        transitions.push({ idx: i, base: curBase });
      }
    }

    function buildSeriesPath(extractor, breakOnBaselineChange = false) {
      const segs = [];
      let current = [];
      let lastKey = null;
      runs.forEach((r, i) => {
        const v = extractor(r);
        const curKey = D.baselineInfo(r).key;
        if (breakOnBaselineChange && current.length && lastKey !== null && curKey !== lastKey) {
          segs.push(current);
          current = [];
        }
        if (v !== null && v !== undefined && Number.isFinite(Number(v))) {
          current.push([xAt(i), yAt(Number(v)), i, Number(v), r]);
          lastKey = curKey;
        } else if (current.length) {
          segs.push(current);
          current = [];
          lastKey = null;
        }
      });
      if (current.length) segs.push(current);
      return segs;
    }

    let seriesSvg = "";
    transitions.forEach(({ idx, base }) => {
      const xMid = (xAt(idx - 1) + xAt(idx)) / 2;
      const anchor = xMid > W - 150 ? "end" : "start";
      const labelX = anchor === "end" ? xMid - 4 : xMid + 4;
      seriesSvg += `<line x1="${xMid.toFixed(1)}" y1="${pad.top}" x2="${xMid.toFixed(1)}" y2="${(pad.top + plotH).toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />`;
      seriesSvg += `<text class="chart-axis-text" x="${labelX.toFixed(1)}" y="${(pad.top + 11).toFixed(1)}" text-anchor="${anchor}" style="fill:var(--chrome);font-size:10px">${D.escapeHtml(`${base.shortName} (${base.pgoTag})`)}</text>`;
    });

    if (mode === "score") {
      const chromeSegs = buildSeriesPath((r) => r.score_chrome, true);
      const machopoSegs = buildSeriesPath((r) => r.score_machopo, false);
      chromeSegs.forEach((seg) => {
        if (seg.length === 1) {
          const [x, y] = seg[0];
          if (runs.length === 1) {
            seriesSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" stroke="var(--chrome)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.55" />`;
          }
          seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="var(--chrome)" stroke="var(--bg-elevated)" stroke-width="2" />`;
        } else {
          const d = seg.map((pt, i) => `${i === 0 ? "M" : "L"}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(" ");
          seriesSvg += `<path d="${d}" fill="none" stroke="var(--chrome)" stroke-width="1.8" stroke-dasharray="5 4" />`;
          seg.forEach(([x, y]) => {
            seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="var(--chrome)" />`;
          });
        }
      });
      machopoSegs.forEach((seg) => {
        if (seg.length === 1) {
          const [x, y] = seg[0];
          if (runs.length === 1) {
            seriesSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" stroke="var(--accent)" stroke-width="2" opacity="0.45" />`;
          }
          seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="var(--accent)" stroke="var(--bg-elevated)" stroke-width="2" />`;
        } else {
          const d = seg.map((pt, i) => `${i === 0 ? "M" : "L"}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(" ");
          seriesSvg += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round" />`;
          seg.forEach(([x, y]) => {
            seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="var(--accent)" />`;
          });
        }
      });
    } else {
      const ratioSegs = buildSeriesPath((r) => D.timeRatioToSpeed(r.ratio_geomean), true);
      ratioSegs.forEach((seg) => {
        if (seg.length === 1) {
          const [x, y] = seg[0];
          if (runs.length === 1) {
            seriesSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" stroke="var(--accent)" stroke-width="2" opacity="0.45" />`;
          }
          seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="var(--accent)" stroke="var(--bg-elevated)" stroke-width="2" />`;
        } else {
          const d = seg.map((pt, i) => `${i === 0 ? "M" : "L"}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(" ");
          seriesSvg += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round" />`;
          seg.forEach(([x, y]) => {
            seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="var(--accent)" />`;
          });
        }
      });
    }

    // Highlight Chrome baseline drift points with an amber warning ring.
    runs.forEach((r, i) => {
      if (!r.chrome_baseline_drift) return;
      const val = mode === "ratio" ? D.timeRatioToSpeed(r.ratio_geomean) : r.score_chrome;
      if (val === null || val === undefined) return;
      const x = xAt(i);
      const y = yAt(Number(val));
      seriesSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="none" stroke="var(--warn-border)" stroke-width="2" />`;
    });

    const hitCols = runs.map((r, i) => {
      const cx = xAt(i);
      const prevX = i === 0 ? pad.left : (xAt(i - 1) + cx) / 2;
      const nextX = i === runs.length - 1 ? W - pad.right : (cx + xAt(i + 1)) / 2;
      return `<rect data-idx="${i}" x="${prevX.toFixed(1)}" y="${pad.top}" width="${Math.max(nextX - prevX, 12).toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair" />`;
    }).join("");

    const noteHtml = runs.length === 1
      ? `<div class="chart-note">Baseline measurement recorded (${D.escapeHtml(D.formatShortDate(runs[0].timestamp))}). Trend lines connect automatically as future runs are added for this machine.</div>`
      : "";

    container.innerHTML = `
      <div class="chart-wrap">
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Speedometer 3.1 trend chart">
          ${gridSvg}
          ${xAxisSvg}
          ${seriesSvg}
          <line class="hover-line" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" visibility="hidden" />
          ${hitCols}
        </svg>
        <div class="chart-tooltip"></div>
      </div>
      ${noteHtml}
    `;

    const svg = container.querySelector("svg");
    const tip = container.querySelector(".chart-tooltip");
    const hoverLine = container.querySelector(".hover-line");

    function showTip(idx) {
      const r = runs[idx];
      const base = D.baselineInfo(r);
      const cx = xAt(idx);
      hoverLine.setAttribute("x1", cx.toFixed(1));
      hoverLine.setAttribute("x2", cx.toFixed(1));
      hoverLine.setAttribute("visibility", "visible");

      const driftHtml = r.chrome_baseline_drift
        ? `<div style="color:var(--warn-text);font-weight:600;margin-top:4px">⚠ ${D.escapeHtml(base.shortName)} baseline drift (&gt;5%)</div>`
        : "";
      const memHtml = r.peak_memory_mib != null
        ? `<div class="num" style="color:var(--text-muted)">Peak RAM: ${Number(r.peak_memory_mib).toFixed(1)} MiB</div>`
        : "";

      const speed = D.timeRatioToSpeed(r.ratio_geomean);
      tip.innerHTML = `
        <div style="font-weight:650">${D.escapeHtml(D.formatDate(r.timestamp))}</div>
        <div class="mono" style="color:var(--text-muted);font-size:11px;margin-bottom:4px">machopo ${D.escapeHtml(D.shortRev(r.machopo_rev))} (no PGO) · ${D.escapeHtml(base.shortName)} ${D.escapeHtml(base.version)} (${D.escapeHtml(base.pgoTag)})</div>
        <div class="num">machopo: <strong>${r.score_machopo != null ? r.score_machopo.toFixed(2) : "N/A"}</strong> · ${D.escapeHtml(base.shortName)}: <strong>${r.score_chrome != null ? r.score_chrome.toFixed(2) : "N/A"}</strong></div>
        <div class="num">Speed vs ${D.escapeHtml(base.shortName)}: <strong>${D.formatRatio(speed)}</strong> (${r.valid_suites}/${r.total_suites} valid)</div>
        ${memHtml}
        ${driftHtml}
      `;
      tip.classList.add("visible");
      const wrapRect = container.querySelector(".chart-wrap").getBoundingClientRect();
      const leftPct = cx / W;
      const tipX = Math.min(Math.max(leftPct * wrapRect.width - 105, 8), Math.max(8, wrapRect.width - 230));
      tip.style.left = `${tipX}px`;
      tip.style.top = "8px";
    }

    function hideTip() {
      hoverLine.setAttribute("visibility", "hidden");
      tip.classList.remove("visible");
    }

    svg.querySelectorAll("rect[data-idx]").forEach((rect) => {
      rect.addEventListener("mouseenter", () => showTip(Number(rect.getAttribute("data-idx"))));
    });
    svg.addEventListener("mouseleave", hideTip);
  }

  window.MachopoCharts = {
    renderWptTrendChart,
    renderBenchTrendChart,
  };
})();

/* Shared helpers, theme switch, URL query sync, and fetch cache for machopo.org */
(function () {
  "use strict";

  const THEME_KEY = "machopo-theme";
  const VALID_THEMES = ["system", "light", "dark"];
  const darkMediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const jsonCache = new Map();
  /** Wherever the page is: its folder depends on its language. */
  const DATA_BASE = new URL("../data/", document.currentScript.src).href;

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (VALID_THEMES.includes(saved)) return saved;
    } catch (_) {
      // Ignore storage errors in private / restricted modes.
    }
    return "system";
  }

  function getEffectiveTheme(mode) {
    const current = mode || document.documentElement.getAttribute("data-theme") || getSavedTheme();
    if (current === "dark" || current === "light") return current;
    return darkMediaQuery && darkMediaQuery.matches ? "dark" : "light";
  }

  function syncThemeButtons(mode) {
    const effective = getEffectiveTheme(mode);
    const isDark = effective === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const label = isDark ? btn.dataset.toLight : btn.dataset.toDark;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    });
  }

  function applyTheme(mode, options = {}) {
    const resolved = VALID_THEMES.includes(mode) ? mode : "system";
    document.documentElement.setAttribute("data-theme", resolved);
    if (options.persist !== false) {
      try {
        localStorage.setItem(THEME_KEY, resolved);
      } catch (_) {
        // Ignore storage errors.
      }
    }
    syncThemeButtons(resolved);
  }

  function toggleTheme() {
    const next = getEffectiveTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
  }

  function initThemeControls() {
    applyTheme(getSavedTheme(), { persist: false });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });
    if (darkMediaQuery) {
      const onSystemThemeChange = () => {
        if (document.documentElement.getAttribute("data-theme") === "system") {
          syncThemeButtons("system");
        }
      };
      if (darkMediaQuery.addEventListener) {
        darkMediaQuery.addEventListener("change", onSystemThemeChange);
      } else if (darkMediaQuery.addListener) {
        darkMediaQuery.addListener(onSystemThemeChange);
      }
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** A sentence of the page's `data-*`, with `{name}` for each of `values`. */
  function fillText(sentence, values) {
    return sentence.replace(/\{(\w+)\}/g, (_, name) => values[name]);
  }

  function formatInt(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
    return Number(value).toLocaleString("en-US");
  }

  function formatCompact(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return "0";
    if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (Math.abs(n) >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}k`;
    return String(Math.round(n));
  }

  function formatPct(pass, total, digits = 1) {
    if (!total) return "0.0%";
    return `${((pass / total) * 100).toFixed(digits)}%`;
  }

  function formatMs(value) {
    if (value === null || value === undefined || !Number.isFinite(Number(value))) return "—";
    const n = Number(value);
    return n >= 100 ? `${n.toFixed(1)} ms` : `${n.toFixed(2)} ms`;
  }

  function formatRatio(value) {
    if (value === null || value === undefined || !Number.isFinite(Number(value))) return "—";
    return `${Number(value).toFixed(2)}×`;
  }

  function formatDuration(seconds) {
    const s = Number(seconds);
    if (!Number.isFinite(s) || s < 0) return "—";
    if (s < 60) return `${Math.round(s)}s`;
    const mins = Math.floor(s / 60);
    if (mins < 60) return `${mins}m ${Math.round(s % 60)}s`;
    const hrs = Math.floor(mins / 60);
    return `${hrs}h ${mins % 60}m`;
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toISOString().replace("T", " ").slice(0, 16) + " UTC";
  }

  function formatShortDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
    return d.toISOString().slice(0, 10);
  }

  function shortRev(rev) {
    if (!rev || rev === "unknown") return "unknown";
    return String(rev).slice(0, 8);
  }

  function getQuery() {
    return new URLSearchParams(window.location.search);
  }

  function updateQuery(changes, options = {}) {
    const params = new URLSearchParams(window.location.search);
    for (const [key, val] of Object.entries(changes)) {
      if (val === null || val === undefined || val === "") {
        params.delete(key);
      } else {
        params.set(key, String(val));
      }
    }
    const qs = params.toString();
    const next = window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash;
    if (options.push) {
      window.history.pushState(null, "", next);
    } else {
      window.history.replaceState(null, "", next);
    }
  }

  async function fetchJson(url) {
    if (jsonCache.has(url)) {
      return jsonCache.get(url);
    }
    const promise = (async () => {
      try {
        const res = await fetch(url, { cache: "no-cache" });
        if (!res.ok) {
          return { ok: false, status: res.status, data: null, error: `HTTP ${res.status}` };
        }
        const data = await res.json();
        return { ok: true, status: res.status, data, error: null };
      } catch (err) {
        return { ok: false, status: 0, data: null, error: String(err && err.message ? err.message : err) };
      }
    })();
    jsonCache.set(url, promise);
    const result = await promise;
    if (!result.ok) {
      jsonCache.delete(url);
    }
    return result;
  }

  const OUTCOME_KEYS = ["pass", "fail", "error", "timeout", "crash", "skip"];

  function renderStackedBar(counts, options = {}) {
    const total = counts && counts.total ? counts.total : 0;
    const cls = options.large ? "stack-bar lg" : "stack-bar";
    if (!total) {
      return `<div class="${cls}" aria-label="No tests"></div>`;
    }
    const parts = OUTCOME_KEYS.map((key) => {
      const n = counts[key] || 0;
      if (!n) return "";
      const pct = (n / total) * 100;
      const title = `${key}: ${formatInt(n)} (${pct.toFixed(1)}%)`;
      return `<span class="stack-seg seg-${key}" style="width:${pct.toFixed(4)}%" title="${escapeHtml(title)}"></span>`;
    }).join("");
    return `<div class="${cls}">${parts}</div>`;
  }

  function renderStateBox(title, message, hint) {
    const hintHtml = hint ? `<p class="mono" style="font-size:12px;margin-top:8px">${escapeHtml(hint)}</p>` : "";
    return `<div class="state-box"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(message)}</p>${hintHtml}</div>`;
  }

  function statusNameFromCode(code) {
    const names = ["pass", "fail", "error", "timeout", "crash", "skip", "notrun"];
    return names[code] || "fail";
  }

  function renderStatusBadge(status) {
    const clean = String(status || "fail").toLowerCase();
    return `<span class="badge badge-${escapeHtml(clean)}">${escapeHtml(clean.toUpperCase())}</span>`;
  }

  function timeRatioToSpeed(ratio) {
    const n = Number(ratio);
    if (ratio === null || ratio === undefined || !Number.isFinite(n) || n <= 0) return null;
    return 1 / n;
  }

  function speedBadgeClass(speed) {
    if (speed === null || speed === undefined || !Number.isFinite(Number(speed))) return "badge-muted";
    const s = Number(speed);
    if (s >= 1.0) return "badge-pass";
    if (s >= 0.8) return "badge-muted";
    if (s >= 0.65) return "badge-timeout";
    return "badge-fail";
  }

  function ratioBadgeClass(ratio) {
    if (ratio === null || ratio === undefined) return "badge-muted";
    if (ratio <= 1.15) return "badge-pass";
    if (ratio <= 1.6) return "badge-muted";
    if (ratio <= 2.0) return "badge-timeout";
    return "badge-fail";
  }

  function baselineInfo(run) {
    const rawName = (run && run.chrome_name) || "Chrome for Testing";
    const shortName = /chromium/i.test(rawName) ? "Chromium" : "Chrome";
    const hasPgo = run && run.chrome_pgo !== undefined && run.chrome_pgo !== null ? Boolean(run.chrome_pgo) : true;
    const pgoTag = hasPgo ? "PGO" : "no PGO";
    const buildDesc = hasPgo ? "ThinLTO + PGO" : "ThinLTO, no PGO";
    const version = (run && run.chrome_version) || "?";
    return {
      name: rawName,
      shortName,
      hasPgo,
      pgoTag,
      buildDesc,
      version,
      key: `${rawName}|${hasPgo ? "pgo" : "nopgo"}`,
    };
  }

  window.MachopoSite = {
    applyTheme,
    toggleTheme,
    initThemeControls,
    escapeHtml,
    DATA_BASE,
    fillText,
    formatInt,
    formatCompact,
    formatPct,
    formatMs,
    formatRatio,
    formatDuration,
    formatDate,
    formatShortDate,
    shortRev,
    getQuery,
    updateQuery,
    fetchJson,
    renderStackedBar,
    renderStateBox,
    statusNameFromCode,
    renderStatusBadge,
    ratioBadgeClass,
    timeRatioToSpeed,
    speedBadgeClass,
    baselineInfo,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeControls);
  } else {
    initThemeControls();
  }
})();

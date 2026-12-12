# Speedometer 3.1 Benchmark Summary

- Run ID: `20261212T204129Z-7324cf8e`
- Timestamp: `2026-12-12T20:41:29Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `7324cf8ef511` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.39` vs Chromium `22.61`
- Geometric mean (`machopo / Chromium`): `0.86x`
- Peak memory (max suite): `656.3 MiB`

## Regressions (9)

- `TodoMVC-jQuery`: machopo median +12.9%, ratio +18.7%
- `TodoMVC-Angular-Complex-DOM`: machopo median +7.6%, ratio +11.0%
- `TodoMVC-Svelte-Complex-DOM`: machopo median +5.7%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +6.1%
- `TodoMVC-Lit-Complex-DOM`: ratio +20.0%
- `React-Stockcharts-SVG`: ratio +5.1%
- `Charts-observable-plot`: ratio +6.6%
- `Editor-TipTap`: ratio +8.9%
- `TodoMVC-React-Complex-DOM`: ratio +10.3%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.45 | 56.80 | 32.50 | 56.80 | 41.75 | 0.85x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 44.85 | 51.20 | 42.20 | 51.20 | 38.10 | 1.18x |
| `TodoMVC-WebComponents` | 19.55 | 21.80 | 18.10 | 21.80 | 25.55 | 0.77x |
| `TodoMVC-React-Complex-DOM` | 36.50 | 46.80 | 34.40 | 46.80 | 40.35 | 0.90x |
| `TodoMVC-React-Redux` | 40.30 | 49.40 | 39.30 | 49.40 | 46.70 | 0.86x |
| `TodoMVC-Backbone` | 34.25 | 40.20 | 28.10 | 40.20 | 40.20 | 0.85x |
| `TodoMVC-Angular-Complex-DOM` | 34.65 | 47.50 | 31.40 | 47.50 | 38.15 | 0.91x |
| `TodoMVC-Vue` | 24.95 | 35.70 | 23.50 | 35.70 | 31.85 | 0.78x |
| `TodoMVC-jQuery` | 124.25 | 147.60 | 109.70 | 132.50 | 117.05 | 1.06x |
| `TodoMVC-Preact-Complex-DOM` | 14.10 | 18.30 | 12.20 | 18.30 | 17.25 | 0.82x |
| `TodoMVC-Svelte-Complex-DOM` | 14.85 | 18.00 | 13.10 | 18.00 | 14.85 | 1.00x |
| `TodoMVC-Lit-Complex-DOM` | 21.65 | 25.10 | 19.90 | 25.10 | 19.65 | 1.10x |
| `NewsSite-Next` | 75.20 | 87.30 | 72.30 | 87.30 | 107.20 | 0.70x |
| `NewsSite-Nuxt` | 63.85 | 73.00 | 62.00 | 73.00 | 89.35 | 0.71x |
| `Editor-CodeMirror` | 23.30 | 70.20 | 21.40 | 70.20 | 22.35 | 1.04x |
| `Editor-TipTap` | 36.00 | 76.50 | 34.20 | 76.50 | 64.35 | 0.56x |
| `Charts-observable-plot` | 42.55 | 57.40 | 34.90 | 57.40 | 49.85 | 0.85x |
| `Charts-chartjs` | 55.40 | 74.90 | 47.80 | 74.90 | 93.20 | 0.59x |
| `React-Stockcharts-SVG` | 96.65 | 113.10 | 89.80 | 107.20 | 82.20 | 1.18x |
| `Perf-Dashboard` | 53.10 | 60.50 | 49.80 | 58.50 | 70.80 | 0.75x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261219T204448Z-213b9f7a`
- Timestamp: `2026-12-19T20:44:48Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `213b9f7ae750` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.69` vs Chromium `22.25`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `632.1 MiB`

## Regressions (3)

- `Charts-chartjs`: machopo median +12.9%, ratio +16.7%
- `TodoMVC-Lit-Complex-DOM`: machopo median +8.7%, ratio +18.0%
- `TodoMVC-jQuery`: machopo median +8.2%, ratio +16.4%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.65 | 63.60 | 33.40 | 63.60 | 43.45 | 0.84x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 46.45 | 56.10 | 44.30 | 56.10 | 37.85 | 1.23x |
| `TodoMVC-WebComponents` | 19.60 | 22.40 | 18.60 | 22.40 | 24.50 | 0.80x |
| `TodoMVC-React-Complex-DOM` | 38.45 | 47.90 | 35.30 | 47.90 | 43.20 | 0.89x |
| `TodoMVC-React-Redux` | 39.80 | 59.90 | 37.20 | 59.90 | 43.95 | 0.91x |
| `TodoMVC-Backbone` | 33.55 | 39.90 | 28.40 | 39.90 | 39.30 | 0.85x |
| `TodoMVC-Angular-Complex-DOM` | 33.35 | 45.90 | 29.80 | 45.90 | 38.45 | 0.87x |
| `TodoMVC-Vue` | 25.05 | 35.20 | 22.40 | 35.20 | 31.65 | 0.79x |
| `TodoMVC-jQuery` | 127.60 | 140.40 | 110.10 | 140.40 | 122.45 | 1.04x |
| `TodoMVC-Preact-Complex-DOM` | 16.25 | 19.00 | 14.10 | 19.00 | 17.50 | 0.93x |
| `TodoMVC-Svelte-Complex-DOM` | 15.65 | 18.40 | 14.30 | 18.40 | 15.35 | 1.02x |
| `TodoMVC-Lit-Complex-DOM` | 23.75 | 27.80 | 20.00 | 27.80 | 21.10 | 1.13x |
| `NewsSite-Next` | 78.00 | 90.70 | 74.80 | 90.70 | 111.30 | 0.70x |
| `NewsSite-Nuxt` | 65.10 | 74.50 | 63.10 | 74.50 | 89.40 | 0.73x |
| `Editor-CodeMirror` | 24.45 | 71.80 | 22.90 | 71.80 | 24.50 | 1.00x |
| `Editor-TipTap` | 36.95 | 79.70 | 34.70 | 79.70 | 64.35 | 0.57x |
| `Charts-observable-plot` | 43.40 | 58.20 | 39.60 | 58.20 | 51.20 | 0.85x |
| `Charts-chartjs` | 57.00 | 74.90 | 48.70 | 74.90 | 87.35 | 0.65x |
| `React-Stockcharts-SVG` | 92.20 | 107.10 | 87.90 | 107.10 | 87.25 | 1.06x |
| `Perf-Dashboard` | 55.45 | 61.70 | 50.70 | 61.70 | 72.95 | 0.76x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261229T204156Z-5ad991d8`
- Timestamp: `2026-12-29T20:41:56Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `5ad991d8afba` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.77` vs Chromium `22.29`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `761.6 MiB`

## Regressions (8)

- `TodoMVC-Preact-Complex-DOM`: machopo median +17.6%, ratio +20.5%
- `TodoMVC-WebComponents`: machopo median +13.5%, ratio +18.6%
- `TodoMVC-React-Complex-DOM`: machopo median +8.2%, ratio +13.5%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: machopo median +7.9%, ratio +12.6%
- `TodoMVC-Vue`: machopo median +6.7%, ratio +10.5%
- `TodoMVC-JavaScript-ES5`: machopo median +5.5%, ratio +10.0%
- `TodoMVC-Lit-Complex-DOM`: ratio +13.1%
- `TodoMVC-React-Redux`: ratio +6.4%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 38.15 | 56.00 | 33.60 | 56.00 | 42.70 | 0.89x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 47.35 | 54.10 | 43.10 | 53.30 | 38.45 | 1.23x |
| `TodoMVC-WebComponents` | 23.90 | 27.80 | 22.50 | 27.80 | 25.90 | 0.92x |
| `TodoMVC-React-Complex-DOM` | 38.45 | 45.70 | 34.90 | 45.70 | 40.75 | 0.94x |
| `TodoMVC-React-Redux` | 40.25 | 46.70 | 38.50 | 46.70 | 43.90 | 0.92x |
| `TodoMVC-Backbone` | 34.35 | 40.80 | 32.10 | 40.80 | 41.35 | 0.83x |
| `TodoMVC-Angular-Complex-DOM` | 34.20 | 42.80 | 32.10 | 42.80 | 37.95 | 0.90x |
| `TodoMVC-Vue` | 26.95 | 33.10 | 24.40 | 33.10 | 29.70 | 0.91x |
| `TodoMVC-jQuery` | 119.40 | 132.70 | 108.60 | 132.70 | 127.70 | 0.94x |
| `TodoMVC-Preact-Complex-DOM` | 17.40 | 20.50 | 15.40 | 20.50 | 17.90 | 0.97x |
| `TodoMVC-Svelte-Complex-DOM` | 15.40 | 17.70 | 13.50 | 17.70 | 14.75 | 1.04x |
| `TodoMVC-Lit-Complex-DOM` | 23.30 | 24.80 | 22.60 | 24.80 | 21.00 | 1.11x |
| `NewsSite-Next` | 80.55 | 89.40 | 74.00 | 89.40 | 110.85 | 0.73x |
| `NewsSite-Nuxt` | 66.55 | 71.50 | 63.90 | 70.50 | 86.40 | 0.77x |
| `Editor-CodeMirror` | 21.60 | 75.00 | 20.30 | 75.00 | 24.80 | 0.87x |
| `Editor-TipTap` | 37.95 | 102.70 | 35.00 | 102.70 | 64.30 | 0.59x |
| `Charts-observable-plot` | 40.70 | 61.60 | 33.60 | 61.60 | 50.70 | 0.80x |
| `Charts-chartjs` | 46.90 | 65.00 | 42.40 | 65.00 | 90.50 | 0.52x |
| `React-Stockcharts-SVG` | 86.35 | 111.70 | 83.30 | 111.70 | 84.55 | 1.02x |
| `Perf-Dashboard` | 52.45 | 59.70 | 50.00 | 59.70 | 73.05 | 0.72x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261220T203949Z-1926d58f`
- Timestamp: `2026-12-20T20:39:49Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `1926d58ffdaf` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.35` vs Chromium `22.38`
- Geometric mean (`machopo / Chromium`): `0.88x`
- Peak memory (max suite): `656.7 MiB`

## Regressions (5)

- `TodoMVC-Vue`: machopo median +12.4%, ratio +15.3%
- `NewsSite-Nuxt`: machopo median +9.1%, ratio +12.6%
- `TodoMVC-Angular-Complex-DOM`: machopo median +7.2%, ratio +8.3%
- `TodoMVC-JavaScript-ES5`: ratio +7.1%
- `TodoMVC-Preact-Complex-DOM`: ratio +14.8%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.85 | 63.40 | 33.00 | 63.40 | 41.90 | 0.90x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 48.25 | 54.40 | 45.10 | 54.40 | 38.40 | 1.26x |
| `TodoMVC-WebComponents` | 20.15 | 23.80 | 18.80 | 21.60 | 25.10 | 0.80x |
| `TodoMVC-React-Complex-DOM` | 37.75 | 48.40 | 34.00 | 48.40 | 42.45 | 0.89x |
| `TodoMVC-React-Redux` | 40.45 | 51.60 | 38.50 | 51.60 | 47.10 | 0.86x |
| `TodoMVC-Backbone` | 34.55 | 39.10 | 33.20 | 39.10 | 39.90 | 0.87x |
| `TodoMVC-Angular-Complex-DOM` | 35.75 | 43.80 | 31.20 | 43.80 | 38.05 | 0.94x |
| `TodoMVC-Vue` | 28.15 | 32.60 | 24.30 | 32.60 | 30.85 | 0.91x |
| `TodoMVC-jQuery` | 126.80 | 132.60 | 109.80 | 132.60 | 120.10 | 1.06x |
| `TodoMVC-Preact-Complex-DOM` | 16.15 | 21.90 | 13.90 | 21.90 | 15.15 | 1.07x |
| `TodoMVC-Svelte-Complex-DOM` | 15.40 | 20.20 | 13.60 | 20.20 | 14.60 | 1.05x |
| `TodoMVC-Lit-Complex-DOM` | 21.25 | 26.80 | 19.50 | 26.80 | 21.15 | 1.00x |
| `NewsSite-Next` | 78.65 | 87.70 | 74.20 | 84.30 | 110.90 | 0.71x |
| `NewsSite-Nuxt` | 71.05 | 82.60 | 63.50 | 74.20 | 86.65 | 0.82x |
| `Editor-CodeMirror` | 24.20 | 71.00 | 21.80 | 71.00 | 27.25 | 0.89x |
| `Editor-TipTap` | 37.45 | 86.10 | 34.90 | 86.10 | 63.85 | 0.59x |
| `Charts-observable-plot` | 44.15 | 62.70 | 38.00 | 62.70 | 52.50 | 0.84x |
| `Charts-chartjs` | 58.25 | 77.50 | 48.00 | 77.50 | 88.75 | 0.66x |
| `React-Stockcharts-SVG` | 91.15 | 117.80 | 86.70 | 117.80 | 83.85 | 1.09x |
| `Perf-Dashboard` | 53.55 | 60.00 | 50.90 | 58.60 | 72.20 | 0.74x |

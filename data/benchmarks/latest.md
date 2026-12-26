# Speedometer 3.1 Benchmark Summary

- Run ID: `20261226T203940Z-87538cdb`
- Timestamp: `2026-12-26T20:39:40Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `87538cdb940e` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.45` vs Chromium `22.25`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `709.3 MiB`

## Regressions (6)

- `TodoMVC-WebComponents`: machopo median +7.6%, ratio +9.6%
- `TodoMVC-Vue`: machopo median +5.3%, ratio +5.3%
- `TodoMVC-React-Complex-DOM`: ratio +10.5%
- `TodoMVC-JavaScript-ES5`: ratio +7.1%
- `TodoMVC-React-Redux`: ratio +11.2%
- `TodoMVC-Svelte-Complex-DOM`: ratio +6.5%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.85 | 58.90 | 33.80 | 58.90 | 41.80 | 0.91x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 45.45 | 54.20 | 43.30 | 54.20 | 42.25 | 1.08x |
| `TodoMVC-WebComponents` | 21.90 | 25.90 | 20.10 | 21.70 | 24.60 | 0.89x |
| `TodoMVC-React-Complex-DOM` | 39.50 | 51.10 | 35.20 | 51.10 | 41.70 | 0.95x |
| `TodoMVC-React-Redux` | 40.35 | 60.20 | 39.30 | 60.20 | 45.10 | 0.89x |
| `TodoMVC-Backbone` | 34.95 | 41.10 | 26.60 | 41.10 | 39.70 | 0.88x |
| `TodoMVC-Angular-Complex-DOM` | 34.55 | 44.30 | 29.40 | 44.30 | 39.60 | 0.87x |
| `TodoMVC-Vue` | 26.60 | 34.70 | 24.40 | 34.70 | 30.00 | 0.89x |
| `TodoMVC-jQuery` | 122.15 | 133.80 | 103.50 | 132.30 | 121.60 | 1.00x |
| `TodoMVC-Preact-Complex-DOM` | 17.55 | 18.50 | 13.00 | 18.30 | 17.25 | 1.02x |
| `TodoMVC-Svelte-Complex-DOM` | 15.45 | 19.40 | 13.10 | 19.40 | 14.50 | 1.07x |
| `TodoMVC-Lit-Complex-DOM` | 23.10 | 29.40 | 21.80 | 24.80 | 21.45 | 1.08x |
| `NewsSite-Next` | 80.10 | 84.30 | 73.70 | 84.30 | 108.90 | 0.74x |
| `NewsSite-Nuxt` | 64.25 | 69.00 | 61.80 | 69.00 | 87.90 | 0.73x |
| `Editor-CodeMirror` | 22.95 | 74.70 | 21.90 | 74.70 | 25.05 | 0.92x |
| `Editor-TipTap` | 36.40 | 80.10 | 34.20 | 80.10 | 67.80 | 0.54x |
| `Charts-observable-plot` | 41.95 | 55.80 | 39.20 | 55.80 | 51.05 | 0.82x |
| `Charts-chartjs` | 56.85 | 78.10 | 48.60 | 78.10 | 91.65 | 0.62x |
| `React-Stockcharts-SVG` | 93.45 | 115.10 | 84.90 | 115.10 | 80.70 | 1.16x |
| `Perf-Dashboard` | 54.35 | 59.20 | 49.60 | 58.70 | 73.60 | 0.74x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20270101T204004Z-5d8a6223`
- Timestamp: `2027-01-01T20:40:04Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `5d8a62239b9d` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.31` vs Chromium `22.1`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `768.6 MiB`

## Regressions (4)

- `TodoMVC-Svelte-Complex-DOM`: machopo median +7.3%, ratio +9.5%
- `TodoMVC-Backbone`: ratio +5.4%
- `NewsSite-Nuxt`: ratio +6.1%
- `TodoMVC-WebComponents`: ratio +6.3%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.05 | 60.20 | 35.50 | 60.20 | 42.00 | 0.88x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 46.45 | 56.30 | 43.00 | 56.30 | 40.10 | 1.16x |
| `TodoMVC-WebComponents` | 24.30 | 28.60 | 23.90 | 28.60 | 24.85 | 0.98x |
| `TodoMVC-React-Complex-DOM` | 37.30 | 46.10 | 33.70 | 46.10 | 44.60 | 0.84x |
| `TodoMVC-React-Redux` | 40.45 | 52.00 | 39.10 | 52.00 | 47.05 | 0.86x |
| `TodoMVC-Backbone` | 35.15 | 41.30 | 33.30 | 41.30 | 39.30 | 0.89x |
| `TodoMVC-Angular-Complex-DOM` | 33.75 | 47.90 | 31.40 | 47.90 | 42.35 | 0.80x |
| `TodoMVC-Vue` | 27.95 | 34.00 | 24.50 | 34.00 | 31.05 | 0.90x |
| `TodoMVC-jQuery` | 122.45 | 141.90 | 112.70 | 140.40 | 122.90 | 1.00x |
| `TodoMVC-Preact-Complex-DOM` | 17.10 | 18.40 | 15.10 | 18.40 | 17.10 | 1.00x |
| `TodoMVC-Svelte-Complex-DOM` | 16.90 | 18.60 | 14.20 | 18.60 | 14.60 | 1.16x |
| `TodoMVC-Lit-Complex-DOM` | 22.25 | 27.10 | 21.30 | 27.10 | 22.00 | 1.01x |
| `NewsSite-Next` | 80.20 | 94.30 | 76.70 | 94.30 | 109.45 | 0.73x |
| `NewsSite-Nuxt` | 68.30 | 90.40 | 62.70 | 90.40 | 89.80 | 0.76x |
| `Editor-CodeMirror` | 22.90 | 80.40 | 21.20 | 80.40 | 23.60 | 0.97x |
| `Editor-TipTap` | 37.10 | 89.80 | 36.60 | 89.80 | 65.70 | 0.56x |
| `Charts-observable-plot` | 42.95 | 54.50 | 37.50 | 54.50 | 52.95 | 0.81x |
| `Charts-chartjs` | 50.25 | 78.90 | 45.20 | 78.90 | 86.50 | 0.58x |
| `React-Stockcharts-SVG` | 90.65 | 104.00 | 85.50 | 104.00 | 85.10 | 1.07x |
| `Perf-Dashboard` | 57.30 | 65.00 | 53.40 | 61.30 | 71.45 | 0.80x |

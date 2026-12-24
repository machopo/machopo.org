# Speedometer 3.1 Benchmark Summary

- Run ID: `20261224T204022Z-6cc0dffa`
- Timestamp: `2026-12-24T20:40:22Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `6cc0dffad632` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.75` vs Chromium `22.24`
- Geometric mean (`machopo / Chromium`): `0.86x`
- Peak memory (max suite): `706.6 MiB`

## Regressions (7)

- `TodoMVC-Preact-Complex-DOM`: machopo median +15.5%, ratio +12.8%
- `Charts-chartjs`: machopo median +6.4%, ratio +5.6%
- `TodoMVC-Angular-Complex-DOM`: machopo median +5.1%
- `TodoMVC-Lit-Complex-DOM`: ratio +16.5%
- `TodoMVC-Vue`: ratio +5.6%
- `Editor-CodeMirror`: ratio +10.7%
- `TodoMVC-jQuery`: ratio +6.1%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.40 | 48.40 | 35.80 | 48.40 | 41.90 | 0.89x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 46.70 | 57.90 | 44.40 | 57.90 | 40.00 | 1.17x |
| `TodoMVC-WebComponents` | 20.10 | 22.70 | 19.10 | 21.60 | 27.05 | 0.74x |
| `TodoMVC-React-Complex-DOM` | 37.05 | 46.60 | 34.40 | 46.60 | 41.00 | 0.90x |
| `TodoMVC-React-Redux` | 40.95 | 52.70 | 37.30 | 52.70 | 47.05 | 0.87x |
| `TodoMVC-Backbone` | 34.05 | 40.40 | 26.60 | 40.40 | 39.50 | 0.86x |
| `TodoMVC-Angular-Complex-DOM` | 34.90 | 48.30 | 32.90 | 48.30 | 39.90 | 0.87x |
| `TodoMVC-Vue` | 25.55 | 34.80 | 23.50 | 34.80 | 29.15 | 0.88x |
| `TodoMVC-jQuery` | 118.85 | 133.20 | 108.50 | 133.20 | 119.60 | 0.99x |
| `TodoMVC-Preact-Complex-DOM` | 17.55 | 21.40 | 14.40 | 18.00 | 17.20 | 1.02x |
| `TodoMVC-Svelte-Complex-DOM` | 14.75 | 19.80 | 13.80 | 19.80 | 15.80 | 0.93x |
| `TodoMVC-Lit-Complex-DOM` | 22.80 | 24.70 | 20.10 | 22.80 | 20.05 | 1.14x |
| `NewsSite-Next` | 81.35 | 85.80 | 75.00 | 85.80 | 108.45 | 0.75x |
| `NewsSite-Nuxt` | 66.45 | 73.90 | 63.90 | 73.90 | 87.30 | 0.76x |
| `Editor-CodeMirror` | 24.30 | 47.40 | 22.10 | 47.40 | 22.85 | 1.06x |
| `Editor-TipTap` | 35.95 | 82.30 | 34.60 | 82.30 | 69.30 | 0.52x |
| `Charts-observable-plot` | 41.60 | 57.50 | 37.90 | 57.50 | 49.20 | 0.85x |
| `Charts-chartjs` | 56.20 | 81.80 | 45.30 | 81.80 | 91.05 | 0.62x |
| `React-Stockcharts-SVG` | 92.40 | 105.40 | 83.60 | 105.40 | 89.35 | 1.03x |
| `Perf-Dashboard` | 52.75 | 57.00 | 50.70 | 57.00 | 72.75 | 0.73x |

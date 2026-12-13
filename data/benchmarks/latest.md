# Speedometer 3.1 Benchmark Summary

- Run ID: `20261213T204045Z-d1f51901`
- Timestamp: `2026-12-13T20:40:45Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `d1f51901387b` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `24.75` vs Chromium `22.49`
- Geometric mean (`machopo / Chromium`): `0.91x`
- Peak memory (max suite): `608.9 MiB`

## Regressions (12)

- `TodoMVC-Preact-Complex-DOM`: machopo median +46.1%, ratio +43.2%
- `TodoMVC-Svelte-Complex-DOM`: machopo median +27.6%, ratio +33.0%
- `TodoMVC-React-Complex-DOM`: machopo median +12.7%, ratio +5.4%
- `TodoMVC-Vue`: machopo median +11.4%, ratio +12.1%
- `NewsSite-Next`: machopo median +8.9%, ratio +7.9%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: machopo median +8.7%, ratio +6.3%
- `TodoMVC-WebComponents`: machopo median +8.2%, ratio +8.4%
- `TodoMVC-Lit-Complex-DOM`: machopo median +6.5%
- `TodoMVC-Angular-Complex-DOM`: machopo median +5.6%, ratio +12.2%
- `NewsSite-Nuxt`: machopo median +5.3%, ratio +5.1%
- `TodoMVC-React-Redux`: ratio +9.7%
- `Charts-chartjs`: ratio +7.6%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.95 | 55.30 | 34.40 | 55.30 | 43.15 | 0.83x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 48.75 | 54.90 | 45.90 | 54.90 | 38.95 | 1.25x |
| `TodoMVC-WebComponents` | 21.15 | 24.70 | 18.50 | 23.90 | 25.50 | 0.83x |
| `TodoMVC-React-Complex-DOM` | 41.15 | 52.80 | 38.00 | 52.70 | 43.15 | 0.95x |
| `TodoMVC-React-Redux` | 41.55 | 62.00 | 38.40 | 62.00 | 43.90 | 0.95x |
| `TodoMVC-Backbone` | 33.50 | 48.70 | 27.20 | 48.70 | 39.35 | 0.85x |
| `TodoMVC-Angular-Complex-DOM` | 36.60 | 43.40 | 32.00 | 43.40 | 35.90 | 1.02x |
| `TodoMVC-Vue` | 27.80 | 34.60 | 24.50 | 34.60 | 31.65 | 0.88x |
| `TodoMVC-jQuery` | 119.00 | 133.20 | 107.60 | 133.20 | 124.65 | 0.95x |
| `TodoMVC-Preact-Complex-DOM` | 20.60 | 23.00 | 17.00 | 23.00 | 17.60 | 1.17x |
| `TodoMVC-Svelte-Complex-DOM` | 18.95 | 21.20 | 15.20 | 21.20 | 14.25 | 1.33x |
| `TodoMVC-Lit-Complex-DOM` | 23.05 | 32.40 | 21.00 | 27.70 | 21.20 | 1.09x |
| `NewsSite-Next` | 81.90 | 88.50 | 77.20 | 88.40 | 108.20 | 0.76x |
| `NewsSite-Nuxt` | 67.25 | 74.90 | 63.90 | 74.90 | 89.55 | 0.75x |
| `Editor-CodeMirror` | 23.45 | 54.70 | 21.60 | 54.70 | 23.30 | 1.01x |
| `Editor-TipTap` | 36.60 | 83.00 | 33.40 | 83.00 | 64.45 | 0.57x |
| `Charts-observable-plot` | 42.85 | 61.00 | 39.80 | 61.00 | 51.35 | 0.83x |
| `Charts-chartjs` | 55.85 | 87.80 | 45.40 | 87.80 | 87.30 | 0.64x |
| `React-Stockcharts-SVG` | 93.60 | 107.80 | 85.50 | 107.80 | 82.45 | 1.14x |
| `Perf-Dashboard` | 54.85 | 65.50 | 51.80 | 56.00 | 70.75 | 0.78x |

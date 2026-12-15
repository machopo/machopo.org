# Speedometer 3.1 Benchmark Summary

- Run ID: `20261215T203849Z-7490920a`
- Timestamp: `2026-12-15T20:38:49Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `7490920a3118` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.37` vs Chromium `22.27`
- Geometric mean (`machopo / Chromium`): `0.84x`
- Peak memory (max suite): `643.7 MiB`

## Regressions (1)

- `TodoMVC-Preact-Complex-DOM`: machopo median +5.3%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.05 | 59.80 | 32.30 | 59.80 | 45.20 | 0.78x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 45.85 | 55.50 | 43.80 | 55.50 | 38.50 | 1.19x |
| `TodoMVC-WebComponents` | 19.40 | 22.90 | 18.30 | 22.90 | 25.05 | 0.77x |
| `TodoMVC-React-Complex-DOM` | 37.05 | 47.30 | 32.80 | 47.30 | 42.90 | 0.86x |
| `TodoMVC-React-Redux` | 40.60 | 50.10 | 38.50 | 50.10 | 45.50 | 0.89x |
| `TodoMVC-Backbone` | 33.95 | 41.30 | 27.50 | 41.30 | 40.30 | 0.84x |
| `TodoMVC-Angular-Complex-DOM` | 34.80 | 44.40 | 31.60 | 44.40 | 38.05 | 0.91x |
| `TodoMVC-Vue` | 25.30 | 33.60 | 23.90 | 33.60 | 31.10 | 0.81x |
| `TodoMVC-jQuery` | 117.55 | 139.00 | 107.60 | 139.00 | 130.25 | 0.90x |
| `TodoMVC-Preact-Complex-DOM` | 18.00 | 19.10 | 13.60 | 19.10 | 17.05 | 1.06x |
| `TodoMVC-Svelte-Complex-DOM` | 14.30 | 19.90 | 13.30 | 19.90 | 14.30 | 1.00x |
| `TodoMVC-Lit-Complex-DOM` | 20.50 | 26.00 | 18.60 | 26.00 | 22.05 | 0.93x |
| `NewsSite-Next` | 77.05 | 90.80 | 75.30 | 88.20 | 109.25 | 0.71x |
| `NewsSite-Nuxt` | 64.60 | 72.30 | 62.60 | 72.30 | 87.90 | 0.73x |
| `Editor-CodeMirror` | 23.35 | 70.10 | 21.70 | 70.10 | 23.65 | 0.99x |
| `Editor-TipTap` | 35.55 | 80.70 | 33.30 | 80.70 | 62.95 | 0.56x |
| `Charts-observable-plot` | 40.05 | 59.00 | 36.20 | 59.00 | 51.15 | 0.78x |
| `Charts-chartjs` | 52.90 | 74.70 | 48.10 | 74.70 | 90.85 | 0.58x |
| `React-Stockcharts-SVG` | 90.55 | 104.70 | 86.10 | 104.70 | 82.65 | 1.10x |
| `Perf-Dashboard` | 54.90 | 59.80 | 51.60 | 58.30 | 71.50 | 0.77x |

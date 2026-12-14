# Speedometer 3.1 Benchmark Summary

- Run ID: `20261214T203938Z-9de84716`
- Timestamp: `2026-12-14T20:39:38Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `9de8471659b3` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.82` vs Chromium `22.49`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `634.0 MiB`

## Regressions (1)

- `Editor-CodeMirror`: machopo median +13.2%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.35 | 57.00 | 33.20 | 57.00 | 42.45 | 0.83x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 46.65 | 53.90 | 41.90 | 53.90 | 37.10 | 1.26x |
| `TodoMVC-WebComponents` | 21.20 | 24.20 | 18.90 | 22.80 | 26.70 | 0.79x |
| `TodoMVC-React-Complex-DOM` | 37.20 | 45.70 | 33.30 | 45.70 | 42.30 | 0.88x |
| `TodoMVC-React-Redux` | 40.40 | 49.80 | 37.40 | 49.80 | 44.20 | 0.91x |
| `TodoMVC-Backbone` | 34.05 | 40.70 | 30.30 | 40.70 | 39.70 | 0.86x |
| `TodoMVC-Angular-Complex-DOM` | 33.45 | 46.50 | 30.60 | 46.50 | 35.40 | 0.94x |
| `TodoMVC-Vue` | 25.75 | 32.90 | 23.90 | 32.90 | 31.25 | 0.82x |
| `TodoMVC-jQuery` | 124.45 | 145.40 | 111.50 | 131.30 | 125.70 | 0.99x |
| `TodoMVC-Preact-Complex-DOM` | 17.10 | 19.00 | 13.30 | 19.00 | 15.80 | 1.08x |
| `TodoMVC-Svelte-Complex-DOM` | 15.20 | 18.00 | 12.90 | 18.00 | 14.20 | 1.07x |
| `TodoMVC-Lit-Complex-DOM` | 21.30 | 27.10 | 19.80 | 27.10 | 21.70 | 0.98x |
| `NewsSite-Next` | 80.00 | 97.40 | 74.80 | 97.40 | 112.05 | 0.71x |
| `NewsSite-Nuxt` | 64.10 | 74.10 | 62.00 | 74.10 | 88.45 | 0.72x |
| `Editor-CodeMirror` | 26.55 | 69.30 | 22.00 | 69.30 | 25.75 | 1.03x |
| `Editor-TipTap` | 36.90 | 80.60 | 34.40 | 80.60 | 63.20 | 0.58x |
| `Charts-observable-plot` | 41.45 | 58.40 | 39.60 | 58.40 | 51.55 | 0.80x |
| `Charts-chartjs` | 53.15 | 76.70 | 44.90 | 76.70 | 85.95 | 0.62x |
| `React-Stockcharts-SVG` | 91.20 | 104.70 | 87.90 | 104.70 | 85.05 | 1.07x |
| `Perf-Dashboard` | 54.00 | 58.20 | 48.90 | 58.20 | 71.00 | 0.76x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261217T204136Z-11f59968`
- Timestamp: `2026-12-17T20:41:36Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `11f599683e8b` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.03` vs Chromium `22.32`
- Geometric mean (`machopo / Chromium`): `0.86x`
- Peak memory (max suite): `607.9 MiB`

## Regressions (6)

- `Charts-chartjs`: machopo median +16.8%, ratio +14.5%
- `TodoMVC-Preact-Complex-DOM`: machopo median +9.2%, ratio +16.4%
- `TodoMVC-WebComponents`: machopo median +8.6%, ratio +6.7%
- `Charts-observable-plot`: machopo median +6.6%
- `TodoMVC-Svelte-Complex-DOM`: ratio +13.7%
- `Editor-TipTap`: ratio +6.8%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.30 | 60.20 | 32.10 | 60.20 | 42.75 | 0.83x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 42.90 | 57.90 | 40.20 | 57.90 | 40.00 | 1.07x |
| `TodoMVC-WebComponents` | 20.80 | 24.40 | 18.70 | 21.70 | 25.40 | 0.82x |
| `TodoMVC-React-Complex-DOM` | 37.70 | 44.60 | 35.80 | 44.60 | 42.50 | 0.89x |
| `TodoMVC-React-Redux` | 39.65 | 50.00 | 38.60 | 50.00 | 47.10 | 0.84x |
| `TodoMVC-Backbone` | 33.25 | 40.50 | 26.80 | 40.50 | 39.40 | 0.84x |
| `TodoMVC-Angular-Complex-DOM` | 33.05 | 44.60 | 31.50 | 44.60 | 37.65 | 0.88x |
| `TodoMVC-Vue` | 24.90 | 33.90 | 24.20 | 33.90 | 30.50 | 0.82x |
| `TodoMVC-jQuery` | 124.45 | 151.90 | 109.60 | 128.40 | 129.70 | 0.96x |
| `TodoMVC-Preact-Complex-DOM` | 17.20 | 19.50 | 13.40 | 19.50 | 16.00 | 1.07x |
| `TodoMVC-Svelte-Complex-DOM` | 15.70 | 20.00 | 12.70 | 20.00 | 13.90 | 1.13x |
| `TodoMVC-Lit-Complex-DOM` | 20.60 | 26.50 | 18.70 | 26.50 | 21.75 | 0.95x |
| `NewsSite-Next` | 79.35 | 94.70 | 74.80 | 88.10 | 107.45 | 0.74x |
| `NewsSite-Nuxt` | 66.95 | 73.90 | 63.30 | 72.00 | 90.00 | 0.74x |
| `Editor-CodeMirror` | 23.85 | 76.80 | 22.30 | 76.80 | 24.25 | 0.98x |
| `Editor-TipTap` | 36.50 | 79.90 | 34.40 | 79.90 | 62.65 | 0.58x |
| `Charts-observable-plot` | 45.30 | 58.60 | 39.50 | 58.60 | 52.05 | 0.87x |
| `Charts-chartjs` | 55.55 | 85.20 | 45.60 | 85.20 | 87.60 | 0.63x |
| `React-Stockcharts-SVG` | 90.65 | 106.80 | 88.50 | 106.80 | 89.20 | 1.02x |
| `Perf-Dashboard` | 52.10 | 57.30 | 49.60 | 57.30 | 72.10 | 0.72x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261224T021326Z-d79b43c2`
- Timestamp: `2026-12-24T02:13:26Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `d79b43c29237` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.67` vs Chromium `22.21`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `701.9 MiB`

## Regressions (8)

- `TodoMVC-Svelte-Complex-DOM`: machopo median +11.0%, ratio +5.6%
- `Charts-observable-plot`: machopo median +9.8%, ratio +7.8%
- `Editor-CodeMirror`: machopo median +7.9%
- `TodoMVC-Backbone`: machopo median +6.4%, ratio +7.6%
- `TodoMVC-jQuery`: machopo median +5.2%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +17.7%
- `NewsSite-Next`: ratio +5.3%
- `Editor-TipTap`: ratio +8.4%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.60 | 56.70 | 32.80 | 56.70 | 42.90 | 0.85x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 47.30 | 53.20 | 44.20 | 52.30 | 35.45 | 1.33x |
| `TodoMVC-WebComponents` | 20.50 | 23.00 | 18.90 | 21.60 | 24.90 | 0.82x |
| `TodoMVC-React-Complex-DOM` | 38.85 | 53.40 | 33.80 | 53.40 | 41.80 | 0.93x |
| `TodoMVC-React-Redux` | 40.95 | 49.70 | 38.70 | 49.70 | 46.25 | 0.89x |
| `TodoMVC-Backbone` | 36.35 | 41.70 | 32.70 | 41.70 | 40.15 | 0.91x |
| `TodoMVC-Angular-Complex-DOM` | 33.20 | 41.60 | 31.10 | 41.60 | 38.20 | 0.87x |
| `TodoMVC-Vue` | 25.65 | 33.80 | 24.00 | 33.80 | 30.90 | 0.83x |
| `TodoMVC-jQuery` | 124.30 | 129.70 | 108.10 | 128.40 | 132.75 | 0.94x |
| `TodoMVC-Preact-Complex-DOM` | 15.20 | 19.60 | 14.10 | 18.70 | 16.80 | 0.90x |
| `TodoMVC-Svelte-Complex-DOM` | 16.15 | 20.10 | 13.60 | 20.10 | 15.40 | 1.05x |
| `TodoMVC-Lit-Complex-DOM` | 22.20 | 29.70 | 20.00 | 22.60 | 22.75 | 0.98x |
| `NewsSite-Next` | 80.10 | 86.80 | 75.00 | 84.30 | 110.30 | 0.73x |
| `NewsSite-Nuxt` | 66.05 | 73.90 | 63.10 | 69.00 | 87.55 | 0.75x |
| `Editor-CodeMirror` | 24.45 | 88.10 | 22.40 | 88.10 | 25.45 | 0.96x |
| `Editor-TipTap` | 36.30 | 80.50 | 34.30 | 80.50 | 63.50 | 0.57x |
| `Charts-observable-plot` | 45.25 | 58.30 | 38.30 | 58.30 | 50.60 | 0.89x |
| `Charts-chartjs` | 52.80 | 81.00 | 47.10 | 81.00 | 90.35 | 0.58x |
| `React-Stockcharts-SVG` | 90.55 | 105.10 | 82.70 | 105.10 | 86.20 | 1.05x |
| `Perf-Dashboard` | 53.90 | 58.90 | 51.00 | 57.90 | 70.30 | 0.77x |

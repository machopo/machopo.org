# Speedometer 3.1 Benchmark Summary

- Run ID: `20261222T204029Z-833818a6`
- Timestamp: `2026-12-22T20:40:29Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `833818a63c41` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.86` vs Chromium `22.2`
- Geometric mean (`machopo / Chromium`): `0.86x`
- Peak memory (max suite): `650.1 MiB`

## Regressions (2)

- `TodoMVC-Lit-Complex-DOM`: machopo median +7.3%
- `TodoMVC-jQuery`: ratio +7.9%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.20 | 66.00 | 32.90 | 66.00 | 42.65 | 0.87x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 45.40 | 49.70 | 40.90 | 49.70 | 40.05 | 1.13x |
| `TodoMVC-WebComponents` | 21.15 | 24.30 | 18.70 | 21.30 | 26.35 | 0.80x |
| `TodoMVC-React-Complex-DOM` | 37.95 | 47.40 | 33.50 | 47.40 | 40.65 | 0.93x |
| `TodoMVC-React-Redux` | 40.50 | 49.20 | 38.10 | 49.20 | 44.50 | 0.91x |
| `TodoMVC-Backbone` | 34.15 | 44.30 | 33.00 | 44.30 | 40.60 | 0.84x |
| `TodoMVC-Angular-Complex-DOM` | 34.25 | 42.80 | 32.70 | 42.80 | 37.50 | 0.91x |
| `TodoMVC-Vue` | 25.85 | 34.50 | 22.80 | 34.50 | 31.70 | 0.82x |
| `TodoMVC-jQuery` | 118.20 | 138.50 | 107.10 | 132.40 | 115.60 | 1.02x |
| `TodoMVC-Preact-Complex-DOM` | 16.70 | 18.90 | 14.60 | 18.90 | 17.50 | 0.95x |
| `TodoMVC-Svelte-Complex-DOM` | 14.55 | 18.80 | 13.20 | 18.80 | 14.65 | 0.99x |
| `TodoMVC-Lit-Complex-DOM` | 24.15 | 25.30 | 20.20 | 24.20 | 21.90 | 1.10x |
| `NewsSite-Next` | 76.95 | 89.40 | 73.60 | 86.20 | 111.60 | 0.69x |
| `NewsSite-Nuxt` | 67.65 | 74.30 | 64.00 | 68.90 | 89.85 | 0.75x |
| `Editor-CodeMirror` | 22.65 | 76.10 | 21.40 | 76.10 | 24.60 | 0.92x |
| `Editor-TipTap` | 36.30 | 82.70 | 35.00 | 82.70 | 68.80 | 0.53x |
| `Charts-observable-plot` | 41.20 | 56.70 | 39.80 | 56.70 | 49.65 | 0.83x |
| `Charts-chartjs` | 52.95 | 79.00 | 45.50 | 79.00 | 90.20 | 0.59x |
| `React-Stockcharts-SVG` | 94.10 | 104.50 | 86.30 | 104.50 | 83.15 | 1.13x |
| `Perf-Dashboard` | 55.15 | 68.30 | 51.60 | 58.00 | 73.65 | 0.75x |

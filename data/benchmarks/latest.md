# Speedometer 3.1 Benchmark Summary

- Run ID: `20261206T204108Z-07fef91e`
- Timestamp: `2026-12-06T20:41:08Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `07fef91eff54` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `23.4` vs Chrome `27.88`
- Geometric mean (`machopo / Chrome`): `1.19x`
- Peak memory (max suite): `634.9 MiB`

## Regressions (3)

- `Charts-chartjs`: machopo median +6.9%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +12.2%
- `TodoMVC-JavaScript-ES5`: ratio +5.1%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 39.65 | 45.80 | 36.80 | 45.80 | 31.65 | 1.25x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 51.75 | 55.80 | 45.00 | 54.00 | 31.80 | 1.63x |
| `TodoMVC-WebComponents` | 25.45 | 28.40 | 23.30 | 27.00 | 20.15 | 1.26x |
| `TodoMVC-React-Complex-DOM` | 39.25 | 46.00 | 36.00 | 46.00 | 34.15 | 1.15x |
| `TodoMVC-React-Redux` | 38.55 | 47.70 | 36.60 | 47.70 | 37.90 | 1.02x |
| `TodoMVC-Backbone` | 34.00 | 39.20 | 28.10 | 39.20 | 28.95 | 1.17x |
| `TodoMVC-Angular-Complex-DOM` | 39.85 | 46.80 | 35.20 | 46.80 | 30.00 | 1.33x |
| `TodoMVC-Vue` | 31.35 | 36.60 | 27.30 | 36.60 | 23.30 | 1.35x |
| `TodoMVC-jQuery` | 149.00 | 154.20 | 130.10 | 154.10 | 102.60 | 1.45x |
| `TodoMVC-Preact-Complex-DOM` | 17.00 | 19.20 | 15.60 | 19.20 | 12.95 | 1.31x |
| `TodoMVC-Svelte-Complex-DOM` | 16.45 | 19.10 | 14.90 | 19.10 | 11.70 | 1.41x |
| `TodoMVC-Lit-Complex-DOM` | 22.25 | 24.30 | 20.30 | 23.50 | 19.70 | 1.13x |
| `NewsSite-Next` | 85.45 | 98.40 | 81.60 | 98.40 | 83.75 | 1.02x |
| `NewsSite-Nuxt` | 72.90 | 81.70 | 68.10 | 79.80 | 61.80 | 1.18x |
| `Editor-CodeMirror` | 23.00 | 43.30 | 21.30 | 43.30 | 21.15 | 1.09x |
| `Editor-TipTap` | 64.20 | 91.30 | 56.90 | 91.30 | 54.10 | 1.19x |
| `Charts-observable-plot` | 40.20 | 67.40 | 34.90 | 67.40 | 41.75 | 0.96x |
| `Charts-chartjs` | 64.20 | 79.50 | 52.20 | 79.50 | 73.15 | 0.88x |
| `React-Stockcharts-SVG` | 95.05 | 106.70 | 86.90 | 106.70 | 73.75 | 1.29x |
| `Perf-Dashboard` | 58.90 | 73.50 | 55.70 | 63.00 | 57.20 | 1.03x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261207T203814Z-36ff6738`
- Timestamp: `2026-12-07T20:38:14Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `36ff67386b44` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `24.74` vs Chrome `28.2`
- Geometric mean (`machopo / Chrome`): `1.14x`
- Peak memory (max suite): `609.8 MiB`

## Regressions (2)

- `TodoMVC-Lit-Complex-DOM`: ratio +14.3%
- `TodoMVC-Backbone`: ratio +7.1%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 38.55 | 48.10 | 33.70 | 48.10 | 32.55 | 1.18x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 48.70 | 53.90 | 47.50 | 53.90 | 34.20 | 1.42x |
| `TodoMVC-WebComponents` | 23.60 | 25.30 | 22.40 | 25.30 | 18.65 | 1.27x |
| `TodoMVC-React-Complex-DOM` | 38.20 | 46.20 | 34.30 | 46.20 | 33.00 | 1.16x |
| `TodoMVC-React-Redux` | 38.35 | 51.60 | 36.30 | 51.60 | 38.45 | 1.00x |
| `TodoMVC-Backbone` | 33.65 | 39.30 | 32.10 | 39.30 | 26.75 | 1.26x |
| `TodoMVC-Angular-Complex-DOM` | 36.10 | 55.00 | 32.80 | 55.00 | 30.55 | 1.18x |
| `TodoMVC-Vue` | 30.00 | 39.20 | 27.40 | 39.20 | 23.45 | 1.28x |
| `TodoMVC-jQuery` | 148.50 | 153.20 | 125.20 | 149.00 | 101.20 | 1.47x |
| `TodoMVC-Preact-Complex-DOM` | 16.85 | 20.50 | 15.90 | 20.50 | 12.90 | 1.31x |
| `TodoMVC-Svelte-Complex-DOM` | 16.00 | 19.50 | 15.40 | 19.50 | 11.60 | 1.38x |
| `TodoMVC-Lit-Complex-DOM` | 22.65 | 23.80 | 20.60 | 22.80 | 17.55 | 1.29x |
| `NewsSite-Next` | 82.25 | 88.20 | 75.90 | 86.80 | 80.00 | 1.03x |
| `NewsSite-Nuxt` | 65.00 | 70.30 | 62.50 | 70.30 | 63.80 | 1.02x |
| `Editor-CodeMirror` | 22.50 | 39.90 | 21.00 | 39.90 | 20.90 | 1.08x |
| `Editor-TipTap` | 37.65 | 82.60 | 35.90 | 82.60 | 54.20 | 0.69x |
| `Charts-observable-plot` | 40.60 | 56.90 | 37.30 | 56.90 | 41.80 | 0.97x |
| `Charts-chartjs` | 60.55 | 83.80 | 50.00 | 83.80 | 70.75 | 0.86x |
| `React-Stockcharts-SVG` | 94.15 | 115.90 | 86.00 | 115.90 | 72.80 | 1.29x |
| `Perf-Dashboard` | 60.30 | 64.50 | 54.60 | 61.70 | 59.20 | 1.02x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261208T203829Z-0100b702`
- Timestamp: `2026-12-08T20:38:29Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `0100b702ffa2` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.69` vs Chrome `27.49`
- Geometric mean (`machopo / Chrome`): `1.07x`
- Peak memory (max suite): `624.8 MiB`

## Regressions (3)

- `Charts-observable-plot`: machopo median +6.7%
- `Editor-CodeMirror`: ratio +7.5%
- `TodoMVC-React-Redux`: ratio +7.2%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.75 | 44.40 | 33.50 | 44.40 | 37.30 | 0.99x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 45.15 | 52.40 | 41.70 | 52.40 | 34.05 | 1.33x |
| `TodoMVC-WebComponents` | 22.40 | 24.10 | 18.70 | 24.10 | 19.70 | 1.14x |
| `TodoMVC-React-Complex-DOM` | 37.55 | 45.80 | 35.10 | 45.80 | 32.15 | 1.17x |
| `TodoMVC-React-Redux` | 39.15 | 48.60 | 37.90 | 48.60 | 36.60 | 1.07x |
| `TodoMVC-Backbone` | 33.40 | 38.90 | 27.10 | 38.90 | 26.60 | 1.26x |
| `TodoMVC-Angular-Complex-DOM` | 34.05 | 43.70 | 29.30 | 43.70 | 29.80 | 1.14x |
| `TodoMVC-Vue` | 25.75 | 32.90 | 25.10 | 32.90 | 25.30 | 1.02x |
| `TodoMVC-jQuery` | 118.20 | 141.90 | 98.90 | 125.00 | 104.85 | 1.13x |
| `TodoMVC-Preact-Complex-DOM` | 17.45 | 18.90 | 13.20 | 18.90 | 14.60 | 1.20x |
| `TodoMVC-Svelte-Complex-DOM` | 15.45 | 20.00 | 13.80 | 20.00 | 11.95 | 1.29x |
| `TodoMVC-Lit-Complex-DOM` | 21.00 | 25.60 | 19.30 | 22.30 | 18.50 | 1.14x |
| `NewsSite-Next` | 75.45 | 84.20 | 73.20 | 84.20 | 79.10 | 0.95x |
| `NewsSite-Nuxt` | 64.15 | 70.70 | 60.60 | 69.10 | 62.95 | 1.02x |
| `Editor-CodeMirror` | 23.20 | 45.30 | 20.30 | 45.30 | 20.05 | 1.16x |
| `Editor-TipTap` | 38.15 | 82.70 | 36.00 | 82.70 | 53.45 | 0.71x |
| `Charts-observable-plot` | 43.30 | 55.10 | 35.00 | 55.10 | 44.80 | 0.97x |
| `Charts-chartjs` | 61.10 | 83.60 | 49.90 | 83.60 | 77.75 | 0.79x |
| `React-Stockcharts-SVG` | 91.60 | 106.00 | 86.40 | 106.00 | 75.15 | 1.22x |
| `Perf-Dashboard` | 57.20 | 67.40 | 54.40 | 67.40 | 58.90 | 0.97x |

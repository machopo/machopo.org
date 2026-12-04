# Speedometer 3.1 Benchmark Summary

- Run ID: `20261204T203809Z-9df93d25`
- Timestamp: `2026-12-04T20:38:09Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `9df93d259152` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `20.1` vs Chrome `27.72`
- Geometric mean (`machopo / Chrome`): `1.38x`
- Peak memory (max suite): `617.7 MiB`

## Regressions (4)

- `Charts-chartjs`: ratio +7.5%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +6.1%
- `TodoMVC-Angular-Complex-DOM`: ratio +7.1%
- `TodoMVC-jQuery`: ratio +6.6%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 40.55 | 49.70 | 36.80 | 49.70 | 35.45 | 1.14x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 54.15 | 67.00 | 49.50 | 58.20 | 32.10 | 1.69x |
| `TodoMVC-WebComponents` | 29.70 | 32.30 | 27.50 | 30.40 | 20.00 | 1.49x |
| `TodoMVC-React-Complex-DOM` | 40.15 | 50.20 | 38.20 | 50.20 | 33.05 | 1.21x |
| `TodoMVC-React-Redux` | 39.70 | 48.50 | 38.40 | 48.50 | 38.40 | 1.03x |
| `TodoMVC-Backbone` | 37.25 | 44.50 | 33.80 | 44.50 | 28.50 | 1.31x |
| `TodoMVC-Angular-Complex-DOM` | 39.75 | 50.50 | 36.10 | 50.50 | 29.25 | 1.36x |
| `TodoMVC-Vue` | 32.40 | 39.10 | 30.30 | 39.10 | 23.60 | 1.37x |
| `TodoMVC-jQuery` | 148.30 | 161.60 | 127.80 | 156.50 | 98.40 | 1.51x |
| `TodoMVC-Preact-Complex-DOM` | 19.55 | 22.60 | 16.30 | 22.60 | 14.20 | 1.38x |
| `TodoMVC-Svelte-Complex-DOM` | 20.40 | 23.80 | 18.60 | 23.80 | 12.00 | 1.70x |
| `TodoMVC-Lit-Complex-DOM` | 28.95 | 32.10 | 23.80 | 32.10 | 18.45 | 1.57x |
| `NewsSite-Next` | 101.20 | 120.10 | 100.30 | 113.60 | 82.40 | 1.23x |
| `NewsSite-Nuxt` | 93.65 | 116.70 | 85.90 | 97.20 | 60.95 | 1.54x |
| `Editor-CodeMirror` | 27.60 | 46.30 | 25.90 | 46.30 | 20.80 | 1.33x |
| `Editor-TipTap` | 167.05 | 182.80 | 157.00 | 182.80 | 54.80 | 3.05x |
| `Charts-observable-plot` | 47.20 | 60.20 | 43.30 | 60.20 | 40.70 | 1.16x |
| `Charts-chartjs` | 67.45 | 82.50 | 61.70 | 82.50 | 71.80 | 0.94x |
| `React-Stockcharts-SVG` | 101.60 | 115.10 | 94.30 | 115.10 | 77.90 | 1.30x |
| `Perf-Dashboard` | 71.50 | 91.90 | 64.10 | 71.90 | 60.75 | 1.18x |

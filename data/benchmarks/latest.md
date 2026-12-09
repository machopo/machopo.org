# Speedometer 3.1 Benchmark Summary

- Run ID: `20261209T203838Z-23179cea`
- Timestamp: `2026-12-09T20:38:38Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `23179ceac000` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.04` vs Chrome `28.07`
- Geometric mean (`machopo / Chrome`): `1.08x`
- Peak memory (max suite): `634.1 MiB`

## Regressions (5)

- `TodoMVC-Svelte-Complex-DOM`: ratio +5.4%
- `TodoMVC-Vue`: ratio +16.7%
- `TodoMVC-Preact-Complex-DOM`: ratio +11.2%
- `TodoMVC-JavaScript-ES5`: ratio +15.1%
- `Charts-observable-plot`: ratio +5.0%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.55 | 44.20 | 32.40 | 44.20 | 31.35 | 1.13x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 43.05 | 55.70 | 41.00 | 55.70 | 32.65 | 1.32x |
| `TodoMVC-WebComponents` | 21.00 | 24.20 | 18.80 | 22.10 | 19.50 | 1.08x |
| `TodoMVC-React-Complex-DOM` | 37.40 | 45.30 | 35.00 | 45.30 | 33.65 | 1.11x |
| `TodoMVC-React-Redux` | 40.50 | 59.80 | 38.70 | 59.80 | 37.50 | 1.08x |
| `TodoMVC-Backbone` | 34.05 | 41.10 | 29.50 | 41.10 | 27.45 | 1.24x |
| `TodoMVC-Angular-Complex-DOM` | 32.25 | 43.00 | 31.20 | 43.00 | 28.95 | 1.11x |
| `TodoMVC-Vue` | 26.90 | 33.60 | 24.70 | 33.60 | 22.65 | 1.19x |
| `TodoMVC-jQuery` | 119.70 | 133.00 | 102.90 | 126.30 | 105.20 | 1.14x |
| `TodoMVC-Preact-Complex-DOM` | 17.95 | 20.50 | 15.40 | 19.30 | 13.50 | 1.33x |
| `TodoMVC-Svelte-Complex-DOM` | 16.15 | 18.80 | 14.80 | 18.80 | 11.85 | 1.36x |
| `TodoMVC-Lit-Complex-DOM` | 21.30 | 27.00 | 19.20 | 27.00 | 19.00 | 1.12x |
| `NewsSite-Next` | 77.95 | 85.20 | 75.10 | 85.20 | 81.45 | 0.96x |
| `NewsSite-Nuxt` | 62.60 | 71.90 | 60.40 | 71.90 | 65.90 | 0.95x |
| `Editor-CodeMirror` | 21.50 | 41.70 | 20.50 | 41.70 | 20.00 | 1.07x |
| `Editor-TipTap` | 37.10 | 86.70 | 35.10 | 86.70 | 55.60 | 0.67x |
| `Charts-observable-plot` | 40.65 | 56.70 | 38.70 | 56.70 | 40.05 | 1.01x |
| `Charts-chartjs` | 56.95 | 81.90 | 52.60 | 81.90 | 73.60 | 0.77x |
| `React-Stockcharts-SVG` | 90.65 | 109.60 | 85.80 | 109.60 | 71.65 | 1.27x |
| `Perf-Dashboard` | 56.00 | 63.10 | 53.90 | 63.10 | 59.35 | 0.94x |

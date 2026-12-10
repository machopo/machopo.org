# Speedometer 3.1 Benchmark Summary

- Run ID: `20261210T203901Z-5e2d84eb`
- Timestamp: `2026-12-10T20:39:01Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `5e2d84ebc5b6` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.49` vs Chrome `27.82`
- Geometric mean (`machopo / Chrome`): `1.05x`
- Peak memory (max suite): `619.4 MiB`

## Regressions (4)

- `Editor-CodeMirror`: machopo median +12.8%, ratio +15.4%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: machopo median +5.2%
- `NewsSite-Nuxt`: ratio +11.2%
- `TodoMVC-Lit-Complex-DOM`: ratio +9.1%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.10 | 50.60 | 32.90 | 50.60 | 33.80 | 1.04x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 45.30 | 53.70 | 39.60 | 53.70 | 33.45 | 1.35x |
| `TodoMVC-WebComponents` | 18.50 | 24.40 | 17.20 | 24.40 | 19.80 | 0.93x |
| `TodoMVC-React-Complex-DOM` | 37.05 | 50.30 | 32.20 | 50.30 | 32.80 | 1.13x |
| `TodoMVC-React-Redux` | 39.15 | 51.80 | 37.30 | 51.80 | 37.85 | 1.03x |
| `TodoMVC-Backbone` | 32.80 | 40.90 | 27.20 | 40.90 | 27.55 | 1.19x |
| `TodoMVC-Angular-Complex-DOM` | 32.70 | 43.30 | 30.70 | 43.30 | 30.20 | 1.08x |
| `TodoMVC-Vue` | 26.20 | 34.00 | 24.00 | 34.00 | 23.10 | 1.13x |
| `TodoMVC-jQuery` | 121.35 | 141.10 | 102.20 | 128.50 | 107.90 | 1.12x |
| `TodoMVC-Preact-Complex-DOM` | 14.55 | 18.30 | 12.80 | 18.30 | 14.05 | 1.04x |
| `TodoMVC-Svelte-Complex-DOM` | 14.25 | 18.10 | 12.40 | 18.10 | 11.15 | 1.28x |
| `TodoMVC-Lit-Complex-DOM` | 21.65 | 25.40 | 18.40 | 25.40 | 17.70 | 1.22x |
| `NewsSite-Next` | 76.65 | 82.00 | 72.90 | 82.00 | 81.20 | 0.94x |
| `NewsSite-Nuxt` | 65.30 | 70.30 | 60.30 | 70.30 | 61.80 | 1.06x |
| `Editor-CodeMirror` | 24.25 | 44.00 | 21.80 | 44.00 | 19.55 | 1.24x |
| `Editor-TipTap` | 38.45 | 79.40 | 35.00 | 79.40 | 56.40 | 0.68x |
| `Charts-observable-plot` | 40.95 | 61.90 | 34.30 | 61.90 | 46.55 | 0.88x |
| `Charts-chartjs` | 54.95 | 77.60 | 49.60 | 77.60 | 74.15 | 0.74x |
| `React-Stockcharts-SVG` | 93.30 | 107.80 | 89.10 | 107.80 | 75.60 | 1.23x |
| `Perf-Dashboard` | 53.90 | 61.20 | 48.70 | 59.50 | 56.40 | 0.96x |

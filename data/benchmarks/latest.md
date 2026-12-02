# Speedometer 3.1 Benchmark Summary

- Run ID: `20261202T204033Z-1615359e`
- Timestamp: `2026-12-02T20:40:33Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `1615359e3ae5` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `19.02` vs Chrome `28.14`
- Geometric mean (`machopo / Chrome`): `1.48x`
- Peak memory (max suite): `621.3 MiB`

## Regressions (7)

- `Charts-chartjs`: machopo median +6.4%, ratio +23.4%
- `NewsSite-Next`: machopo median +6.1%
- `TodoMVC-React-Complex-DOM`: ratio +7.5%
- `TodoMVC-Backbone`: ratio +10.6%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +16.3%
- `TodoMVC-Preact-Complex-DOM`: ratio +8.8%
- `React-Stockcharts-SVG`: ratio +6.0%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 41.75 | 47.30 | 38.90 | 47.30 | 33.30 | 1.25x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 56.40 | 73.10 | 48.90 | 58.10 | 32.60 | 1.73x |
| `TodoMVC-WebComponents` | 36.10 | 39.20 | 33.70 | 35.40 | 19.70 | 1.83x |
| `TodoMVC-React-Complex-DOM` | 42.40 | 53.70 | 39.60 | 49.10 | 31.00 | 1.37x |
| `TodoMVC-React-Redux` | 41.20 | 49.00 | 39.80 | 49.00 | 36.05 | 1.14x |
| `TodoMVC-Backbone` | 39.20 | 43.80 | 36.00 | 43.80 | 27.15 | 1.44x |
| `TodoMVC-Angular-Complex-DOM` | 39.10 | 52.90 | 36.40 | 52.90 | 29.45 | 1.33x |
| `TodoMVC-Vue` | 34.30 | 40.20 | 29.40 | 40.20 | 23.10 | 1.48x |
| `TodoMVC-jQuery` | 149.05 | 159.50 | 137.10 | 156.50 | 106.65 | 1.40x |
| `TodoMVC-Preact-Complex-DOM` | 21.70 | 24.90 | 17.10 | 23.90 | 12.15 | 1.79x |
| `TodoMVC-Svelte-Complex-DOM` | 22.15 | 24.90 | 20.10 | 24.90 | 12.25 | 1.81x |
| `TodoMVC-Lit-Complex-DOM` | 28.55 | 33.50 | 26.00 | 31.90 | 19.70 | 1.45x |
| `NewsSite-Next` | 122.30 | 126.80 | 111.20 | 123.30 | 84.75 | 1.44x |
| `NewsSite-Nuxt` | 103.25 | 129.00 | 100.50 | 118.00 | 61.35 | 1.68x |
| `Editor-CodeMirror` | 30.40 | 49.60 | 26.80 | 49.60 | 19.85 | 1.53x |
| `Editor-TipTap` | 129.40 | 142.10 | 121.30 | 142.10 | 56.50 | 2.29x |
| `Charts-observable-plot` | 55.25 | 72.60 | 50.10 | 72.60 | 45.75 | 1.21x |
| `Charts-chartjs` | 68.50 | 99.40 | 61.40 | 99.40 | 68.55 | 1.00x |
| `React-Stockcharts-SVG` | 110.55 | 128.10 | 105.70 | 122.90 | 71.35 | 1.55x |
| `Perf-Dashboard` | 78.45 | 85.20 | 76.10 | 85.20 | 57.25 | 1.37x |

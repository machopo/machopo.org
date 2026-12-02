# Speedometer 3.1 Benchmark Summary

- Run ID: `20261202T004714Z-98f7d19e`
- Timestamp: `2026-12-02T00:47:14Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `98f7d19efd30` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `19.22` vs Chrome `27.78`
- Geometric mean (`machopo / Chrome`): `1.45x`
- Peak memory (max suite): `632.0 MiB`

## Regressions (3)

- `Editor-CodeMirror`: machopo median +8.6%, ratio +13.7%
- `TodoMVC-Svelte-Complex-DOM`: ratio +9.2%
- `TodoMVC-JavaScript-ES5`: ratio +7.9%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 42.45 | 48.30 | 40.60 | 48.20 | 33.05 | 1.28x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 55.05 | 69.50 | 51.50 | 66.00 | 37.00 | 1.49x |
| `TodoMVC-WebComponents` | 34.60 | 38.50 | 32.70 | 35.60 | 19.65 | 1.76x |
| `TodoMVC-React-Complex-DOM` | 41.15 | 52.80 | 39.40 | 52.80 | 32.35 | 1.27x |
| `TodoMVC-React-Redux` | 42.70 | 52.40 | 38.00 | 52.40 | 37.15 | 1.15x |
| `TodoMVC-Backbone` | 38.20 | 44.70 | 32.20 | 44.70 | 29.25 | 1.31x |
| `TodoMVC-Angular-Complex-DOM` | 39.95 | 50.00 | 38.10 | 50.00 | 29.40 | 1.36x |
| `TodoMVC-Vue` | 34.10 | 42.20 | 30.70 | 42.20 | 23.55 | 1.45x |
| `TodoMVC-jQuery` | 146.45 | 161.60 | 127.00 | 156.30 | 100.25 | 1.46x |
| `TodoMVC-Preact-Complex-DOM` | 21.50 | 26.30 | 19.30 | 24.30 | 13.10 | 1.64x |
| `TodoMVC-Svelte-Complex-DOM` | 22.10 | 25.40 | 20.30 | 25.40 | 11.20 | 1.97x |
| `TodoMVC-Lit-Complex-DOM` | 27.90 | 31.90 | 25.70 | 31.90 | 17.00 | 1.64x |
| `NewsSite-Next` | 115.25 | 124.20 | 110.40 | 122.10 | 80.80 | 1.43x |
| `NewsSite-Nuxt` | 103.10 | 121.00 | 97.60 | 106.40 | 63.15 | 1.63x |
| `Editor-CodeMirror` | 31.50 | 46.50 | 26.40 | 46.50 | 19.10 | 1.65x |
| `Editor-TipTap` | 128.35 | 141.00 | 121.90 | 141.00 | 56.55 | 2.27x |
| `Charts-observable-plot` | 53.85 | 67.70 | 48.80 | 67.70 | 46.40 | 1.16x |
| `Charts-chartjs` | 64.40 | 90.50 | 58.00 | 90.50 | 79.50 | 0.81x |
| `React-Stockcharts-SVG` | 110.05 | 123.70 | 107.40 | 123.70 | 75.30 | 1.46x |
| `Perf-Dashboard` | 80.65 | 96.70 | 76.50 | 83.90 | 59.75 | 1.35x |

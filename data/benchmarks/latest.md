# Speedometer 3.1 Benchmark Summary

- Run ID: `20261129T204019Z-421698b6`
- Timestamp: `2026-11-29T20:40:19Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `421698b6eaa8` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `19.26` vs Chrome `27.76`
- Geometric mean (`machopo / Chrome`): `1.44x`
- Peak memory (max suite): `619.8 MiB`

> WARNING: Chrome baseline drifted by +6.08% on the same machine and Chrome version.

## Regressions (6)

- `TodoMVC-Lit-Complex-DOM`: ratio +7.1%
- `TodoMVC-Backbone`: ratio +8.0%
- `TodoMVC-Preact-Complex-DOM`: ratio +7.0%
- `TodoMVC-Angular-Complex-DOM`: ratio +6.5%
- `TodoMVC-React-Complex-DOM`: ratio +8.3%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +7.9%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 40.30 | 45.70 | 35.40 | 45.70 | 35.65 | 1.13x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 55.15 | 70.20 | 51.10 | 62.60 | 33.05 | 1.67x |
| `TodoMVC-WebComponents` | 31.95 | 36.70 | 30.00 | 32.20 | 20.25 | 1.58x |
| `TodoMVC-React-Complex-DOM` | 42.00 | 53.30 | 38.50 | 53.30 | 31.75 | 1.32x |
| `TodoMVC-React-Redux` | 42.35 | 55.60 | 40.00 | 55.60 | 37.65 | 1.12x |
| `TodoMVC-Backbone` | 40.15 | 45.20 | 37.80 | 45.20 | 27.25 | 1.47x |
| `TodoMVC-Angular-Complex-DOM` | 41.05 | 56.20 | 37.50 | 56.20 | 28.30 | 1.45x |
| `TodoMVC-Vue` | 31.75 | 39.30 | 29.50 | 39.30 | 24.15 | 1.31x |
| `TodoMVC-jQuery` | 149.50 | 172.70 | 129.20 | 152.50 | 102.55 | 1.46x |
| `TodoMVC-Preact-Complex-DOM` | 22.10 | 25.10 | 20.60 | 24.20 | 14.30 | 1.55x |
| `TodoMVC-Svelte-Complex-DOM` | 22.10 | 25.10 | 19.70 | 25.10 | 12.15 | 1.82x |
| `TodoMVC-Lit-Complex-DOM` | 29.25 | 32.60 | 25.10 | 28.60 | 17.85 | 1.64x |
| `NewsSite-Next` | 115.65 | 129.00 | 111.80 | 129.00 | 80.65 | 1.43x |
| `NewsSite-Nuxt` | 102.75 | 124.10 | 95.90 | 103.90 | 65.80 | 1.56x |
| `Editor-CodeMirror` | 30.05 | 47.00 | 25.90 | 47.00 | 19.85 | 1.51x |
| `Editor-TipTap` | 126.60 | 146.50 | 122.60 | 146.50 | 53.65 | 2.36x |
| `Charts-observable-plot` | 52.95 | 64.30 | 46.10 | 64.30 | 46.35 | 1.14x |
| `Charts-chartjs` | 67.45 | 88.40 | 59.70 | 88.40 | 68.25 | 0.99x |
| `React-Stockcharts-SVG` | 108.30 | 122.80 | 104.80 | 122.80 | 77.30 | 1.40x |
| `Perf-Dashboard` | 82.15 | 93.00 | 76.40 | 82.50 | 57.90 | 1.42x |

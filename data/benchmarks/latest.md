# Speedometer 3.1 Benchmark Summary

- Run ID: `20261130T204313Z-eeafe2d1`
- Timestamp: `2026-11-30T20:43:13Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `eeafe2d1fa8c` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `19.29` vs Chrome `27.97`
- Geometric mean (`machopo / Chrome`): `1.45x`
- Peak memory (max suite): `655.1 MiB`

## Regressions (5)

- `TodoMVC-WebComponents`: machopo median +10.8%, ratio +10.8%
- `TodoMVC-Vue`: machopo median +6.1%, ratio +6.1%
- `TodoMVC-JavaScript-ES5`: ratio +5.4%
- `NewsSite-Nuxt`: ratio +8.7%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +5.2%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 42.10 | 46.30 | 39.40 | 46.30 | 35.35 | 1.19x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 55.90 | 69.30 | 51.80 | 65.40 | 31.85 | 1.76x |
| `TodoMVC-WebComponents` | 35.40 | 39.50 | 33.70 | 39.50 | 20.25 | 1.75x |
| `TodoMVC-React-Complex-DOM` | 40.45 | 54.70 | 38.80 | 54.70 | 31.70 | 1.28x |
| `TodoMVC-React-Redux` | 42.55 | 50.10 | 40.20 | 50.10 | 38.60 | 1.10x |
| `TodoMVC-Backbone` | 37.60 | 43.90 | 33.20 | 43.90 | 27.60 | 1.36x |
| `TodoMVC-Angular-Complex-DOM` | 40.80 | 52.30 | 38.10 | 52.30 | 30.75 | 1.33x |
| `TodoMVC-Vue` | 33.70 | 39.50 | 32.80 | 39.50 | 24.15 | 1.40x |
| `TodoMVC-jQuery` | 149.60 | 167.70 | 130.00 | 157.70 | 98.75 | 1.51x |
| `TodoMVC-Preact-Complex-DOM` | 21.10 | 25.30 | 19.40 | 25.30 | 13.35 | 1.58x |
| `TodoMVC-Svelte-Complex-DOM` | 21.60 | 24.00 | 17.00 | 24.00 | 11.95 | 1.81x |
| `TodoMVC-Lit-Complex-DOM` | 27.60 | 30.40 | 25.20 | 30.40 | 16.85 | 1.64x |
| `NewsSite-Next` | 112.80 | 127.50 | 111.00 | 127.50 | 81.15 | 1.39x |
| `NewsSite-Nuxt` | 105.70 | 133.20 | 97.70 | 110.70 | 62.25 | 1.70x |
| `Editor-CodeMirror` | 29.00 | 45.90 | 26.00 | 45.90 | 20.00 | 1.45x |
| `Editor-TipTap` | 128.15 | 140.70 | 121.70 | 140.70 | 53.95 | 2.38x |
| `Charts-observable-plot` | 54.55 | 63.70 | 48.20 | 63.70 | 46.00 | 1.19x |
| `Charts-chartjs` | 63.70 | 87.70 | 58.30 | 87.70 | 70.75 | 0.90x |
| `React-Stockcharts-SVG` | 110.85 | 129.60 | 103.60 | 124.20 | 75.80 | 1.46x |
| `Perf-Dashboard` | 82.50 | 89.40 | 76.00 | 84.50 | 57.20 | 1.44x |

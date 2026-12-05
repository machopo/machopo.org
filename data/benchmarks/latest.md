# Speedometer 3.1 Benchmark Summary

- Run ID: `20261205T204113Z-af82e6f4`
- Timestamp: `2026-12-05T20:41:13Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `af82e6f4cccb` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `22.35` vs Chrome `27.97`
- Geometric mean (`machopo / Chrome`): `1.25x`
- Peak memory (max suite): `588.8 MiB`

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 39.70 | 47.10 | 35.40 | 47.10 | 33.30 | 1.19x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 51.00 | 57.20 | 48.90 | 57.20 | 35.15 | 1.45x |
| `TodoMVC-WebComponents` | 25.80 | 32.50 | 24.20 | 27.80 | 20.25 | 1.27x |
| `TodoMVC-React-Complex-DOM` | 39.25 | 43.80 | 38.40 | 43.50 | 34.20 | 1.15x |
| `TodoMVC-React-Redux` | 38.55 | 47.40 | 36.70 | 47.40 | 36.50 | 1.06x |
| `TodoMVC-Backbone` | 35.60 | 40.70 | 28.30 | 40.70 | 28.30 | 1.26x |
| `TodoMVC-Angular-Complex-DOM` | 38.40 | 51.40 | 34.10 | 51.40 | 28.50 | 1.35x |
| `TodoMVC-Vue` | 30.40 | 37.30 | 29.30 | 37.30 | 23.40 | 1.30x |
| `TodoMVC-jQuery` | 146.15 | 156.80 | 125.60 | 150.20 | 102.65 | 1.42x |
| `TodoMVC-Preact-Complex-DOM` | 18.35 | 23.90 | 15.80 | 23.90 | 13.20 | 1.39x |
| `TodoMVC-Svelte-Complex-DOM` | 18.05 | 20.40 | 16.00 | 20.40 | 11.20 | 1.61x |
| `TodoMVC-Lit-Complex-DOM` | 24.40 | 27.30 | 21.60 | 26.00 | 17.45 | 1.40x |
| `NewsSite-Next` | 91.50 | 101.10 | 88.50 | 101.10 | 82.40 | 1.11x |
| `NewsSite-Nuxt` | 82.90 | 90.10 | 78.70 | 90.10 | 62.60 | 1.32x |
| `Editor-CodeMirror` | 25.20 | 44.50 | 23.30 | 44.50 | 20.35 | 1.24x |
| `Editor-TipTap` | 95.30 | 127.30 | 89.60 | 127.30 | 54.80 | 1.74x |
| `Charts-observable-plot` | 43.35 | 58.30 | 39.80 | 58.30 | 45.10 | 0.96x |
| `Charts-chartjs` | 60.05 | 87.90 | 52.70 | 87.90 | 71.25 | 0.84x |
| `React-Stockcharts-SVG` | 93.85 | 106.30 | 88.70 | 106.30 | 74.55 | 1.26x |
| `Perf-Dashboard` | 59.75 | 70.90 | 56.00 | 64.20 | 57.15 | 1.05x |

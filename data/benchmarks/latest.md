# Speedometer 3.1 Benchmark Summary

- Run ID: `20261129T084703Z-5c5cde00`
- Timestamp: `2026-11-29T08:47:03Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `5c5cde00a7de` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `17.89` vs Chrome `26.17`
- Geometric mean (`machopo / Chrome`): `1.46x`
- Peak memory (max suite): `651.8 MiB`

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 44.10 | 50.30 | 38.30 | 50.30 | 33.80 | 1.30x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 60.80 | 73.00 | 53.60 | 73.00 | 39.30 | 1.55x |
| `TodoMVC-WebComponents` | 34.95 | 40.90 | 29.80 | 33.50 | 19.15 | 1.83x |
| `TodoMVC-React-Complex-DOM` | 44.70 | 53.80 | 42.40 | 52.60 | 36.60 | 1.22x |
| `TodoMVC-React-Redux` | 42.90 | 54.90 | 39.40 | 54.90 | 37.70 | 1.14x |
| `TodoMVC-Backbone` | 38.75 | 45.50 | 34.20 | 44.50 | 28.40 | 1.36x |
| `TodoMVC-Angular-Complex-DOM` | 43.60 | 53.60 | 40.80 | 53.60 | 32.00 | 1.36x |
| `TodoMVC-Vue` | 33.70 | 39.40 | 27.80 | 39.40 | 24.00 | 1.40x |
| `TodoMVC-jQuery` | 162.25 | 191.00 | 151.80 | 170.50 | 109.85 | 1.48x |
| `TodoMVC-Preact-Complex-DOM` | 22.10 | 26.20 | 20.00 | 25.50 | 15.30 | 1.44x |
| `TodoMVC-Svelte-Complex-DOM` | 21.80 | 26.40 | 18.80 | 26.40 | 12.15 | 1.79x |
| `TodoMVC-Lit-Complex-DOM` | 28.15 | 32.80 | 25.80 | 32.80 | 18.40 | 1.53x |
| `NewsSite-Next` | 137.90 | 168.80 | 124.60 | 135.40 | 90.75 | 1.52x |
| `NewsSite-Nuxt` | 110.90 | 141.70 | 105.10 | 108.90 | 65.40 | 1.70x |
| `Editor-CodeMirror` | 33.85 | 51.20 | 28.50 | 51.20 | 22.40 | 1.51x |
| `Editor-TipTap` | 144.20 | 150.40 | 129.20 | 150.40 | 60.45 | 2.39x |
| `Charts-observable-plot` | 57.75 | 79.40 | 48.10 | 79.40 | 45.35 | 1.27x |
| `Charts-chartjs` | 77.20 | 102.40 | 69.60 | 102.40 | 80.15 | 0.96x |
| `React-Stockcharts-SVG` | 130.75 | 150.00 | 121.20 | 150.00 | 83.20 | 1.57x |
| `Perf-Dashboard` | 90.80 | 113.70 | 84.50 | 88.00 | 63.20 | 1.44x |

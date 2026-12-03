# Speedometer 3.1 Benchmark Summary

- Run ID: `20261203T203718Z-18dc3a05`
- Timestamp: `2026-12-03T20:37:18Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `18dc3a05e35b` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `19.06` vs Chrome `27.89`
- Geometric mean (`machopo / Chrome`): `1.46x`
- Peak memory (max suite): `623.9 MiB`

## Regressions (3)

- `Editor-TipTap`: machopo median +42.0%, ratio +43.4%
- `TodoMVC-Lit-Complex-DOM`: machopo median +5.8%, ratio +12.0%
- `TodoMVC-JavaScript-ES5`: ratio +6.3%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 43.20 | 48.80 | 41.00 | 48.80 | 32.40 | 1.33x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 54.55 | 70.90 | 49.60 | 60.30 | 34.30 | 1.59x |
| `TodoMVC-WebComponents` | 33.40 | 39.70 | 30.70 | 35.10 | 19.55 | 1.71x |
| `TodoMVC-React-Complex-DOM` | 42.85 | 55.80 | 40.30 | 53.60 | 31.20 | 1.37x |
| `TodoMVC-React-Redux` | 40.20 | 57.40 | 38.30 | 57.40 | 37.20 | 1.08x |
| `TodoMVC-Backbone` | 38.90 | 44.90 | 31.90 | 44.90 | 26.00 | 1.50x |
| `TodoMVC-Angular-Complex-DOM` | 40.10 | 51.80 | 37.40 | 51.80 | 31.60 | 1.27x |
| `TodoMVC-Vue` | 34.35 | 42.60 | 32.60 | 42.60 | 25.45 | 1.35x |
| `TodoMVC-jQuery` | 150.50 | 165.40 | 131.40 | 164.10 | 106.45 | 1.41x |
| `TodoMVC-Preact-Complex-DOM` | 20.50 | 26.90 | 17.40 | 26.90 | 12.80 | 1.60x |
| `TodoMVC-Svelte-Complex-DOM` | 22.80 | 25.10 | 17.40 | 24.50 | 12.30 | 1.85x |
| `TodoMVC-Lit-Complex-DOM` | 30.20 | 35.80 | 26.40 | 34.10 | 18.60 | 1.62x |
| `NewsSite-Next` | 118.55 | 129.60 | 111.30 | 124.60 | 83.45 | 1.42x |
| `NewsSite-Nuxt` | 100.85 | 131.20 | 97.30 | 114.50 | 63.30 | 1.59x |
| `Editor-CodeMirror` | 29.15 | 50.40 | 26.20 | 50.40 | 19.35 | 1.51x |
| `Editor-TipTap` | 183.80 | 202.50 | 174.60 | 202.50 | 55.95 | 3.29x |
| `Charts-observable-plot` | 53.35 | 62.20 | 46.60 | 62.20 | 43.45 | 1.23x |
| `Charts-chartjs` | 64.30 | 88.90 | 56.50 | 88.90 | 73.60 | 0.87x |
| `React-Stockcharts-SVG` | 103.00 | 118.80 | 100.90 | 118.80 | 73.40 | 1.40x |
| `Perf-Dashboard` | 71.80 | 81.10 | 69.00 | 73.40 | 55.85 | 1.29x |

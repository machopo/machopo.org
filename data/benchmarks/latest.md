# Speedometer 3.1 Benchmark Summary

- Run ID: `20261211T203858Z-b7221f99`
- Timestamp: `2026-12-11T20:38:58Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Radeon Graphics (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `b7221f99180e` (`perf` profile), Chrome: `152.0.7977.82`
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.73` vs Chrome `28.02`
- Geometric mean (`machopo / Chrome`): `1.05x`
- Peak memory (max suite): `602.9 MiB`

## Regressions (5)

- `TodoMVC-React-Redux`: machopo median +7.7%, ratio +7.4%
- `TodoMVC-jQuery`: machopo median +6.5%, ratio +15.3%
- `NewsSite-Next`: machopo median +5.7%, ratio +5.3%
- `TodoMVC-Preact-Complex-DOM`: ratio +8.7%
- `TodoMVC-React-Complex-DOM`: ratio +10.6%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chrome median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.30 | 51.00 | 32.50 | 51.00 | 33.75 | 1.08x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 44.60 | 53.70 | 40.00 | 53.70 | 32.00 | 1.39x |
| `TodoMVC-WebComponents` | 18.85 | 21.90 | 17.70 | 21.30 | 20.10 | 0.94x |
| `TodoMVC-React-Complex-DOM` | 36.30 | 44.80 | 34.80 | 44.80 | 29.05 | 1.25x |
| `TodoMVC-React-Redux` | 42.15 | 50.30 | 38.90 | 50.30 | 37.95 | 1.11x |
| `TodoMVC-Backbone` | 33.40 | 43.30 | 26.00 | 43.30 | 26.90 | 1.24x |
| `TodoMVC-Angular-Complex-DOM` | 32.15 | 42.30 | 28.50 | 42.30 | 31.70 | 1.01x |
| `TodoMVC-Vue` | 24.55 | 32.30 | 22.80 | 32.30 | 24.80 | 0.99x |
| `TodoMVC-jQuery` | 129.20 | 149.30 | 110.10 | 131.50 | 99.60 | 1.30x |
| `TodoMVC-Preact-Complex-DOM` | 14.80 | 18.00 | 14.10 | 17.00 | 13.15 | 1.13x |
| `TodoMVC-Svelte-Complex-DOM` | 13.35 | 19.60 | 12.60 | 19.60 | 11.70 | 1.14x |
| `TodoMVC-Lit-Complex-DOM` | 21.20 | 23.20 | 18.70 | 21.70 | 17.35 | 1.22x |
| `NewsSite-Next` | 81.00 | 90.60 | 74.50 | 90.60 | 81.50 | 0.99x |
| `NewsSite-Nuxt` | 62.75 | 71.60 | 60.90 | 67.50 | 68.00 | 0.92x |
| `Editor-CodeMirror` | 23.35 | 45.20 | 21.00 | 45.20 | 19.30 | 1.21x |
| `Editor-TipTap` | 36.40 | 121.90 | 34.20 | 121.90 | 54.00 | 0.67x |
| `Charts-observable-plot` | 39.50 | 62.40 | 34.30 | 62.40 | 44.60 | 0.89x |
| `Charts-chartjs` | 49.60 | 78.30 | 44.60 | 78.30 | 74.45 | 0.67x |
| `React-Stockcharts-SVG` | 93.20 | 108.70 | 89.50 | 107.90 | 76.50 | 1.22x |
| `Perf-Dashboard` | 54.90 | 58.10 | 49.40 | 58.10 | 57.10 | 0.96x |

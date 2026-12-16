# Speedometer 3.1 Benchmark Summary

- Run ID: `20261216T203852Z-21e18100`
- Timestamp: `2026-12-16T20:38:52Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `21e1810004b8` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.07` vs Chromium `22.32`
- Geometric mean (`machopo / Chromium`): `0.86x`
- Peak memory (max suite): `650.8 MiB`

## Regressions (8)

- `TodoMVC-Lit-Complex-DOM`: machopo median +6.3%, ratio +9.3%
- `TodoMVC-JavaScript-ES5`: machopo median +6.3%, ratio +10.3%
- `TodoMVC-jQuery`: machopo median +6.2%, ratio +6.0%
- `Charts-observable-plot`: machopo median +6.1%, ratio +9.4%
- `TodoMVC-Svelte-Complex-DOM`: machopo median +5.9%
- `NewsSite-Nuxt`: machopo median +5.0%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +5.4%
- `TodoMVC-React-Complex-DOM`: ratio +6.8%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.25 | 62.00 | 33.00 | 62.00 | 43.55 | 0.86x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 47.50 | 51.80 | 44.40 | 51.80 | 37.85 | 1.25x |
| `TodoMVC-WebComponents` | 19.15 | 24.10 | 18.50 | 21.00 | 24.95 | 0.77x |
| `TodoMVC-React-Complex-DOM` | 37.85 | 50.40 | 33.50 | 50.40 | 41.05 | 0.92x |
| `TodoMVC-React-Redux` | 40.50 | 49.10 | 38.40 | 49.10 | 44.40 | 0.91x |
| `TodoMVC-Backbone` | 34.50 | 41.60 | 28.30 | 41.60 | 40.00 | 0.86x |
| `TodoMVC-Angular-Complex-DOM` | 35.45 | 51.00 | 32.80 | 51.00 | 37.15 | 0.95x |
| `TodoMVC-Vue` | 24.50 | 34.90 | 22.30 | 34.90 | 30.10 | 0.81x |
| `TodoMVC-jQuery` | 124.85 | 137.80 | 106.30 | 135.00 | 130.55 | 0.96x |
| `TodoMVC-Preact-Complex-DOM` | 15.75 | 20.00 | 12.80 | 20.00 | 17.05 | 0.92x |
| `TodoMVC-Svelte-Complex-DOM` | 15.15 | 18.10 | 13.10 | 18.10 | 15.25 | 0.99x |
| `TodoMVC-Lit-Complex-DOM` | 21.80 | 23.80 | 19.50 | 23.10 | 21.45 | 1.02x |
| `NewsSite-Next` | 79.15 | 89.60 | 73.60 | 89.00 | 110.55 | 0.72x |
| `NewsSite-Nuxt` | 67.85 | 71.70 | 62.10 | 71.70 | 91.00 | 0.75x |
| `Editor-CodeMirror` | 24.10 | 87.60 | 21.50 | 87.60 | 25.15 | 0.96x |
| `Editor-TipTap` | 35.85 | 88.90 | 34.50 | 88.90 | 65.70 | 0.55x |
| `Charts-observable-plot` | 42.50 | 58.60 | 38.40 | 58.60 | 49.60 | 0.86x |
| `Charts-chartjs` | 47.55 | 86.70 | 44.30 | 86.70 | 85.90 | 0.55x |
| `React-Stockcharts-SVG` | 90.60 | 113.00 | 85.80 | 113.00 | 81.80 | 1.11x |
| `Perf-Dashboard` | 55.45 | 58.30 | 51.90 | 58.30 | 74.95 | 0.74x |

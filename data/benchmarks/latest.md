# Speedometer 3.1 Benchmark Summary

- Run ID: `20261228T203950Z-959d052f`
- Timestamp: `2026-12-28T20:39:50Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `959d052f241c` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.32` vs Chromium `21.95`
- Geometric mean (`machopo / Chromium`): `0.83x`
- Peak memory (max suite): `741.9 MiB`

## Regressions (2)

- `Charts-observable-plot`: machopo median +7.4%, ratio +6.8%
- `Editor-TipTap`: machopo median +5.2%, ratio +5.2%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.15 | 63.80 | 32.90 | 63.80 | 44.50 | 0.81x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 43.90 | 51.10 | 39.30 | 50.90 | 40.15 | 1.09x |
| `TodoMVC-WebComponents` | 21.05 | 24.50 | 18.70 | 20.80 | 27.05 | 0.78x |
| `TodoMVC-React-Complex-DOM` | 35.55 | 54.60 | 33.40 | 54.60 | 42.75 | 0.83x |
| `TodoMVC-React-Redux` | 39.85 | 55.00 | 37.10 | 55.00 | 46.25 | 0.86x |
| `TodoMVC-Backbone` | 35.40 | 37.80 | 34.00 | 36.70 | 39.50 | 0.90x |
| `TodoMVC-Angular-Complex-DOM` | 33.10 | 43.80 | 28.90 | 43.80 | 37.90 | 0.87x |
| `TodoMVC-Vue` | 25.25 | 32.60 | 22.50 | 32.60 | 30.75 | 0.82x |
| `TodoMVC-jQuery` | 122.55 | 140.20 | 110.70 | 132.50 | 119.50 | 1.03x |
| `TodoMVC-Preact-Complex-DOM` | 14.80 | 20.00 | 13.10 | 20.00 | 18.35 | 0.81x |
| `TodoMVC-Svelte-Complex-DOM` | 14.80 | 20.00 | 12.40 | 20.00 | 14.65 | 1.01x |
| `TodoMVC-Lit-Complex-DOM` | 23.05 | 27.00 | 21.10 | 27.00 | 23.50 | 0.98x |
| `NewsSite-Next` | 78.50 | 87.80 | 73.30 | 83.70 | 111.10 | 0.71x |
| `NewsSite-Nuxt` | 64.30 | 68.80 | 60.70 | 68.80 | 85.65 | 0.75x |
| `Editor-CodeMirror` | 22.30 | 77.30 | 21.40 | 77.30 | 25.00 | 0.89x |
| `Editor-TipTap` | 38.75 | 82.60 | 34.90 | 82.60 | 65.55 | 0.59x |
| `Charts-observable-plot` | 44.25 | 60.00 | 38.10 | 60.00 | 53.00 | 0.83x |
| `Charts-chartjs` | 51.45 | 71.80 | 46.00 | 71.80 | 90.85 | 0.57x |
| `React-Stockcharts-SVG` | 86.05 | 102.40 | 80.30 | 102.40 | 82.80 | 1.04x |
| `Perf-Dashboard` | 53.20 | 62.50 | 51.30 | 62.50 | 72.05 | 0.74x |

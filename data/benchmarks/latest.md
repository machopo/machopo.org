# Speedometer 3.1 Benchmark Summary

- Run ID: `20261227T204132Z-4aff6822`
- Timestamp: `2026-12-27T20:41:32Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `4aff6822bd13` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.54` vs Chromium `22.03`
- Geometric mean (`machopo / Chromium`): `0.86x`
- Peak memory (max suite): `751.9 MiB`

## Regressions (2)

- `TodoMVC-Angular-Complex-DOM`: machopo median +5.6%, ratio +12.3%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: ratio +7.7%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.20 | 62.10 | 35.30 | 62.10 | 44.50 | 0.84x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 45.55 | 59.30 | 44.00 | 59.30 | 39.30 | 1.16x |
| `TodoMVC-WebComponents` | 21.85 | 26.10 | 20.10 | 22.90 | 24.80 | 0.88x |
| `TodoMVC-React-Complex-DOM` | 38.10 | 50.60 | 32.90 | 50.60 | 41.75 | 0.91x |
| `TodoMVC-React-Redux` | 40.50 | 49.60 | 38.10 | 49.60 | 47.15 | 0.86x |
| `TodoMVC-Backbone` | 34.60 | 45.50 | 28.00 | 45.50 | 40.40 | 0.86x |
| `TodoMVC-Angular-Complex-DOM` | 36.50 | 46.50 | 30.10 | 46.50 | 37.25 | 0.98x |
| `TodoMVC-Vue` | 27.00 | 32.90 | 25.10 | 32.90 | 30.85 | 0.88x |
| `TodoMVC-jQuery` | 127.05 | 135.20 | 103.90 | 134.10 | 125.60 | 1.01x |
| `TodoMVC-Preact-Complex-DOM` | 17.30 | 18.40 | 15.70 | 18.40 | 17.85 | 0.97x |
| `TodoMVC-Svelte-Complex-DOM` | 15.30 | 17.80 | 13.00 | 17.80 | 15.45 | 0.99x |
| `TodoMVC-Lit-Complex-DOM` | 23.75 | 26.10 | 21.40 | 26.10 | 23.35 | 1.02x |
| `NewsSite-Next` | 78.80 | 88.80 | 73.80 | 84.50 | 108.45 | 0.73x |
| `NewsSite-Nuxt` | 67.30 | 74.10 | 62.30 | 71.20 | 89.50 | 0.75x |
| `Editor-CodeMirror` | 23.15 | 64.70 | 21.80 | 64.70 | 25.30 | 0.92x |
| `Editor-TipTap` | 36.85 | 85.00 | 34.50 | 85.00 | 65.55 | 0.56x |
| `Charts-observable-plot` | 41.20 | 58.10 | 38.10 | 58.10 | 52.70 | 0.78x |
| `Charts-chartjs` | 50.00 | 78.90 | 48.40 | 78.90 | 86.75 | 0.58x |
| `React-Stockcharts-SVG` | 91.70 | 114.30 | 86.70 | 114.30 | 82.55 | 1.11x |
| `Perf-Dashboard` | 53.85 | 61.30 | 50.70 | 57.80 | 70.90 | 0.76x |

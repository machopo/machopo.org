# Speedometer 3.1 Benchmark Summary

- Run ID: `20261230T204241Z-5943e53b`
- Timestamp: `2026-12-30T20:42:41Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `5943e53b1303` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.63` vs Chromium `22.17`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `758.2 MiB`

## Regressions (5)

- `Editor-CodeMirror`: machopo median +12.5%, ratio +14.6%
- `Charts-chartjs`: machopo median +6.4%, ratio +11.5%
- `Perf-Dashboard`: machopo median +5.7%, ratio +7.2%
- `TodoMVC-Vue`: machopo median +5.6%
- `TodoMVC-Preact-Complex-DOM`: ratio +8.5%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 35.80 | 61.20 | 33.10 | 61.20 | 42.60 | 0.84x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 43.95 | 49.50 | 40.20 | 49.30 | 41.15 | 1.07x |
| `TodoMVC-WebComponents` | 23.70 | 28.40 | 22.50 | 28.40 | 24.75 | 0.96x |
| `TodoMVC-React-Complex-DOM` | 36.20 | 50.10 | 33.10 | 50.10 | 43.20 | 0.84x |
| `TodoMVC-React-Redux` | 40.75 | 48.70 | 38.90 | 48.70 | 45.20 | 0.90x |
| `TodoMVC-Backbone` | 34.85 | 40.70 | 33.70 | 40.70 | 40.20 | 0.87x |
| `TodoMVC-Angular-Complex-DOM` | 33.15 | 42.70 | 29.00 | 42.70 | 38.05 | 0.87x |
| `TodoMVC-Vue` | 28.45 | 32.10 | 24.50 | 32.10 | 30.70 | 0.93x |
| `TodoMVC-jQuery` | 119.70 | 139.40 | 111.10 | 132.70 | 124.20 | 0.96x |
| `TodoMVC-Preact-Complex-DOM` | 17.20 | 18.60 | 13.60 | 18.60 | 16.30 | 1.06x |
| `TodoMVC-Svelte-Complex-DOM` | 15.85 | 21.00 | 13.70 | 21.00 | 16.05 | 0.99x |
| `TodoMVC-Lit-Complex-DOM` | 23.70 | 25.70 | 21.10 | 25.70 | 21.40 | 1.11x |
| `NewsSite-Next` | 78.30 | 97.30 | 75.40 | 97.30 | 108.10 | 0.72x |
| `NewsSite-Nuxt` | 66.15 | 79.90 | 63.60 | 79.90 | 90.50 | 0.73x |
| `Editor-CodeMirror` | 24.30 | 61.90 | 21.20 | 61.90 | 24.35 | 1.00x |
| `Editor-TipTap` | 38.15 | 78.00 | 35.70 | 78.00 | 64.30 | 0.59x |
| `Charts-observable-plot` | 40.90 | 55.00 | 35.50 | 55.00 | 51.85 | 0.79x |
| `Charts-chartjs` | 49.90 | 68.30 | 44.20 | 68.30 | 86.35 | 0.58x |
| `React-Stockcharts-SVG` | 87.90 | 104.40 | 81.70 | 100.90 | 88.55 | 0.99x |
| `Perf-Dashboard` | 55.45 | 59.50 | 51.20 | 58.70 | 72.05 | 0.77x |

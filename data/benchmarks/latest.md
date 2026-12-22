# Speedometer 3.1 Benchmark Summary

- Run ID: `20261222T021749Z-cf5959bc`
- Timestamp: `2026-12-22T02:17:49Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `cf5959bc0966` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.71` vs Chromium `22.57`
- Geometric mean (`machopo / Chromium`): `0.88x`
- Peak memory (max suite): `659.9 MiB`

## Regressions (2)

- `TodoMVC-Lit-Complex-DOM`: machopo median +5.9%, ratio +8.5%
- `TodoMVC-React-Redux`: ratio +10.1%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.50 | 57.50 | 35.80 | 57.50 | 42.30 | 0.89x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 47.90 | 58.60 | 43.60 | 58.60 | 42.00 | 1.14x |
| `TodoMVC-WebComponents` | 20.75 | 25.40 | 18.70 | 25.40 | 24.90 | 0.83x |
| `TodoMVC-React-Complex-DOM` | 37.65 | 47.00 | 34.70 | 47.00 | 41.05 | 0.92x |
| `TodoMVC-React-Redux` | 41.60 | 61.90 | 38.60 | 61.90 | 44.00 | 0.95x |
| `TodoMVC-Backbone` | 35.15 | 44.10 | 31.40 | 44.10 | 39.85 | 0.88x |
| `TodoMVC-Angular-Complex-DOM` | 34.60 | 42.80 | 29.50 | 42.80 | 36.80 | 0.94x |
| `TodoMVC-Vue` | 25.80 | 32.60 | 23.10 | 32.60 | 31.55 | 0.82x |
| `TodoMVC-jQuery` | 123.90 | 131.60 | 103.80 | 131.60 | 130.80 | 0.95x |
| `TodoMVC-Preact-Complex-DOM` | 16.70 | 19.20 | 12.70 | 19.20 | 15.25 | 1.10x |
| `TodoMVC-Svelte-Complex-DOM` | 14.75 | 17.80 | 13.10 | 17.80 | 14.20 | 1.04x |
| `TodoMVC-Lit-Complex-DOM` | 22.50 | 24.00 | 19.80 | 22.00 | 20.65 | 1.09x |
| `NewsSite-Next` | 79.30 | 90.60 | 75.50 | 90.60 | 111.65 | 0.71x |
| `NewsSite-Nuxt` | 66.20 | 75.20 | 64.40 | 74.90 | 85.55 | 0.77x |
| `Editor-CodeMirror` | 24.05 | 75.30 | 21.70 | 75.30 | 26.35 | 0.91x |
| `Editor-TipTap` | 36.10 | 82.30 | 34.70 | 82.30 | 63.15 | 0.57x |
| `Charts-observable-plot` | 41.65 | 56.50 | 36.20 | 56.50 | 49.60 | 0.84x |
| `Charts-chartjs` | 53.60 | 79.80 | 45.20 | 79.80 | 87.05 | 0.62x |
| `React-Stockcharts-SVG` | 90.90 | 108.00 | 83.70 | 100.80 | 82.15 | 1.11x |
| `Perf-Dashboard` | 54.05 | 59.60 | 49.70 | 59.60 | 69.90 | 0.77x |

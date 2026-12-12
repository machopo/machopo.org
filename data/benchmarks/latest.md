# Speedometer 3.1 Benchmark Summary

- Run ID: `20261212T080907Z-72b384af`
- Timestamp: `2026-12-12T08:09:07Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `72b384afb496` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `26.87` vs Chromium `22.22`
- Geometric mean (`machopo / Chromium`): `0.83x`
- Peak memory (max suite): `587.9 MiB`

## Regressions (3)

- `Charts-chartjs`: machopo median +8.7%
- `Charts-observable-plot`: machopo median +5.8%
- `TodoMVC-Svelte-Complex-DOM`: machopo median +5.2%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.15 | 62.50 | 31.90 | 62.50 | 42.65 | 0.85x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 42.95 | 51.00 | 40.20 | 51.00 | 38.70 | 1.11x |
| `TodoMVC-WebComponents` | 19.40 | 23.10 | 18.60 | 23.10 | 25.90 | 0.75x |
| `TodoMVC-React-Complex-DOM` | 37.15 | 45.10 | 34.90 | 45.10 | 45.30 | 0.82x |
| `TodoMVC-React-Redux` | 39.40 | 56.70 | 36.90 | 56.70 | 45.10 | 0.87x |
| `TodoMVC-Backbone` | 32.85 | 39.60 | 28.10 | 39.60 | 39.30 | 0.84x |
| `TodoMVC-Angular-Complex-DOM` | 32.20 | 41.40 | 29.00 | 41.40 | 39.35 | 0.82x |
| `TodoMVC-Vue` | 24.20 | 37.10 | 23.10 | 37.10 | 30.45 | 0.79x |
| `TodoMVC-jQuery` | 110.05 | 150.40 | 104.60 | 139.20 | 123.05 | 0.89x |
| `TodoMVC-Preact-Complex-DOM` | 14.70 | 18.90 | 11.80 | 18.30 | 15.60 | 0.94x |
| `TodoMVC-Svelte-Complex-DOM` | 14.05 | 17.40 | 12.60 | 17.40 | 14.55 | 0.97x |
| `TodoMVC-Lit-Complex-DOM` | 20.85 | 23.80 | 17.50 | 21.10 | 22.70 | 0.92x |
| `NewsSite-Next` | 77.75 | 88.50 | 73.90 | 85.50 | 110.30 | 0.70x |
| `NewsSite-Nuxt` | 62.45 | 74.20 | 60.40 | 74.20 | 90.20 | 0.69x |
| `Editor-CodeMirror` | 23.95 | 52.70 | 20.80 | 52.70 | 22.90 | 1.05x |
| `Editor-TipTap` | 35.95 | 80.00 | 34.50 | 80.00 | 69.95 | 0.51x |
| `Charts-observable-plot` | 41.80 | 61.60 | 34.70 | 61.60 | 52.20 | 0.80x |
| `Charts-chartjs` | 53.90 | 93.50 | 47.60 | 93.50 | 86.80 | 0.62x |
| `React-Stockcharts-SVG` | 94.75 | 104.40 | 84.30 | 104.40 | 84.70 | 1.12x |
| `Perf-Dashboard` | 54.35 | 62.50 | 52.50 | 60.50 | 72.55 | 0.75x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261225T204237Z-2941fc23`
- Timestamp: `2026-12-25T20:42:37Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `2941fc2370aa` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.22` vs Chromium `21.92`
- Geometric mean (`machopo / Chromium`): `0.87x`
- Peak memory (max suite): `712.7 MiB`

## Regressions (7)

- `TodoMVC-Angular-Complex-DOM`: machopo median +9.9%, ratio +14.8%
- `Editor-TipTap`: machopo median +8.5%, ratio +7.5%
- `Charts-observable-plot`: machopo median +8.1%, ratio +6.0%
- `TodoMVC-Svelte-Complex-DOM`: machopo median +7.5%, ratio +7.1%
- `Editor-CodeMirror`: machopo median +5.1%
- `TodoMVC-WebComponents`: ratio +9.3%
- `React-Stockcharts-SVG`: ratio +8.4%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.95 | 57.20 | 34.40 | 57.20 | 43.70 | 0.85x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 47.80 | 54.80 | 44.00 | 50.10 | 40.15 | 1.19x |
| `TodoMVC-WebComponents` | 20.35 | 22.70 | 19.00 | 22.20 | 25.05 | 0.81x |
| `TodoMVC-React-Complex-DOM` | 38.05 | 47.30 | 35.50 | 47.30 | 44.40 | 0.86x |
| `TodoMVC-React-Redux` | 40.55 | 56.10 | 39.10 | 56.10 | 50.40 | 0.80x |
| `TodoMVC-Backbone` | 34.35 | 43.10 | 28.00 | 43.10 | 40.25 | 0.85x |
| `TodoMVC-Angular-Complex-DOM` | 38.35 | 54.00 | 29.90 | 54.00 | 38.20 | 1.00x |
| `TodoMVC-Vue` | 25.25 | 34.20 | 24.30 | 34.20 | 30.00 | 0.84x |
| `TodoMVC-jQuery` | 123.75 | 135.50 | 103.40 | 135.50 | 125.00 | 0.99x |
| `TodoMVC-Preact-Complex-DOM` | 16.90 | 20.50 | 14.60 | 20.50 | 16.10 | 1.05x |
| `TodoMVC-Svelte-Complex-DOM` | 15.85 | 17.00 | 12.20 | 17.00 | 15.85 | 1.00x |
| `TodoMVC-Lit-Complex-DOM` | 23.10 | 28.10 | 19.80 | 28.10 | 21.15 | 1.09x |
| `NewsSite-Next` | 81.50 | 91.40 | 74.30 | 91.40 | 111.05 | 0.73x |
| `NewsSite-Nuxt` | 68.70 | 75.60 | 64.20 | 72.00 | 92.20 | 0.75x |
| `Editor-CodeMirror` | 25.55 | 53.90 | 22.40 | 53.90 | 27.65 | 0.92x |
| `Editor-TipTap` | 39.00 | 89.70 | 35.70 | 89.70 | 69.95 | 0.56x |
| `Charts-observable-plot` | 44.95 | 63.90 | 39.40 | 63.90 | 50.15 | 0.90x |
| `Charts-chartjs` | 54.50 | 78.90 | 46.00 | 78.90 | 87.60 | 0.62x |
| `React-Stockcharts-SVG` | 89.45 | 106.50 | 85.60 | 106.50 | 79.80 | 1.12x |
| `Perf-Dashboard` | 53.30 | 56.20 | 50.20 | 56.20 | 71.90 | 0.74x |

# Speedometer 3.1 Benchmark Summary

- Run ID: `20261218T204312Z-4f487a53`
- Timestamp: `2026-12-18T20:43:12Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `4f487a534f44` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.05` vs Chromium `22.29`
- Geometric mean (`machopo / Chromium`): `0.89x`
- Peak memory (max suite): `662.5 MiB`

## Regressions (11)

- `TodoMVC-Angular-Complex-DOM`: machopo median +17.9%, ratio +16.2%
- `Editor-CodeMirror`: machopo median +14.0%, ratio +20.2%
- `Editor-TipTap`: machopo median +11.5%, ratio +9.2%
- `NewsSite-Next`: machopo median +9.4%, ratio +6.0%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: machopo median +8.0%, ratio +14.2%
- `React-Stockcharts-SVG`: machopo median +7.4%, ratio +8.5%
- `TodoMVC-Vue`: machopo median +7.2%, ratio +11.6%
- `TodoMVC-React-Redux`: machopo median +6.9%, ratio +11.7%
- `TodoMVC-Lit-Complex-DOM`: machopo median +6.1%
- `Perf-Dashboard`: machopo median +5.6%
- `TodoMVC-JavaScript-ES5`: ratio +5.2%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 36.70 | 61.80 | 33.90 | 61.80 | 42.25 | 0.87x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 46.35 | 52.20 | 44.10 | 50.70 | 37.85 | 1.22x |
| `TodoMVC-WebComponents` | 19.45 | 23.10 | 18.60 | 23.10 | 25.25 | 0.77x |
| `TodoMVC-React-Complex-DOM` | 38.45 | 48.10 | 34.10 | 48.10 | 41.40 | 0.93x |
| `TodoMVC-React-Redux` | 42.40 | 56.20 | 39.10 | 56.20 | 45.10 | 0.94x |
| `TodoMVC-Backbone` | 33.70 | 40.20 | 27.60 | 40.20 | 39.65 | 0.85x |
| `TodoMVC-Angular-Complex-DOM` | 38.95 | 47.20 | 31.20 | 47.20 | 38.20 | 1.02x |
| `TodoMVC-Vue` | 26.70 | 34.20 | 22.90 | 34.20 | 29.30 | 0.91x |
| `TodoMVC-jQuery` | 117.90 | 134.20 | 105.80 | 134.20 | 131.75 | 0.89x |
| `TodoMVC-Preact-Complex-DOM` | 16.10 | 19.70 | 14.30 | 19.70 | 16.30 | 0.99x |
| `TodoMVC-Svelte-Complex-DOM` | 16.45 | 20.70 | 13.30 | 20.70 | 15.00 | 1.10x |
| `TodoMVC-Lit-Complex-DOM` | 21.85 | 23.90 | 18.70 | 23.70 | 22.90 | 0.95x |
| `NewsSite-Next` | 86.80 | 92.70 | 77.00 | 91.50 | 110.85 | 0.78x |
| `NewsSite-Nuxt` | 69.10 | 89.10 | 66.00 | 89.10 | 90.30 | 0.77x |
| `Editor-CodeMirror` | 27.20 | 87.40 | 25.40 | 87.40 | 23.00 | 1.18x |
| `Editor-TipTap` | 40.70 | 90.60 | 39.00 | 90.60 | 63.95 | 0.64x |
| `Charts-observable-plot` | 45.60 | 60.00 | 40.10 | 60.00 | 52.05 | 0.88x |
| `Charts-chartjs` | 50.50 | 76.90 | 47.30 | 76.90 | 90.30 | 0.56x |
| `React-Stockcharts-SVG` | 97.35 | 108.60 | 91.50 | 108.60 | 88.25 | 1.10x |
| `Perf-Dashboard` | 55.00 | 66.50 | 50.90 | 60.30 | 72.50 | 0.76x |

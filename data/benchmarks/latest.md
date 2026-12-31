# Speedometer 3.1 Benchmark Summary

- Run ID: `20261231T203846Z-affccec4`
- Timestamp: `2026-12-31T20:38:46Z`
- Machine: `steam-machine` — Steam Machine (SteamOS) (AMD Custom CPU 1772, AMD Steam Machine (RADV NAVI33) (DiscreteGpu, Vulkan))
- machopo: `affccec4a251` (`perf` profile, ThinLTO, no PGO), Chromium: `158.0.8127.107` (no PGO)
- Iterations: 10, Valid suites: 20/20
- Speedometer 3.1 score: machopo `25.16` vs Chromium `22.44`
- Geometric mean (`machopo / Chromium`): `0.89x`
- Peak memory (max suite): `785.9 MiB`

## Regressions (7)

- `TodoMVC-React-Redux`: machopo median +10.2%, ratio +9.6%
- `Charts-chartjs`: machopo median +9.6%, ratio +8.7%
- `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM`: machopo median +9.4%, ratio +16.4%
- `TodoMVC-React-Complex-DOM`: machopo median +7.6%, ratio +14.2%
- `TodoMVC-Angular-Complex-DOM`: machopo median +6.9%, ratio +10.3%
- `TodoMVC-JavaScript-ES5`: machopo median +5.2%, ratio +5.9%
- `TodoMVC-Svelte-Complex-DOM`: ratio +7.0%

## Suites

| Suite | machopo median (ms) | p95 (ms) | min (ms) | first (ms) | Chromium median (ms) | Ratio |
| --- | --- | --- | --- | --- | --- | --- |
| `TodoMVC-JavaScript-ES5` | 37.65 | 63.30 | 34.00 | 63.30 | 42.30 | 0.89x |
| `TodoMVC-JavaScript-ES6-Webpack-Complex-DOM` | 48.10 | 51.00 | 42.30 | 50.40 | 38.70 | 1.24x |
| `TodoMVC-WebComponents` | 24.15 | 28.90 | 23.50 | 28.90 | 26.25 | 0.92x |
| `TodoMVC-React-Complex-DOM` | 38.95 | 55.00 | 35.60 | 55.00 | 40.70 | 0.96x |
| `TodoMVC-React-Redux` | 44.90 | 51.10 | 40.60 | 51.10 | 45.45 | 0.99x |
| `TodoMVC-Backbone` | 34.45 | 40.20 | 33.30 | 40.20 | 40.60 | 0.85x |
| `TodoMVC-Angular-Complex-DOM` | 35.45 | 44.20 | 32.30 | 43.70 | 36.90 | 0.96x |
| `TodoMVC-Vue` | 27.05 | 32.80 | 24.80 | 32.80 | 30.55 | 0.89x |
| `TodoMVC-jQuery` | 119.75 | 147.80 | 108.60 | 131.90 | 123.30 | 0.97x |
| `TodoMVC-Preact-Complex-DOM` | 17.70 | 19.30 | 15.10 | 19.30 | 16.30 | 1.09x |
| `TodoMVC-Svelte-Complex-DOM` | 15.75 | 20.70 | 14.10 | 20.70 | 14.90 | 1.06x |
| `TodoMVC-Lit-Complex-DOM` | 22.45 | 24.10 | 19.30 | 24.10 | 20.70 | 1.08x |
| `NewsSite-Next` | 79.65 | 90.60 | 76.10 | 90.60 | 110.55 | 0.72x |
| `NewsSite-Nuxt` | 66.95 | 73.50 | 64.00 | 73.50 | 93.35 | 0.72x |
| `Editor-CodeMirror` | 22.50 | 72.60 | 20.70 | 72.60 | 23.05 | 0.98x |
| `Editor-TipTap` | 37.75 | 86.10 | 36.00 | 86.10 | 64.25 | 0.59x |
| `Charts-observable-plot` | 42.50 | 55.00 | 36.90 | 55.00 | 51.80 | 0.82x |
| `Charts-chartjs` | 54.70 | 77.70 | 45.30 | 77.70 | 87.10 | 0.63x |
| `React-Stockcharts-SVG` | 86.60 | 101.20 | 80.10 | 101.20 | 84.85 | 1.02x |
| `Perf-Dashboard` | 56.25 | 63.50 | 53.30 | 60.10 | 72.00 | 0.78x |

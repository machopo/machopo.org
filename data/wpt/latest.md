# WPT Coverage Summary

- Run ID: `20261230T175444Z-5943e53b`
- Timestamp: `2026-12-30T17:54:44Z`
- machopo commit: `5943e53b13032e0c6dfaa9f09f3c3cff5f6ab76d`
- WPT commit: `0f195499f06d0833e768b01a1a8ce942b8622fc8`
- Machine: `steam-machine` (`release` profile, `2824s`)

## Overview

| Scope | Subtests passing | Test files passing | Fail | Error | Timeout | Crash | Skip |
| --- | --- | --- | --- | --- | --- | --- | --- |
| All WPT | 1868094/2162576 (86.4%) | 39340/69208 (56.8%) | 25241 | 2948 | 1596 | 3 | 80 |
| Enrolled (`include.txt`) | 874931/925768 (94.5%) | 20570/24521 (83.9%) | 3247 | 500 | 204 | 0 | 0 |

## Changes

- Regressions: 34
- Newly passing / improvements: 952
- Enroll candidates: 95

### Regressions (top 20)

- `/css/css-grid/grid-items/grid-items-minimum-width-vertical-lr-002.html`: pass -> fail (subtests 44 -> 0)
- `/css/css-grid/grid-items/grid-items-minimum-width-vertical-rl-002.html`: pass -> fail (subtests 44 -> 0)
- `/css/css-flexbox/abspos/flex-abspos-staticpos-align-self-vertWM-004.html`: fail -> fail (subtests 2 -> 0)
- `/css/WOFF2/header-reserved-001.xht`: pass -> fail (subtests 1 -> 0)
- `/css/css-grid/grid-lanes/intrinsic-sizing/grid-lanes-intrinsic-size-dynamic-block-size-column.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-grid/grid-lanes/intrinsic-sizing/grid-lanes-intrinsic-size-dynamic-block-size-row.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-grid/subgrid/grid-gap-005.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-grid/subgrid/grid-gap-006.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-grid/subgrid/grid-gap-larger-001.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-transforms/individual-transform/stacking-context-001.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-view-transitions/view-transition-name-is-backdrop-filter-root.html`: pass -> fail (subtests 1 -> 0)
- `/css/filter-effects/backdrop-filter-backdrop-root-animation-in-effect.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-201.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-202.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-203.html`: pass -> fail (subtests 1 -> 0)
- `/html/browsers/browsing-the-web/overlapping-navigations-and-traversals/same-document-traversal-cross-document-traversal.html`: pass -> timeout (subtests 2 -> 1)
- `/html/semantics/grouping-content/the-ol-element/reversed-1d.html`: pass -> fail (subtests 1 -> 0)
- `/html/semantics/popovers/popover-progress-backdrop.html`: pass -> fail (subtests 1 -> 0)
- `/infrastructure/reftest/reftest_match_and_mismatch-2.html`: pass -> fail (subtests 1 -> 0)
- `/infrastructure/reftest/testdriver.html`: pass -> fail (subtests 1 -> 0)

### Enroll candidates (top 20)

- `referrer-policy/gen/`: files 1001/1001 (100.0%), subtests 7042/7042 (100.0%)
- `html/canvas/offscreen/drawing-images-to-the-canvas/`: files 54/54 (100.0%), subtests 54/54 (100.0%)
- `html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/`: files 27/27 (100.0%), subtests 27/27 (100.0%)
- `css/css-inline/dominant-baseline/`: files 23/23 (100.0%), subtests 23/23 (100.0%)
- `css/css-style-attr/`: files 16/16 (100.0%), subtests 16/16 (100.0%)
- `css/css-text/crashtests/`: files 13/13 (100.0%), subtests 13/13 (100.0%)
- `css/css-grid/subgrid/crashtests/`: files 12/12 (100.0%), subtests 12/12 (100.0%)
- `css/css-page/crashtests/`: files 10/10 (100.0%), subtests 10/10 (100.0%)
- `css/CSS2/box/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `css/css-text/text-encoding/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `css/css-ruby/crashtests/`: files 8/8 (100.0%), subtests 8/8 (100.0%)
- `css/css-writing-modes/crashtests/`: files 8/8 (100.0%), subtests 8/8 (100.0%)
- `css/css-gaps/agnostic/`: files 7/7 (100.0%), subtests 7/7 (100.0%)
- `html/semantics/forms/attributes-common-to-form-controls/`: files 7/7 (100.0%), subtests 42/42 (100.0%)
- `html/webappapis/scripting/event-loops/`: files 7/7 (100.0%), subtests 8/8 (100.0%)
- `css/css-counter-styles/lower-roman/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `css/css-layout-api/fallback-intrinsic-sizes/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `html/rendering/replaced-elements/the-textarea-element/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `svg/pservers/parsing/`: files 6/6 (100.0%), subtests 44/44 (100.0%)
- `css/css-counter-styles/upper-roman/`: files 5/5 (100.0%), subtests 5/5 (100.0%)

## Top-level directories

| Directory | All files | All subtests | Enrolled files | Crash |
| --- | --- | --- | --- | --- |
| `FileAPI` | 89/116 (76.7%) | 1443/1610 (89.6%) | 87/107 | 0 |
| `IndexedDB` | 571/819 (69.7%) | 3947/4692 (84.1%) | 188/245 | 0 |
| `WebCryptoAPI` | 125/326 (38.3%) | 43220/70524 (61.3%) | 122/184 | 0 |
| `accelerometer` | 1/12 (8.3%) | 8/150 (5.3%) | 0/0 | 0 |
| `accessibility` | 57/58 (98.3%) | 57/58 (98.3%) | 0/0 | 0 |
| `accname` | 0/19 (0.0%) | 0/487 (0.0%) | 0/0 | 0 |
| `acid` | 0/3 (0.0%) | 94/102 (92.2%) | 0/0 | 0 |
| `ai` | 1/185 (0.5%) | 3/476 (0.6%) | 0/0 | 0 |
| `ambient-light` | 1/10 (10.0%) | 4/50 (8.0%) | 0/0 | 0 |
| `animation-worklet` | 0/39 (0.0%) | 18/86 (20.9%) | 0/0 | 0 |
| `apng` | 2/2 (100.0%) | 2/2 (100.0%) | 2/2 | 0 |
| `audio-output` | 1/10 (10.0%) | 17/45 (37.8%) | 0/0 | 0 |
| `audio-session` | 0/3 (0.0%) | 14/40 (35.0%) | 0/0 | 0 |
| `autoplay-policy-detection` | 0/3 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `avif` | 2/2 (100.0%) | 2/2 (100.0%) | 2/2 | 0 |
| `background-fetch` | 0/14 (0.0%) | 27/184 (14.7%) | 0/0 | 0 |
| `background-sync` | 0/3 (0.0%) | 16/35 (45.7%) | 0/0 | 0 |
| `badging` | 0/8 (0.0%) | 34/67 (50.7%) | 0/0 | 0 |
| `battery-status` | 0/17 (0.0%) | 12/65 (18.5%) | 0/0 | 0 |
| `beacon` | 13/17 (76.5%) | 98/102 (96.1%) | 12/16 | 0 |
| `bluetooth` | 1/155 (0.6%) | 24/377 (6.4%) | 0/0 | 0 |
| `captured-mouse-events` | 0/4 (0.0%) | 2/26 (7.7%) | 0/0 | 0 |
| `clear-site-data` | 9/13 (69.2%) | 40/49 (81.6%) | 9/9 | 0 |
| `client-hints` | 66/132 (50.0%) | 142/209 (67.9%) | 13/13 | 0 |
| `clipboard-apis` | 20/61 (32.8%) | 82/247 (33.2%) | 18/21 | 0 |
| `close-watcher` | 26/65 (40.0%) | 26/95 (27.4%) | 0/0 | 0 |
| `compat` | 22/38 (57.9%) | 91/163 (55.8%) | 9/11 | 0 |
| `compression` | 56/78 (71.8%) | 994/1016 (97.8%) | 56/74 | 0 |
| `compute-pressure` | 0/45 (0.0%) | 12/187 (6.4%) | 0/0 | 0 |
| `connection-allowlist` | 11/86 (12.8%) | 97/352 (27.6%) | 0/0 | 0 |
| `console` | 14/19 (73.7%) | 102/107 (95.3%) | 14/19 | 0 |
| `contacts` | 0/1 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `container-timing` | 0/29 (0.0%) | 0/29 (0.0%) | 0/0 | 0 |
| `content-dpr` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `content-index` | 0/5 (0.0%) | 23/69 (33.3%) | 0/0 | 0 |
| `content-security-policy` | 647/912 (70.9%) | 3326/4304 (77.3%) | 450/578 | 0 |
| `contenteditable` | 2/4 (50.0%) | 6/8 (75.0%) | 0/0 | 0 |
| `cookies` | 64/89 (71.9%) | 1211/1291 (93.8%) | 64/89 | 0 |
| `cookiestore` | 0/76 (0.0%) | 68/363 (18.7%) | 0/0 | 0 |
| `core-aam` | 0/1 (0.0%) | 0/8 (0.0%) | 0/0 | 0 |
| `cors` | 22/27 (81.5%) | 450/463 (97.2%) | 2/2 | 0 |
| `cpu-performance` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `credential-management` | 1/16 (6.2%) | 32/151 (21.2%) | 0/0 | 0 |
| `css` | 20587/34336 (60.0%) | 123723/204425 (60.5%) | 9626/10916 | 2 |
| `cssom` | 2/2 (100.0%) | 2/2 (100.0%) | 0/0 | 0 |
| `custom-elements` | 66/198 (33.3%) | 2855/3718 (76.8%) | 66/198 | 0 |
| `delegated-ink` | 0/5 (0.0%) | 0/14 (0.0%) | 0/0 | 0 |
| `density-size-correction` | 7/22 (31.8%) | 8/26 (30.8%) | 0/0 | 0 |
| `deprecation-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `device-bound-session-credentials` | 1/27 (3.7%) | 1/56 (1.8%) | 0/0 | 0 |
| `device-memory` | 0/4 (0.0%) | 34/40 (85.0%) | 0/0 | 0 |
| `device-posture` | 0/5 (0.0%) | 14/31 (45.2%) | 0/0 | 0 |
| `digital-credentials` | 3/28 (10.7%) | 24/152 (15.8%) | 0/0 | 0 |
| `direct-sockets` | 0/4 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `document-picture-in-picture` | 1/22 (4.5%) | 1/40 (2.5%) | 0/0 | 0 |
| `document-policy` | 0/10 (0.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `dom` | 606/825 (73.5%) | 64500/65876 (97.9%) | 592/755 | 0 |
| `domparsing` | 45/82 (54.9%) | 635/1701 (37.3%) | 45/82 | 0 |
| `domxpath` | 2/36 (5.6%) | 4/1165 (0.3%) | 0/0 | 0 |
| `dpub-aam` | 0/1 (0.0%) | 0/39 (0.0%) | 0/0 | 0 |
| `ecmascript` | 2/2 (100.0%) | 21/21 (100.0%) | 0/0 | 0 |
| `editing` | 169/859 (19.7%) | 8687/110421 (7.9%) | 5/5 | 0 |
| `element-timing` | 0/52 (0.0%) | 3/55 (5.5%) | 0/0 | 0 |
| `encoding` | 1326/1344 (98.7%) | 1152030/1152047 (100.0%) | 634/650 | 0 |
| `encoding-detection` | 17/75 (22.7%) | 17/75 (22.7%) | 0/0 | 0 |
| `encrypted-media` | 1/100 (1.0%) | 26/293 (8.9%) | 0/0 | 0 |
| `entries-api` | 0/3 (0.0%) | 20/73 (27.4%) | 0/0 | 0 |
| `event-timing` | 3/74 (4.1%) | 45/168 (26.8%) | 0/0 | 0 |
| `eventsource` | 99/101 (98.0%) | 141/143 (98.6%) | 99/101 | 0 |
| `eyedropper` | 0/2 (0.0%) | 4/11 (36.4%) | 0/0 | 0 |
| `fedcm` | 1/82 (1.2%) | 2/180 (1.1%) | 0/0 | 0 |
| `fenced-frame` | 4/9 (44.4%) | 6/19 (31.6%) | 0/0 | 0 |
| `fetch` | 542/952 (56.9%) | 9575/11272 (84.9%) | 438/654 | 0 |
| `file-system-access` | 0/10 (0.0%) | 34/162 (21.0%) | 0/0 | 0 |
| `focus` | 38/43 (88.4%) | 52/59 (88.1%) | 0/0 | 0 |
| `font-access` | 0/12 (0.0%) | 5/38 (13.2%) | 0/0 | 0 |
| `forced-colors-mode` | 14/63 (22.2%) | 15/87 (17.2%) | 0/0 | 0 |
| `fs` | 0/101 (0.0%) | 14/925 (1.5%) | 0/0 | 0 |
| `fullscreen` | 84/101 (83.2%) | 240/259 (92.7%) | 84/101 | 0 |
| `gamepad` | 1/6 (16.7%) | 42/116 (36.2%) | 0/0 | 0 |
| `generic-sensor` | 0/3 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `geolocation` | 6/22 (27.3%) | 94/131 (71.8%) | 6/22 | 0 |
| `geolocation-sensor` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `gif` | 1/1 (100.0%) | 1/1 (100.0%) | 1/1 | 0 |
| `gpc` | 0/7 (0.0%) | 51/61 (83.6%) | 0/0 | 0 |
| `graphics-aria` | 0/1 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `gyroscope` | 1/10 (10.0%) | 4/54 (7.4%) | 0/0 | 0 |
| `hr-time` | 16/18 (88.9%) | 116/118 (98.3%) | 13/14 | 0 |
| `hsts` | 1/1 (100.0%) | 1/1 (100.0%) | 1/1 | 0 |
| `html` | 7271/10423 (69.8%) | 136361/157654 (86.5%) | 3952/4600 | 0 |
| `html-aam` | 0/35 (0.0%) | 0/886 (0.0%) | 0/0 | 0 |
| `html-media-capture` | 0/2 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `html-ruby-extensions` | 16/84 (19.0%) | 16/84 (19.0%) | 0/0 | 0 |
| `https-upgrades` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `idle-detection` | 0/12 (0.0%) | 1/63 (1.6%) | 0/0 | 0 |
| `imagebitmap-renderingcontext` | 14/14 (100.0%) | 20/20 (100.0%) | 14/14 | 0 |
| `import-maps` | 58/58 (100.0%) | 392/392 (100.0%) | 58/58 | 0 |
| `inert` | 17/29 (58.6%) | 75/112 (67.0%) | 16/18 | 0 |
| `infrastructure` | 102/184 (55.4%) | 217/319 (68.0%) | 1/1 | 0 |
| `input-device-capabilities` | 0/1 (0.0%) | 9/22 (40.9%) | 0/0 | 0 |
| `input-events` | 9/35 (25.7%) | 2417/3253 (74.3%) | 9/9 | 0 |
| `installedapp` | 0/2 (0.0%) | 14/18 (77.8%) | 0/0 | 0 |
| `intersection-observer` | 127/152 (83.6%) | 379/421 (90.0%) | 127/152 | 0 |
| `intervention-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `is-input-pending` | 10/12 (83.3%) | 38/41 (92.7%) | 10/12 | 0 |
| `jpegxl` | 4/59 (6.8%) | 4/63 (6.3%) | 0/0 | 0 |
| `js` | 16/35 (45.7%) | 114/160 (71.2%) | 0/0 | 0 |
| `js-self-profiling` | 0/26 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `keyboard-lock` | 0/7 (0.0%) | 14/38 (36.8%) | 0/0 | 0 |
| `keyboard-map` | 0/8 (0.0%) | 4/27 (14.8%) | 0/0 | 0 |
| `largest-contentful-paint` | 0/72 (0.0%) | 6/103 (5.8%) | 0/0 | 0 |
| `layout-instability` | 0/82 (0.0%) | 2/117 (1.7%) | 0/0 | 0 |
| `loading` | 21/53 (39.6%) | 22/57 (38.6%) | 0/0 | 0 |
| `long-animation-frame` | 0/44 (0.0%) | 0/48 (0.0%) | 0/0 | 0 |
| `longtask-timing` | 0/21 (0.0%) | 1/56 (1.8%) | 0/0 | 0 |
| `magnetometer` | 1/10 (10.0%) | 6/111 (5.4%) | 0/0 | 0 |
| `managed` | 0/2 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `mathml` | 262/622 (42.1%) | 1023/4360 (23.5%) | 0/0 | 0 |
| `measure-memory` | 0/16 (0.0%) | 4/20 (20.0%) | 0/0 | 0 |
| `media-capabilities` | 0/12 (0.0%) | 44/294 (15.0%) | 0/0 | 0 |
| `media-playback-quality` | 1/1 (100.0%) | 30/30 (100.0%) | 1/1 | 0 |
| `media-source` | 46/85 (54.1%) | 404/672 (60.1%) | 46/57 | 0 |
| `mediacapture-extensions` | 0/13 (0.0%) | 0/118 (0.0%) | 0/0 | 0 |
| `mediacapture-fromelement` | 0/12 (0.0%) | 23/63 (36.5%) | 0/0 | 0 |
| `mediacapture-handle` | 0/1 (0.0%) | 0/5 (0.0%) | 0/0 | 0 |
| `mediacapture-image` | 1/24 (4.2%) | 54/165 (32.7%) | 0/0 | 0 |
| `mediacapture-insertable-streams` | 0/17 (0.0%) | 2/86 (2.3%) | 0/0 | 0 |
| `mediacapture-record` | 0/120 (0.0%) | 2/429 (0.5%) | 0/0 | 0 |
| `mediacapture-region` | 0/1 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `mediacapture-streams` | 3/58 (5.2%) | 22/389 (5.7%) | 0/0 | 0 |
| `mediasession` | 0/9 (0.0%) | 21/130 (16.2%) | 0/0 | 0 |
| `merchant-validation` | 1/4 (25.0%) | 1/17 (5.9%) | 0/0 | 0 |
| `mimesniff` | 3/7 (42.9%) | 2675/3886 (68.8%) | 1/1 | 0 |
| `mixed-content` | 291/388 (75.0%) | 2086/2281 (91.5%) | 291/388 | 0 |
| `mst-content-hint` | 0/4 (0.0%) | 5/23 (21.7%) | 0/0 | 0 |
| `nav-tracking-mitigations` | 0/2 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `navigation-api` | 4/484 (0.8%) | 6/565 (1.1%) | 0/0 | 0 |
| `navigation-timing` | 51/58 (87.9%) | 446/453 (98.5%) | 51/58 | 0 |
| `netinfo` | 0/3 (0.0%) | 74/84 (88.1%) | 0/3 | 0 |
| `network-error-logging` | 0/12 (0.0%) | 0/12 (0.0%) | 0/0 | 0 |
| `notifications` | 7/29 (24.1%) | 201/296 (67.9%) | 7/13 | 0 |
| `old-tests` | 11/15 (73.3%) | 35/39 (89.7%) | 0/0 | 0 |
| `orientation-event` | 0/27 (0.0%) | 16/139 (11.5%) | 0/0 | 0 |
| `orientation-sensor` | 1/16 (6.2%) | 6/107 (5.6%) | 0/0 | 0 |
| `page-lifecycle` | 1/6 (16.7%) | 14/24 (58.3%) | 0/0 | 0 |
| `page-visibility` | 4/11 (36.4%) | 29/38 (76.3%) | 0/0 | 0 |
| `paint-timing` | 2/58 (3.4%) | 4/76 (5.3%) | 0/0 | 0 |
| `payment-method-basic-card` | 0/4 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `payment-method-id` | 0/1 (0.0%) | 0/4 (0.0%) | 0/0 | 0 |
| `payment-method-manifest` | 0/13 (0.0%) | 0/34 (0.0%) | 0/0 | 0 |
| `payment-request` | 3/33 (9.1%) | 6/221 (2.7%) | 0/0 | 0 |
| `performance-timeline` | 50/74 (67.6%) | 265/289 (91.7%) | 50/74 | 0 |
| `periodic-background-sync` | 0/3 (0.0%) | 20/68 (29.4%) | 0/0 | 0 |
| `permissions` | 6/18 (33.3%) | 166/189 (87.8%) | 6/18 | 0 |
| `permissions-policy` | 25/118 (21.2%) | 494/622 (79.4%) | 3/3 | 0 |
| `permissions-request` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `permissions-revoke` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `picture-in-picture` | 0/18 (0.0%) | 26/109 (23.9%) | 0/0 | 0 |
| `png` | 28/36 (77.8%) | 28/36 (77.8%) | 0/0 | 0 |
| `pointerevents` | 104/260 (40.0%) | 1087/1418 (76.7%) | 77/125 | 0 |
| `pointerlock` | 2/20 (10.0%) | 40/72 (55.6%) | 0/0 | 0 |
| `preload` | 23/86 (26.7%) | 149/889 (16.8%) | 11/15 | 0 |
| `presentation-api` | 0/13 (0.0%) | 16/115 (13.9%) | 0/0 | 0 |
| `print` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `private-click-measurement` | 0/1 (0.0%) | 15/17 (88.2%) | 0/0 | 0 |
| `proximity` | 1/4 (25.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `push-api` | 0/16 (0.0%) | 53/192 (27.6%) | 0/0 | 0 |
| `quirks` | 22/50 (44.0%) | 6689/7015 (95.4%) | 0/0 | 0 |
| `referrer-policy` | 1363/1392 (97.9%) | 8342/8473 (98.5%) | 339/339 | 1 |
| `remote-playback` | 0/9 (0.0%) | 12/47 (25.5%) | 0/0 | 0 |
| `reporting` | 17/26 (65.4%) | 45/68 (66.2%) | 17/26 | 0 |
| `requestidlecallback` | 18/20 (90.0%) | 56/58 (96.6%) | 18/20 | 0 |
| `resize-observer` | 29/39 (74.4%) | 121/134 (90.3%) | 29/39 | 0 |
| `resource-timing` | 89/169 (52.7%) | 885/1188 (74.5%) | 89/169 | 0 |
| `sanitizer-api` | 1/37 (2.7%) | 63/498 (12.7%) | 0/0 | 0 |
| `savedata` | 2/2 (100.0%) | 10/10 (100.0%) | 0/0 | 0 |
| `scheduler` | 0/118 (0.0%) | 2/218 (0.9%) | 0/0 | 0 |
| `screen-capture` | 1/15 (6.7%) | 16/187 (8.6%) | 0/0 | 0 |
| `screen-details` | 0/3 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `screen-orientation` | 2/15 (13.3%) | 38/64 (59.4%) | 2/5 | 0 |
| `screen-wake-lock` | 15/18 (83.3%) | 69/73 (94.5%) | 15/18 | 0 |
| `scroll-animations` | 26/275 (9.5%) | 345/2096 (16.5%) | 0/0 | 0 |
| `scroll-performance-timing` | 0/1 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `scroll-to-text-fragment` | 4/39 (10.3%) | 50/199 (25.1%) | 0/0 | 0 |
| `secure-contexts` | 4/8 (50.0%) | 37/43 (86.0%) | 4/8 | 0 |
| `secure-payment-confirmation` | 0/20 (0.0%) | 3/63 (4.8%) | 0/0 | 0 |
| `selection` | 165/192 (85.9%) | 34418/34479 (99.8%) | 165/192 | 0 |
| `serial` | 0/11 (0.0%) | 42/141 (29.8%) | 0/0 | 0 |
| `server-timing` | 9/10 (90.0%) | 539/540 (99.8%) | 9/10 | 0 |
| `service-workers` | 3/334 (0.9%) | 199/2412 (8.3%) | 0/0 | 0 |
| `shadow-dom` | 229/346 (66.2%) | 9498/9819 (96.7%) | 229/346 | 0 |
| `shape-detection` | 0/27 (0.0%) | 6/206 (2.9%) | 0/0 | 0 |
| `signed-exchange` | 3/60 (5.0%) | 3/94 (3.2%) | 0/0 | 0 |
| `soft-navigation-heuristics` | 1/94 (1.1%) | 2/122 (1.6%) | 0/0 | 0 |
| `speculation-rules` | 2/534 (0.4%) | 3/560 (0.5%) | 0/0 | 0 |
| `speech-api` | 0/17 (0.0%) | 18/309 (5.8%) | 0/0 | 0 |
| `storage` | 23/56 (41.1%) | 149/395 (37.7%) | 23/23 | 0 |
| `storage-access-api` | 26/40 (65.0%) | 135/149 (90.6%) | 20/20 | 0 |
| `streams` | 223/314 (71.0%) | 4307/4428 (97.3%) | 222/297 | 0 |
| `subapps` | 0/8 (0.0%) | 11/51 (21.6%) | 0/0 | 0 |
| `subresource-integrity` | 8/36 (22.2%) | 309/489 (63.2%) | 1/1 | 0 |
| `svg` | 523/1369 (38.2%) | 11982/15566 (77.0%) | 84/115 | 0 |
| `svg-aam` | 0/7 (0.0%) | 0/54 (0.0%) | 0/0 | 0 |
| `timing-entrytypes-registry` | 3/3 (100.0%) | 10/10 (100.0%) | 0/0 | 0 |
| `touch-events` | 2/15 (13.3%) | 49/183 (26.8%) | 1/1 | 0 |
| `trust-tokens` | 0/3 (0.0%) | 6/15 (40.0%) | 0/0 | 0 |
| `trusted-types` | 12/241 (5.0%) | 69/908 (7.6%) | 0/0 | 0 |
| `ua-client-hints` | 4/4 (100.0%) | 94/94 (100.0%) | 4/4 | 0 |
| `uievents` | 61/74 (82.4%) | 404/434 (93.1%) | 41/43 | 0 |
| `upgrade-insecure-requests` | 159/197 (80.7%) | 782/1000 (78.2%) | 159/197 | 0 |
| `url` | 54/77 (70.1%) | 10985/12198 (90.1%) | 49/66 | 0 |
| `urlpattern` | 0/30 (0.0%) | 15/2458 (0.6%) | 0/0 | 0 |
| `user-timing` | 60/61 (98.4%) | 826/827 (99.9%) | 60/61 | 0 |
| `vibration` | 0/4 (0.0%) | 13/26 (50.0%) | 0/0 | 0 |
| `video-rvfc` | 5/8 (62.5%) | 30/37 (81.1%) | 5/8 | 0 |
| `viewport` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `viewport-segments` | 0/3 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `virtual-keyboard` | 0/3 (0.0%) | 15/43 (34.9%) | 0/0 | 0 |
| `visual-viewport` | 14/19 (73.7%) | 29/35 (82.9%) | 14/15 | 0 |
| `wai-aria` | 0/33 (0.0%) | 108/572 (18.9%) | 0/0 | 0 |
| `wasm` | 392/614 (63.8%) | 190771/191957 (99.4%) | 0/0 | 0 |
| `web-animations` | 134/206 (65.0%) | 2887/3478 (83.0%) | 134/206 | 0 |
| `web-based-payment-handler` | 4/13 (30.8%) | 38/68 (55.9%) | 0/0 | 0 |
| `web-bundle` | 0/28 (0.0%) | 1/29 (3.4%) | 0/0 | 0 |
| `web-extensions` | 0/6 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `web-install` | 0/4 (0.0%) | 0/17 (0.0%) | 0/0 | 0 |
| `web-locks` | 6/91 (6.6%) | 57/426 (13.4%) | 0/0 | 0 |
| `web-nfc` | 1/11 (9.1%) | 3/173 (1.7%) | 0/0 | 0 |
| `web-otp` | 0/1 (0.0%) | 6/13 (46.2%) | 0/0 | 0 |
| `web-share` | 2/15 (13.3%) | 16/68 (23.5%) | 0/0 | 0 |
| `webaudio` | 6/352 (1.7%) | 720/2947 (24.4%) | 0/0 | 0 |
| `webauthn` | 1/55 (1.8%) | 69/255 (27.1%) | 0/0 | 0 |
| `webcodecs` | 5/262 (1.9%) | 15/2326 (0.6%) | 0/0 | 0 |
| `webdriver` | 1/1 (100.0%) | 14/14 (100.0%) | 0/0 | 0 |
| `webgl` | 14/17 (82.4%) | 4213/4237 (99.4%) | 14/17 | 0 |
| `webhid` | 1/6 (16.7%) | 43/162 (26.5%) | 0/0 | 0 |
| `webidl` | 33/62 (53.2%) | 747/827 (90.3%) | 10/14 | 0 |
| `webmcp` | 3/74 (4.1%) | 15/180 (8.3%) | 0/0 | 0 |
| `webmessaging` | 148/162 (91.4%) | 278/296 (93.9%) | 124/136 | 0 |
| `webmidi` | 0/1 (0.0%) | 12/89 (13.5%) | 0/0 | 0 |
| `webnn` | 1/577 (0.2%) | 466/5312 (8.8%) | 0/0 | 0 |
| `webrtc` | 1/262 (0.4%) | 24/2322 (1.0%) | 0/0 | 0 |
| `webrtc-encoded-transform` | 0/41 (0.0%) | 23/287 (8.0%) | 0/0 | 0 |
| `webrtc-extensions` | 0/10 (0.0%) | 0/75 (0.0%) | 0/0 | 0 |
| `webrtc-ice` | 0/1 (0.0%) | 0/20 (0.0%) | 0/0 | 0 |
| `webrtc-identity` | 0/4 (0.0%) | 21/68 (30.9%) | 0/0 | 0 |
| `webrtc-priority` | 0/2 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `webrtc-stats` | 1/9 (11.1%) | 2/41 (4.9%) | 0/0 | 0 |
| `webrtc-svc` | 0/5 (0.0%) | 0/67 (0.0%) | 0/0 | 0 |
| `websockets` | 540/803 (67.2%) | 1863/2567 (72.6%) | 540/803 | 0 |
| `webstorage` | 51/54 (94.4%) | 1265/1291 (98.0%) | 51/54 | 0 |
| `webtransport` | 0/107 (0.0%) | 3/976 (0.3%) | 0/0 | 0 |
| `webusb` | 2/49 (4.1%) | 78/844 (9.2%) | 0/0 | 0 |
| `webvtt` | 11/323 (3.4%) | 30/498 (6.0%) | 0/0 | 0 |
| `webxr` | 2/165 (1.2%) | 140/1253 (11.2%) | 0/0 | 0 |
| `window-management` | 0/5 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `workers` | 301/336 (89.6%) | 1495/1558 (96.0%) | 301/336 | 0 |
| `worklets` | 0/22 (0.0%) | 0/250 (0.0%) | 0/0 | 0 |
| `x-frame-options` | 6/6 (100.0%) | 157/157 (100.0%) | 6/6 | 0 |
| `xhr` | 402/434 (92.6%) | 2185/2282 (95.7%) | 402/434 | 0 |
| `xml` | 14/24 (58.3%) | 37/246 (15.0%) | 0/0 | 0 |

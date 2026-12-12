# WPT Coverage Summary

- Run ID: `20261212T180004Z-7324cf8e`
- Timestamp: `2026-12-12T18:00:04Z`
- machopo commit: `7324cf8ef51119f8dfc56aff286046c1e5255e81`
- WPT commit: `0f195499f06d0833e768b01a1a8ce942b8622fc8`
- Machine: `steam-machine` (`release` profile, `3262s`)

## Overview

| Scope | Subtests passing | Test files passing | Fail | Error | Timeout | Crash | Skip |
| --- | --- | --- | --- | --- | --- | --- | --- |
| All WPT | 1809543/2158356 (83.8%) | 34812/69208 (50.3%) | 28463 | 3697 | 2154 | 2 | 80 |
| Enrolled (`include.txt`) | 837230/894727 (93.6%) | 16414/20447 (80.3%) | 3362 | 485 | 186 | 0 | 0 |

## Changes

- Regressions: 29
- Newly passing / improvements: 432
- Enroll candidates: 104

### Regressions (top 20)

- `/focus/focus-event-after-switching-iframes.sub.html`: pass -> timeout (subtests 4 -> 1)
- `/navigation-timing/redirect-tao.html`: pass -> fail (subtests 6 -> 4)
- `/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`: pass -> fail (subtests 1 -> 0)
- `/css/css-overflow/scroll-markers/column-scroll-marker-focus-004.html`: fail -> fail (subtests 2 -> 1)
- `/html-ruby-extensions/html-ruby-202.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-303.html`: pass -> fail (subtests 1 -> 0)
- `/html/semantics/interactive-elements/the-dialog-element/inert-node-is-not-highlighted.html`: pass -> fail (subtests 1 -> 0)
- `/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-object.html`: pass -> fail (subtests 1 -> 0)
- `/html/semantics/interactive-elements/the-dialog-element/modal-dialog-in-replaced-renderer.html`: pass -> fail (subtests 1 -> 0)
- `/html/semantics/permission-element/permission-icon/icon-css-property-stroke-reftest.html`: pass -> fail (subtests 1 -> 0)
- `/infrastructure/reftest/reftest_match_and_mismatch-6.html`: pass -> fail (subtests 1 -> 0)
- `/infrastructure/reftest/testdriver.html`: pass -> fail (subtests 1 -> 0)
- `/mathml/presentation-markup/operators/mo-form-dynamic-002.html`: pass -> fail (subtests 1 -> 0)
- `/mathml/presentation-markup/operators/mo-lspace-rspace-dynamic.html`: pass -> fail (subtests 1 -> 0)
- `/mathml/presentation-markup/operators/mo-not-in-dictionary-lspace-rspace.html`: pass -> fail (subtests 1 -> 0)
- `/mathml/presentation-markup/tables/columnspan-rowspan-003.html`: pass -> fail (subtests 1 -> 0)
- `/mathml/presentation-markup/tables/dynamic-columnspan-rowspan-001a.html`: pass -> fail (subtests 1 -> 0)
- `/svg/coordinate-systems/outer-svg-intrinsic-size-004.html`: pass -> fail (subtests 1 -> 0)
- `/svg/coordinate-systems/outer-svg-intrinsic-size-005.html`: pass -> fail (subtests 1 -> 0)
- `/svg/linking/reftests/media-fragment-spatial-invalid-zero-height.html`: pass -> fail (subtests 1 -> 0)

### Enroll candidates (top 20)

- `referrer-policy/gen/`: files 1001/1001 (100.0%), subtests 7042/7042 (100.0%)
- `css/css-multicol/crashtests/`: files 132/132 (100.0%), subtests 132/132 (100.0%)
- `html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/`: files 27/27 (100.0%), subtests 27/27 (100.0%)
- `css/css-inline/dominant-baseline/`: files 23/23 (100.0%), subtests 23/23 (100.0%)
- `css/css-style-attr/`: files 16/16 (100.0%), subtests 16/16 (100.0%)
- `css/css-position/crashtests/`: files 14/14 (100.0%), subtests 14/14 (100.0%)
- `css/css-text/crashtests/`: files 13/13 (100.0%), subtests 13/13 (100.0%)
- `css/css-grid/subgrid/crashtests/`: files 12/12 (100.0%), subtests 12/12 (100.0%)
- `html/rendering/replaced-elements/embedded-content/`: files 11/11 (100.0%), subtests 23/23 (100.0%)
- `css/css-page/crashtests/`: files 10/10 (100.0%), subtests 10/10 (100.0%)
- `css/CSS2/box/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `css/css-text/text-encoding/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `css/css-ruby/crashtests/`: files 8/8 (100.0%), subtests 8/8 (100.0%)
- `css/css-writing-modes/crashtests/`: files 8/8 (100.0%), subtests 8/8 (100.0%)
- `css/css-gaps/agnostic/`: files 7/7 (100.0%), subtests 7/7 (100.0%)
- `html/semantics/forms/attributes-common-to-form-controls/`: files 7/7 (100.0%), subtests 42/42 (100.0%)
- `content-security-policy/script-src/hash-always-converted-to-utf-8/`: files 6/6 (100.0%), subtests 8/8 (100.0%)
- `css/css-counter-styles/lower-roman/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `css/css-layout-api/fallback-intrinsic-sizes/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `html/rendering/replaced-elements/the-textarea-element/`: files 6/6 (100.0%), subtests 6/6 (100.0%)

## Top-level directories

| Directory | All files | All subtests | Enrolled files | Crash |
| --- | --- | --- | --- | --- |
| `FileAPI` | 89/116 (76.7%) | 1443/1610 (89.6%) | 87/107 | 0 |
| `IndexedDB` | 561/819 (68.5%) | 3921/4663 (84.1%) | 188/245 | 0 |
| `WebCryptoAPI` | 125/326 (38.3%) | 43220/70524 (61.3%) | 122/184 | 0 |
| `accelerometer` | 1/12 (8.3%) | 8/150 (5.3%) | 0/0 | 0 |
| `accessibility` | 57/58 (98.3%) | 57/58 (98.3%) | 0/0 | 0 |
| `accname` | 0/19 (0.0%) | 0/487 (0.0%) | 0/0 | 0 |
| `acid` | 0/3 (0.0%) | 91/102 (89.2%) | 0/0 | 0 |
| `ai` | 1/185 (0.5%) | 3/476 (0.6%) | 0/0 | 0 |
| `ambient-light` | 1/10 (10.0%) | 4/50 (8.0%) | 0/0 | 0 |
| `animation-worklet` | 0/39 (0.0%) | 18/86 (20.9%) | 0/0 | 0 |
| `apng` | 1/2 (50.0%) | 1/2 (50.0%) | 0/0 | 0 |
| `audio-output` | 1/10 (10.0%) | 17/43 (39.5%) | 0/0 | 0 |
| `audio-session` | 0/3 (0.0%) | 14/40 (35.0%) | 0/0 | 0 |
| `autoplay-policy-detection` | 0/3 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `avif` | 0/2 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `background-fetch` | 0/14 (0.0%) | 27/184 (14.7%) | 0/0 | 0 |
| `background-sync` | 0/3 (0.0%) | 16/35 (45.7%) | 0/0 | 0 |
| `badging` | 0/8 (0.0%) | 34/67 (50.7%) | 0/0 | 0 |
| `battery-status` | 0/17 (0.0%) | 12/65 (18.5%) | 0/0 | 0 |
| `beacon` | 1/17 (5.9%) | 29/102 (28.4%) | 0/0 | 0 |
| `bluetooth` | 1/155 (0.6%) | 24/377 (6.4%) | 0/0 | 0 |
| `captured-mouse-events` | 0/4 (0.0%) | 2/26 (7.7%) | 0/0 | 0 |
| `clear-site-data` | 2/13 (15.4%) | 15/49 (30.6%) | 0/0 | 0 |
| `client-hints` | 54/132 (40.9%) | 113/209 (54.1%) | 0/0 | 0 |
| `clipboard-apis` | 3/61 (4.9%) | 26/247 (10.5%) | 0/0 | 0 |
| `close-watcher` | 26/65 (40.0%) | 26/95 (27.4%) | 0/0 | 0 |
| `compat` | 23/38 (60.5%) | 88/163 (54.0%) | 9/11 | 0 |
| `compression` | 56/78 (71.8%) | 994/1016 (97.8%) | 56/74 | 0 |
| `compute-pressure` | 0/45 (0.0%) | 9/187 (4.8%) | 0/0 | 0 |
| `connection-allowlist` | 9/86 (10.5%) | 95/352 (27.0%) | 0/0 | 0 |
| `console` | 14/19 (73.7%) | 102/107 (95.3%) | 14/19 | 0 |
| `contacts` | 0/1 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `container-timing` | 0/29 (0.0%) | 0/29 (0.0%) | 0/0 | 0 |
| `content-dpr` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `content-index` | 0/5 (0.0%) | 23/69 (33.3%) | 0/0 | 0 |
| `content-security-policy` | 299/912 (32.8%) | 1888/4294 (44.0%) | 31/34 | 0 |
| `contenteditable` | 2/4 (50.0%) | 6/8 (75.0%) | 0/0 | 0 |
| `cookies` | 64/89 (71.9%) | 1215/1291 (94.1%) | 64/89 | 0 |
| `cookiestore` | 0/76 (0.0%) | 68/363 (18.7%) | 0/0 | 0 |
| `core-aam` | 0/1 (0.0%) | 0/8 (0.0%) | 0/0 | 0 |
| `cors` | 21/27 (77.8%) | 447/463 (96.5%) | 0/0 | 0 |
| `cpu-performance` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `credential-management` | 1/16 (6.2%) | 32/151 (21.2%) | 0/0 | 0 |
| `css` | 18300/34336 (53.3%) | 108844/203127 (53.6%) | 7544/8996 | 1 |
| `cssom` | 2/2 (100.0%) | 2/2 (100.0%) | 0/0 | 0 |
| `custom-elements` | 59/198 (29.8%) | 2738/3690 (74.2%) | 59/198 | 0 |
| `delegated-ink` | 0/5 (0.0%) | 0/14 (0.0%) | 0/0 | 0 |
| `density-size-correction` | 7/22 (31.8%) | 7/26 (26.9%) | 0/0 | 0 |
| `deprecation-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `device-bound-session-credentials` | 1/27 (3.7%) | 1/56 (1.8%) | 0/0 | 0 |
| `device-memory` | 0/4 (0.0%) | 34/40 (85.0%) | 0/0 | 0 |
| `device-posture` | 0/5 (0.0%) | 14/31 (45.2%) | 0/0 | 0 |
| `digital-credentials` | 3/28 (10.7%) | 24/152 (15.8%) | 0/0 | 0 |
| `direct-sockets` | 0/4 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `document-picture-in-picture` | 1/22 (4.5%) | 1/40 (2.5%) | 0/0 | 0 |
| `document-policy` | 0/10 (0.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `dom` | 525/825 (63.6%) | 63760/65836 (96.8%) | 511/755 | 0 |
| `domparsing` | 24/82 (29.3%) | 307/1701 (18.0%) | 24/82 | 0 |
| `domxpath` | 2/36 (5.6%) | 4/1147 (0.3%) | 0/0 | 0 |
| `dpub-aam` | 0/1 (0.0%) | 0/39 (0.0%) | 0/0 | 0 |
| `ecmascript` | 2/2 (100.0%) | 21/21 (100.0%) | 0/0 | 0 |
| `editing` | 148/859 (17.2%) | 7969/110421 (7.2%) | 0/0 | 0 |
| `element-timing` | 0/52 (0.0%) | 3/55 (5.5%) | 0/0 | 0 |
| `encoding` | 1326/1344 (98.7%) | 1152030/1152047 (100.0%) | 634/650 | 0 |
| `encoding-detection` | 17/75 (22.7%) | 17/75 (22.7%) | 0/0 | 0 |
| `encrypted-media` | 0/100 (0.0%) | 25/293 (8.5%) | 0/0 | 0 |
| `entries-api` | 0/3 (0.0%) | 20/73 (27.4%) | 0/0 | 0 |
| `event-timing` | 3/74 (4.1%) | 45/168 (26.8%) | 0/0 | 0 |
| `eventsource` | 99/101 (98.0%) | 141/143 (98.6%) | 99/101 | 0 |
| `eyedropper` | 0/2 (0.0%) | 4/11 (36.4%) | 0/0 | 0 |
| `fedcm` | 1/82 (1.2%) | 2/180 (1.1%) | 0/0 | 0 |
| `fenced-frame` | 4/9 (44.4%) | 6/19 (31.6%) | 0/0 | 0 |
| `fetch` | 497/952 (52.2%) | 9025/11246 (80.3%) | 394/622 | 1 |
| `file-system-access` | 0/10 (0.0%) | 34/162 (21.0%) | 0/0 | 0 |
| `focus` | 38/43 (88.4%) | 52/59 (88.1%) | 0/0 | 0 |
| `font-access` | 0/12 (0.0%) | 4/38 (10.5%) | 0/0 | 0 |
| `forced-colors-mode` | 14/63 (22.2%) | 15/87 (17.2%) | 0/0 | 0 |
| `fs` | 0/101 (0.0%) | 14/925 (1.5%) | 0/0 | 0 |
| `fullscreen` | 3/101 (3.0%) | 115/259 (44.4%) | 0/0 | 0 |
| `gamepad` | 1/6 (16.7%) | 42/116 (36.2%) | 0/0 | 0 |
| `generic-sensor` | 0/3 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `geolocation` | 5/22 (22.7%) | 93/131 (71.0%) | 5/22 | 0 |
| `geolocation-sensor` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `gif` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `gpc` | 0/7 (0.0%) | 51/61 (83.6%) | 0/0 | 0 |
| `graphics-aria` | 0/1 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `gyroscope` | 1/10 (10.0%) | 4/54 (7.4%) | 0/0 | 0 |
| `hr-time` | 12/18 (66.7%) | 106/118 (89.8%) | 9/14 | 0 |
| `hsts` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `html` | 6802/10423 (65.3%) | 111196/157069 (70.8%) | 3523/4256 | 0 |
| `html-aam` | 0/35 (0.0%) | 0/886 (0.0%) | 0/0 | 0 |
| `html-media-capture` | 0/2 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `html-ruby-extensions` | 16/84 (19.0%) | 16/84 (19.0%) | 0/0 | 0 |
| `https-upgrades` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `idle-detection` | 0/12 (0.0%) | 1/63 (1.6%) | 0/0 | 0 |
| `imagebitmap-renderingcontext` | 14/14 (100.0%) | 20/20 (100.0%) | 14/14 | 0 |
| `import-maps` | 11/58 (19.0%) | 128/364 (35.2%) | 0/0 | 0 |
| `inert` | 16/29 (55.2%) | 79/112 (70.5%) | 16/18 | 0 |
| `infrastructure` | 96/184 (52.2%) | 210/319 (65.8%) | 0/0 | 0 |
| `input-device-capabilities` | 0/1 (0.0%) | 9/22 (40.9%) | 0/0 | 0 |
| `input-events` | 2/35 (5.7%) | 116/3253 (3.6%) | 0/0 | 0 |
| `installedapp` | 0/2 (0.0%) | 14/18 (77.8%) | 0/0 | 0 |
| `intersection-observer` | 119/152 (78.3%) | 371/421 (88.1%) | 119/152 | 0 |
| `intervention-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `is-input-pending` | 10/12 (83.3%) | 38/41 (92.7%) | 10/12 | 0 |
| `jpegxl` | 5/59 (8.5%) | 5/63 (7.9%) | 0/0 | 0 |
| `js` | 15/35 (42.9%) | 113/160 (70.6%) | 0/0 | 0 |
| `js-self-profiling` | 0/26 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `keyboard-lock` | 0/7 (0.0%) | 14/38 (36.8%) | 0/0 | 0 |
| `keyboard-map` | 0/8 (0.0%) | 4/27 (14.8%) | 0/0 | 0 |
| `largest-contentful-paint` | 0/72 (0.0%) | 6/103 (5.8%) | 0/0 | 0 |
| `layout-instability` | 0/82 (0.0%) | 2/117 (1.7%) | 0/0 | 0 |
| `loading` | 13/53 (24.5%) | 14/57 (24.6%) | 0/0 | 0 |
| `long-animation-frame` | 0/44 (0.0%) | 0/48 (0.0%) | 0/0 | 0 |
| `longtask-timing` | 0/21 (0.0%) | 1/56 (1.8%) | 0/0 | 0 |
| `magnetometer` | 1/10 (10.0%) | 6/111 (5.4%) | 0/0 | 0 |
| `managed` | 0/2 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `mathml` | 252/622 (40.5%) | 765/4360 (17.5%) | 0/0 | 0 |
| `measure-memory` | 0/16 (0.0%) | 4/20 (20.0%) | 0/0 | 0 |
| `media-capabilities` | 0/12 (0.0%) | 44/294 (15.0%) | 0/0 | 0 |
| `media-playback-quality` | 0/1 (0.0%) | 11/30 (36.7%) | 0/0 | 0 |
| `media-source` | 1/85 (1.2%) | 22/600 (3.7%) | 0/0 | 0 |
| `mediacapture-extensions` | 0/13 (0.0%) | 0/118 (0.0%) | 0/0 | 0 |
| `mediacapture-fromelement` | 0/12 (0.0%) | 23/63 (36.5%) | 0/0 | 0 |
| `mediacapture-handle` | 0/1 (0.0%) | 0/5 (0.0%) | 0/0 | 0 |
| `mediacapture-image` | 1/24 (4.2%) | 54/165 (32.7%) | 0/0 | 0 |
| `mediacapture-insertable-streams` | 0/17 (0.0%) | 2/86 (2.3%) | 0/0 | 0 |
| `mediacapture-record` | 0/120 (0.0%) | 2/429 (0.5%) | 0/0 | 0 |
| `mediacapture-region` | 0/1 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `mediacapture-streams` | 3/58 (5.2%) | 22/389 (5.7%) | 0/0 | 0 |
| `mediasession` | 0/9 (0.0%) | 20/130 (15.4%) | 0/0 | 0 |
| `merchant-validation` | 1/4 (25.0%) | 1/17 (5.9%) | 0/0 | 0 |
| `mimesniff` | 2/7 (28.6%) | 1461/3886 (37.6%) | 0/0 | 0 |
| `mixed-content` | 101/388 (26.0%) | 1551/2281 (68.0%) | 0/0 | 0 |
| `mst-content-hint` | 0/4 (0.0%) | 5/23 (21.7%) | 0/0 | 0 |
| `nav-tracking-mitigations` | 0/2 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `navigation-api` | 4/484 (0.8%) | 6/565 (1.1%) | 0/0 | 0 |
| `navigation-timing` | 49/58 (84.5%) | 431/453 (95.1%) | 49/58 | 0 |
| `netinfo` | 0/3 (0.0%) | 74/84 (88.1%) | 0/3 | 0 |
| `network-error-logging` | 0/12 (0.0%) | 0/12 (0.0%) | 0/0 | 0 |
| `notifications` | 0/29 (0.0%) | 21/296 (7.1%) | 0/0 | 0 |
| `old-tests` | 10/15 (66.7%) | 34/39 (87.2%) | 0/0 | 0 |
| `orientation-event` | 0/27 (0.0%) | 16/139 (11.5%) | 0/0 | 0 |
| `orientation-sensor` | 1/16 (6.2%) | 6/107 (5.6%) | 0/0 | 0 |
| `page-lifecycle` | 1/6 (16.7%) | 14/24 (58.3%) | 0/0 | 0 |
| `page-visibility` | 4/11 (36.4%) | 29/38 (76.3%) | 0/0 | 0 |
| `paint-timing` | 2/58 (3.4%) | 4/76 (5.3%) | 0/0 | 0 |
| `payment-method-basic-card` | 0/4 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `payment-method-id` | 0/1 (0.0%) | 0/4 (0.0%) | 0/0 | 0 |
| `payment-method-manifest` | 0/13 (0.0%) | 0/34 (0.0%) | 0/0 | 0 |
| `payment-request` | 3/33 (9.1%) | 6/221 (2.7%) | 0/0 | 0 |
| `performance-timeline` | 41/74 (55.4%) | 240/289 (83.0%) | 41/74 | 0 |
| `periodic-background-sync` | 0/3 (0.0%) | 20/68 (29.4%) | 0/0 | 0 |
| `permissions` | 4/18 (22.2%) | 97/189 (51.3%) | 0/0 | 0 |
| `permissions-policy` | 5/118 (4.2%) | 35/612 (5.7%) | 0/0 | 0 |
| `permissions-request` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `permissions-revoke` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `picture-in-picture` | 0/18 (0.0%) | 1/44 (2.3%) | 0/0 | 0 |
| `png` | 6/36 (16.7%) | 6/36 (16.7%) | 0/0 | 0 |
| `pointerevents` | 97/260 (37.3%) | 1028/1418 (72.5%) | 64/110 | 0 |
| `pointerlock` | 2/20 (10.0%) | 40/72 (55.6%) | 0/0 | 0 |
| `preload` | 16/86 (18.6%) | 110/889 (12.4%) | 5/15 | 0 |
| `presentation-api` | 0/13 (0.0%) | 16/115 (13.9%) | 0/0 | 0 |
| `print` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `private-click-measurement` | 0/1 (0.0%) | 15/17 (88.2%) | 0/0 | 0 |
| `proximity` | 1/4 (25.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `push-api` | 0/16 (0.0%) | 53/192 (27.6%) | 0/0 | 0 |
| `quirks` | 22/50 (44.0%) | 6688/7015 (95.3%) | 0/0 | 0 |
| `referrer-policy` | 1349/1392 (96.9%) | 8328/8473 (98.3%) | 324/324 | 0 |
| `remote-playback` | 0/9 (0.0%) | 12/47 (25.5%) | 0/0 | 0 |
| `reporting` | 0/26 (0.0%) | 5/68 (7.4%) | 0/0 | 0 |
| `requestidlecallback` | 18/20 (90.0%) | 56/58 (96.6%) | 18/20 | 0 |
| `resize-observer` | 27/39 (69.2%) | 116/131 (88.5%) | 27/39 | 0 |
| `resource-timing` | 7/169 (4.1%) | 108/1171 (9.2%) | 0/0 | 0 |
| `sanitizer-api` | 1/37 (2.7%) | 63/498 (12.7%) | 0/0 | 0 |
| `savedata` | 2/2 (100.0%) | 10/10 (100.0%) | 0/0 | 0 |
| `scheduler` | 0/118 (0.0%) | 2/218 (0.9%) | 0/0 | 0 |
| `screen-capture` | 1/15 (6.7%) | 16/187 (8.6%) | 0/0 | 0 |
| `screen-details` | 0/3 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `screen-orientation` | 2/15 (13.3%) | 34/64 (53.1%) | 2/5 | 0 |
| `screen-wake-lock` | 3/18 (16.7%) | 41/73 (56.2%) | 3/18 | 0 |
| `scroll-animations` | 27/275 (9.8%) | 346/2096 (16.5%) | 0/0 | 0 |
| `scroll-performance-timing` | 0/1 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `scroll-to-text-fragment` | 3/39 (7.7%) | 49/199 (24.6%) | 0/0 | 0 |
| `secure-contexts` | 4/8 (50.0%) | 37/43 (86.0%) | 4/8 | 0 |
| `secure-payment-confirmation` | 0/20 (0.0%) | 3/63 (4.8%) | 0/0 | 0 |
| `selection` | 123/192 (64.1%) | 34110/34479 (98.9%) | 123/192 | 0 |
| `serial` | 0/11 (0.0%) | 42/141 (29.8%) | 0/0 | 0 |
| `server-timing` | 2/10 (20.0%) | 5/15 (33.3%) | 0/0 | 0 |
| `service-workers` | 3/334 (0.9%) | 198/2412 (8.2%) | 0/0 | 0 |
| `shadow-dom` | 221/346 (63.9%) | 9474/9819 (96.5%) | 221/346 | 0 |
| `shape-detection` | 0/27 (0.0%) | 6/206 (2.9%) | 0/0 | 0 |
| `signed-exchange` | 3/60 (5.0%) | 3/94 (3.2%) | 0/0 | 0 |
| `soft-navigation-heuristics` | 1/94 (1.1%) | 2/122 (1.6%) | 0/0 | 0 |
| `speculation-rules` | 2/534 (0.4%) | 3/560 (0.5%) | 0/0 | 0 |
| `speech-api` | 0/17 (0.0%) | 18/309 (5.8%) | 0/0 | 0 |
| `storage` | 0/56 (0.0%) | 85/395 (21.5%) | 0/0 | 0 |
| `storage-access-api` | 0/40 (0.0%) | 11/131 (8.4%) | 0/0 | 0 |
| `streams` | 223/314 (71.0%) | 4307/4428 (97.3%) | 222/297 | 0 |
| `subapps` | 0/8 (0.0%) | 11/51 (21.6%) | 0/0 | 0 |
| `subresource-integrity` | 3/36 (8.3%) | 225/489 (46.0%) | 0/0 | 0 |
| `svg` | 223/1369 (16.3%) | 10843/14310 (75.8%) | 77/109 | 0 |
| `svg-aam` | 0/7 (0.0%) | 0/54 (0.0%) | 0/0 | 0 |
| `timing-entrytypes-registry` | 3/3 (100.0%) | 8/8 (100.0%) | 0/0 | 0 |
| `touch-events` | 2/15 (13.3%) | 49/183 (26.8%) | 0/0 | 0 |
| `trust-tokens` | 0/3 (0.0%) | 6/15 (40.0%) | 0/0 | 0 |
| `trusted-types` | 11/241 (4.6%) | 60/867 (6.9%) | 0/0 | 0 |
| `ua-client-hints` | 0/4 (0.0%) | 34/94 (36.2%) | 0/0 | 0 |
| `uievents` | 54/74 (73.0%) | 379/434 (87.3%) | 35/43 | 0 |
| `upgrade-insecure-requests` | 72/197 (36.5%) | 381/1000 (38.1%) | 0/0 | 0 |
| `url` | 54/77 (70.1%) | 10985/12198 (90.1%) | 49/66 | 0 |
| `urlpattern` | 0/30 (0.0%) | 15/2458 (0.6%) | 0/0 | 0 |
| `user-timing` | 59/61 (96.7%) | 824/827 (99.6%) | 59/61 | 0 |
| `vibration` | 0/4 (0.0%) | 13/26 (50.0%) | 0/0 | 0 |
| `video-rvfc` | 0/8 (0.0%) | 12/34 (35.3%) | 0/0 | 0 |
| `viewport` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `viewport-segments` | 0/3 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `virtual-keyboard` | 0/3 (0.0%) | 15/43 (34.9%) | 0/0 | 0 |
| `visual-viewport` | 14/19 (73.7%) | 29/35 (82.9%) | 14/15 | 0 |
| `wai-aria` | 0/33 (0.0%) | 20/572 (3.5%) | 0/0 | 0 |
| `wasm` | 388/614 (63.2%) | 190691/191957 (99.3%) | 0/0 | 0 |
| `web-animations` | 128/206 (62.1%) | 2761/3380 (81.7%) | 128/206 | 0 |
| `web-based-payment-handler` | 4/13 (30.8%) | 38/68 (55.9%) | 0/0 | 0 |
| `web-bundle` | 0/28 (0.0%) | 1/32 (3.1%) | 0/0 | 0 |
| `web-extensions` | 0/6 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `web-install` | 0/4 (0.0%) | 0/17 (0.0%) | 0/0 | 0 |
| `web-locks` | 6/91 (6.6%) | 57/426 (13.4%) | 0/0 | 0 |
| `web-nfc` | 1/11 (9.1%) | 3/173 (1.7%) | 0/0 | 0 |
| `web-otp` | 0/1 (0.0%) | 6/13 (46.2%) | 0/0 | 0 |
| `web-share` | 2/15 (13.3%) | 16/68 (23.5%) | 0/0 | 0 |
| `webaudio` | 6/352 (1.7%) | 689/2890 (23.8%) | 0/0 | 0 |
| `webauthn` | 1/55 (1.8%) | 69/255 (27.1%) | 0/0 | 0 |
| `webcodecs` | 5/262 (1.9%) | 15/2346 (0.6%) | 0/0 | 0 |
| `webdriver` | 1/1 (100.0%) | 14/14 (100.0%) | 0/0 | 0 |
| `webgl` | 1/17 (5.9%) | 9/4231 (0.2%) | 0/0 | 0 |
| `webhid` | 1/6 (16.7%) | 42/162 (25.9%) | 0/0 | 0 |
| `webidl` | 32/62 (51.6%) | 744/827 (90.0%) | 10/14 | 0 |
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
| `webusb` | 2/49 (4.1%) | 77/844 (9.1%) | 0/0 | 0 |
| `webvtt` | 3/323 (0.9%) | 9/495 (1.8%) | 0/0 | 0 |
| `webxr` | 2/165 (1.2%) | 139/1250 (11.1%) | 0/0 | 0 |
| `window-management` | 0/5 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `workers` | 292/336 (86.9%) | 1383/1558 (88.8%) | 292/336 | 0 |
| `worklets` | 0/22 (0.0%) | 0/250 (0.0%) | 0/0 | 0 |
| `x-frame-options` | 6/6 (100.0%) | 157/157 (100.0%) | 6/6 | 0 |
| `xhr` | 394/434 (90.8%) | 2174/2282 (95.3%) | 394/434 | 0 |
| `xml` | 9/24 (37.5%) | 9/246 (3.7%) | 0/0 | 0 |

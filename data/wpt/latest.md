# WPT Coverage Summary

- Run ID: `20261220T175708Z-1926d58f`
- Timestamp: `2026-12-20T17:57:08Z`
- machopo commit: `1926d58ffdaf98f8b4ed6e6197c7aff5e2d826de`
- WPT commit: `0f195499f06d0833e768b01a1a8ce942b8622fc8`
- Machine: `steam-machine` (`release` profile, `3051s`)

## Overview

| Scope | Subtests passing | Test files passing | Fail | Error | Timeout | Crash | Skip |
| --- | --- | --- | --- | --- | --- | --- | --- |
| All WPT | 1851775/2161702 (85.7%) | 37767/69208 (54.6%) | 26464 | 2971 | 1923 | 3 | 80 |
| Enrolled (`include.txt`) | 856487/909786 (94.1%) | 18837/22791 (82.7%) | 3235 | 480 | 239 | 0 | 0 |

## Changes

- Regressions: 142
- Newly passing / improvements: 1442
- Enroll candidates: 108

### Regressions (top 20)

- `/upgrade-insecure-requests/gen/iframe-blank-inherit.meta/unset/img-tag.https.html`: pass -> fail (subtests 6 -> 0)
- `/upgrade-insecure-requests/gen/srcdoc-inherit.meta/unset/img-tag.https.html`: pass -> fail (subtests 6 -> 0)
- `/upgrade-insecure-requests/gen/top.meta/unset/img-tag.https.html`: pass -> fail (subtests 6 -> 0)
- `/beacon/headers/header-referrer-no-referrer-when-downgrade.https.html`: pass -> timeout (subtests 2 -> 1)
- `/beacon/headers/header-referrer-strict-origin-when-cross-origin.https.html`: pass -> timeout (subtests 2 -> 1)
- `/beacon/headers/header-referrer-strict-origin.https.html`: pass -> timeout (subtests 2 -> 1)
- `/beacon/headers/header-referrer-unsafe-url.https.html`: pass -> timeout (subtests 2 -> 1)
- `/content-security-policy/inheritance/blob-url-inherits-from-initiator.sub.html`: pass -> timeout (subtests 2 -> 1)
- `/css/CSS2/normal-flow/block-in-inline-insert-001-nosplit-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-001-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-001a.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-002-nosplit-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-002-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-002a.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-003-nosplit-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-003-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-003.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-004-nosplit-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-004-ref.xht`: pass -> fail (subtests 1 -> 0)
- `/css/CSS2/normal-flow/block-in-inline-insert-004.xht`: pass -> fail (subtests 1 -> 0)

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
- `html/webappapis/scripting/event-loops/`: files 7/7 (100.0%), subtests 8/8 (100.0%)
- `css/css-counter-styles/lower-roman/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `css/css-layout-api/fallback-intrinsic-sizes/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `html/rendering/replaced-elements/the-textarea-element/`: files 6/6 (100.0%), subtests 6/6 (100.0%)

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
| `audio-output` | 1/10 (10.0%) | 17/43 (39.5%) | 0/0 | 0 |
| `audio-session` | 0/3 (0.0%) | 14/40 (35.0%) | 0/0 | 0 |
| `autoplay-policy-detection` | 0/3 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `avif` | 2/2 (100.0%) | 2/2 (100.0%) | 2/2 | 0 |
| `background-fetch` | 0/14 (0.0%) | 27/184 (14.7%) | 0/0 | 0 |
| `background-sync` | 0/3 (0.0%) | 16/35 (45.7%) | 0/0 | 0 |
| `badging` | 0/8 (0.0%) | 34/67 (50.7%) | 0/0 | 0 |
| `battery-status` | 0/17 (0.0%) | 12/65 (18.5%) | 0/0 | 0 |
| `beacon` | 12/17 (70.6%) | 92/102 (90.2%) | 12/16 | 0 |
| `bluetooth` | 1/155 (0.6%) | 24/377 (6.4%) | 0/0 | 0 |
| `captured-mouse-events` | 0/4 (0.0%) | 2/26 (7.7%) | 0/0 | 0 |
| `clear-site-data` | 9/13 (69.2%) | 40/49 (81.6%) | 9/9 | 0 |
| `client-hints` | 66/132 (50.0%) | 142/209 (67.9%) | 13/13 | 0 |
| `clipboard-apis` | 8/61 (13.1%) | 49/247 (19.8%) | 0/0 | 0 |
| `close-watcher` | 26/65 (40.0%) | 26/95 (27.4%) | 0/0 | 0 |
| `compat` | 23/38 (60.5%) | 92/163 (56.4%) | 9/11 | 0 |
| `compression` | 56/78 (71.8%) | 994/1016 (97.8%) | 56/74 | 0 |
| `compute-pressure` | 0/45 (0.0%) | 12/187 (6.4%) | 0/0 | 0 |
| `connection-allowlist` | 9/86 (10.5%) | 95/352 (27.0%) | 0/0 | 0 |
| `console` | 14/19 (73.7%) | 102/107 (95.3%) | 14/19 | 0 |
| `contacts` | 0/1 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `container-timing` | 0/29 (0.0%) | 0/29 (0.0%) | 0/0 | 0 |
| `content-dpr` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `content-index` | 0/5 (0.0%) | 23/69 (33.3%) | 0/0 | 0 |
| `content-security-policy` | 637/912 (69.8%) | 3297/4304 (76.6%) | 441/571 | 0 |
| `contenteditable` | 2/4 (50.0%) | 6/8 (75.0%) | 0/0 | 0 |
| `cookies` | 63/89 (70.8%) | 1210/1291 (93.7%) | 63/89 | 0 |
| `cookiestore` | 0/76 (0.0%) | 68/363 (18.7%) | 0/0 | 0 |
| `core-aam` | 0/1 (0.0%) | 0/8 (0.0%) | 0/0 | 0 |
| `cors` | 22/27 (81.5%) | 450/463 (97.2%) | 2/2 | 0 |
| `cpu-performance` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `credential-management` | 1/16 (6.2%) | 32/151 (21.2%) | 0/0 | 0 |
| `css` | 19564/34336 (57.0%) | 118090/204405 (57.8%) | 8492/9846 | 2 |
| `cssom` | 2/2 (100.0%) | 2/2 (100.0%) | 0/0 | 0 |
| `custom-elements` | 64/198 (32.3%) | 2767/3691 (75.0%) | 64/198 | 0 |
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
| `dom` | 604/825 (73.2%) | 64495/65876 (97.9%) | 590/755 | 0 |
| `domparsing` | 45/82 (54.9%) | 635/1701 (37.3%) | 45/82 | 0 |
| `domxpath` | 2/36 (5.6%) | 4/1165 (0.3%) | 0/0 | 0 |
| `dpub-aam` | 0/1 (0.0%) | 0/39 (0.0%) | 0/0 | 0 |
| `ecmascript` | 2/2 (100.0%) | 21/21 (100.0%) | 0/0 | 0 |
| `editing` | 169/859 (19.7%) | 8687/110421 (7.9%) | 0/0 | 0 |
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
| `fetch` | 533/952 (56.0%) | 9277/11272 (82.3%) | 429/646 | 0 |
| `file-system-access` | 0/10 (0.0%) | 34/162 (21.0%) | 0/0 | 0 |
| `focus` | 39/43 (90.7%) | 55/59 (93.2%) | 0/0 | 0 |
| `font-access` | 0/12 (0.0%) | 5/38 (13.2%) | 0/0 | 0 |
| `forced-colors-mode` | 14/63 (22.2%) | 15/87 (17.2%) | 0/0 | 0 |
| `fs` | 0/101 (0.0%) | 14/925 (1.5%) | 0/0 | 0 |
| `fullscreen` | 83/101 (82.2%) | 237/259 (91.5%) | 83/101 | 0 |
| `gamepad` | 1/6 (16.7%) | 42/116 (36.2%) | 0/0 | 0 |
| `generic-sensor` | 0/3 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `geolocation` | 5/22 (22.7%) | 93/131 (71.0%) | 5/22 | 0 |
| `geolocation-sensor` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `gif` | 1/1 (100.0%) | 1/1 (100.0%) | 1/1 | 0 |
| `gpc` | 0/7 (0.0%) | 51/61 (83.6%) | 0/0 | 0 |
| `graphics-aria` | 0/1 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `gyroscope` | 1/10 (10.0%) | 4/54 (7.4%) | 0/0 | 0 |
| `hr-time` | 12/18 (66.7%) | 106/118 (89.8%) | 9/14 | 0 |
| `hsts` | 1/1 (100.0%) | 1/1 (100.0%) | 1/1 | 0 |
| `html` | 7063/10423 (67.8%) | 133127/157579 (84.5%) | 3698/4334 | 0 |
| `html-aam` | 0/35 (0.0%) | 0/886 (0.0%) | 0/0 | 0 |
| `html-media-capture` | 0/2 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `html-ruby-extensions` | 10/84 (11.9%) | 10/84 (11.9%) | 0/0 | 0 |
| `https-upgrades` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `idle-detection` | 0/12 (0.0%) | 1/63 (1.6%) | 0/0 | 0 |
| `imagebitmap-renderingcontext` | 14/14 (100.0%) | 20/20 (100.0%) | 14/14 | 0 |
| `import-maps` | 58/58 (100.0%) | 392/392 (100.0%) | 58/58 | 0 |
| `inert` | 17/29 (58.6%) | 75/112 (67.0%) | 16/18 | 0 |
| `infrastructure` | 98/184 (53.3%) | 212/319 (66.5%) | 0/0 | 0 |
| `input-device-capabilities` | 0/1 (0.0%) | 9/22 (40.9%) | 0/0 | 0 |
| `input-events` | 9/35 (25.7%) | 2417/3253 (74.3%) | 9/9 | 0 |
| `installedapp` | 0/2 (0.0%) | 14/18 (77.8%) | 0/0 | 0 |
| `intersection-observer` | 125/152 (82.2%) | 377/421 (89.5%) | 125/152 | 0 |
| `intervention-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `is-input-pending` | 10/12 (83.3%) | 38/41 (92.7%) | 10/12 | 0 |
| `jpegxl` | 5/59 (8.5%) | 5/63 (7.9%) | 0/0 | 0 |
| `js` | 15/35 (42.9%) | 113/160 (70.6%) | 0/0 | 0 |
| `js-self-profiling` | 0/26 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `keyboard-lock` | 0/7 (0.0%) | 14/38 (36.8%) | 0/0 | 0 |
| `keyboard-map` | 0/8 (0.0%) | 4/27 (14.8%) | 0/0 | 0 |
| `largest-contentful-paint` | 0/72 (0.0%) | 6/103 (5.8%) | 0/0 | 0 |
| `layout-instability` | 0/82 (0.0%) | 2/117 (1.7%) | 0/0 | 0 |
| `loading` | 17/53 (32.1%) | 18/57 (31.6%) | 0/0 | 0 |
| `long-animation-frame` | 0/44 (0.0%) | 0/48 (0.0%) | 0/0 | 0 |
| `longtask-timing` | 0/21 (0.0%) | 1/56 (1.8%) | 0/0 | 0 |
| `magnetometer` | 1/10 (10.0%) | 6/111 (5.4%) | 0/0 | 0 |
| `managed` | 0/2 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `mathml` | 260/622 (41.8%) | 1021/4360 (23.4%) | 0/0 | 0 |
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
| `mimesniff` | 2/7 (28.6%) | 2633/3886 (67.8%) | 0/0 | 0 |
| `mixed-content` | 264/388 (68.0%) | 1912/2281 (83.8%) | 264/388 | 0 |
| `mst-content-hint` | 0/4 (0.0%) | 5/23 (21.7%) | 0/0 | 0 |
| `nav-tracking-mitigations` | 0/2 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `navigation-api` | 4/484 (0.8%) | 6/565 (1.1%) | 0/0 | 0 |
| `navigation-timing` | 50/58 (86.2%) | 433/453 (95.6%) | 50/58 | 0 |
| `netinfo` | 0/3 (0.0%) | 74/84 (88.1%) | 0/3 | 0 |
| `network-error-logging` | 0/12 (0.0%) | 0/12 (0.0%) | 0/0 | 0 |
| `notifications` | 0/29 (0.0%) | 21/296 (7.1%) | 0/0 | 0 |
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
| `performance-timeline` | 41/74 (55.4%) | 240/289 (83.0%) | 41/74 | 0 |
| `periodic-background-sync` | 0/3 (0.0%) | 20/68 (29.4%) | 0/0 | 0 |
| `permissions` | 4/18 (22.2%) | 97/189 (51.3%) | 0/0 | 0 |
| `permissions-policy` | 25/118 (21.2%) | 494/622 (79.4%) | 3/3 | 0 |
| `permissions-request` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `permissions-revoke` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `picture-in-picture` | 0/18 (0.0%) | 1/44 (2.3%) | 0/0 | 0 |
| `png` | 29/36 (80.6%) | 29/36 (80.6%) | 0/0 | 0 |
| `pointerevents` | 97/260 (37.3%) | 1028/1418 (72.5%) | 64/110 | 0 |
| `pointerlock` | 2/20 (10.0%) | 40/72 (55.6%) | 0/0 | 0 |
| `preload` | 18/86 (20.9%) | 128/889 (14.4%) | 7/15 | 0 |
| `presentation-api` | 0/13 (0.0%) | 16/115 (13.9%) | 0/0 | 0 |
| `print` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `private-click-measurement` | 0/1 (0.0%) | 15/17 (88.2%) | 0/0 | 0 |
| `proximity` | 1/4 (25.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `push-api` | 0/16 (0.0%) | 53/192 (27.6%) | 0/0 | 0 |
| `quirks` | 22/50 (44.0%) | 6689/7015 (95.4%) | 0/0 | 0 |
| `referrer-policy` | 1351/1392 (97.1%) | 8330/8473 (98.3%) | 324/324 | 1 |
| `remote-playback` | 0/9 (0.0%) | 12/47 (25.5%) | 0/0 | 0 |
| `reporting` | 17/26 (65.4%) | 45/68 (66.2%) | 17/26 | 0 |
| `requestidlecallback` | 18/20 (90.0%) | 56/58 (96.6%) | 18/20 | 0 |
| `resize-observer` | 28/39 (71.8%) | 120/134 (89.6%) | 28/39 | 0 |
| `resource-timing` | 7/169 (4.1%) | 108/1176 (9.2%) | 0/0 | 0 |
| `sanitizer-api` | 1/37 (2.7%) | 63/498 (12.7%) | 0/0 | 0 |
| `savedata` | 2/2 (100.0%) | 10/10 (100.0%) | 0/0 | 0 |
| `scheduler` | 0/118 (0.0%) | 2/218 (0.9%) | 0/0 | 0 |
| `screen-capture` | 1/15 (6.7%) | 16/187 (8.6%) | 0/0 | 0 |
| `screen-details` | 0/3 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `screen-orientation` | 2/15 (13.3%) | 38/64 (59.4%) | 2/5 | 0 |
| `screen-wake-lock` | 4/18 (22.2%) | 43/73 (58.9%) | 4/18 | 0 |
| `scroll-animations` | 26/275 (9.5%) | 345/2096 (16.5%) | 0/0 | 0 |
| `scroll-performance-timing` | 0/1 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `scroll-to-text-fragment` | 4/39 (10.3%) | 50/199 (25.1%) | 0/0 | 0 |
| `secure-contexts` | 4/8 (50.0%) | 37/43 (86.0%) | 4/8 | 0 |
| `secure-payment-confirmation` | 0/20 (0.0%) | 3/63 (4.8%) | 0/0 | 0 |
| `selection` | 165/192 (85.9%) | 34418/34479 (99.8%) | 165/192 | 0 |
| `serial` | 0/11 (0.0%) | 42/141 (29.8%) | 0/0 | 0 |
| `server-timing` | 2/10 (20.0%) | 5/15 (33.3%) | 0/0 | 0 |
| `service-workers` | 3/334 (0.9%) | 198/2412 (8.2%) | 0/0 | 0 |
| `shadow-dom` | 228/346 (65.9%) | 9485/9819 (96.6%) | 228/346 | 0 |
| `shape-detection` | 0/27 (0.0%) | 6/206 (2.9%) | 0/0 | 0 |
| `signed-exchange` | 3/60 (5.0%) | 3/94 (3.2%) | 0/0 | 0 |
| `soft-navigation-heuristics` | 1/94 (1.1%) | 2/122 (1.6%) | 0/0 | 0 |
| `speculation-rules` | 2/534 (0.4%) | 3/560 (0.5%) | 0/0 | 0 |
| `speech-api` | 0/17 (0.0%) | 18/309 (5.8%) | 0/0 | 0 |
| `storage` | 0/56 (0.0%) | 85/395 (21.5%) | 0/0 | 0 |
| `storage-access-api` | 24/40 (60.0%) | 127/145 (87.6%) | 19/19 | 0 |
| `streams` | 223/314 (71.0%) | 4307/4428 (97.3%) | 222/297 | 0 |
| `subapps` | 0/8 (0.0%) | 11/51 (21.6%) | 0/0 | 0 |
| `subresource-integrity` | 8/36 (22.2%) | 309/489 (63.2%) | 1/1 | 0 |
| `svg` | 517/1369 (37.8%) | 11968/15563 (76.9%) | 81/112 | 0 |
| `svg-aam` | 0/7 (0.0%) | 0/54 (0.0%) | 0/0 | 0 |
| `timing-entrytypes-registry` | 3/3 (100.0%) | 8/8 (100.0%) | 0/0 | 0 |
| `touch-events` | 2/15 (13.3%) | 49/183 (26.8%) | 0/0 | 0 |
| `trust-tokens` | 0/3 (0.0%) | 6/15 (40.0%) | 0/0 | 0 |
| `trusted-types` | 12/241 (5.0%) | 69/908 (7.6%) | 0/0 | 0 |
| `ua-client-hints` | 4/4 (100.0%) | 94/94 (100.0%) | 4/4 | 0 |
| `uievents` | 61/74 (82.4%) | 404/434 (93.1%) | 41/43 | 0 |
| `upgrade-insecure-requests` | 159/197 (80.7%) | 782/1000 (78.2%) | 159/197 | 0 |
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
| `wasm` | 389/614 (63.4%) | 190692/191957 (99.3%) | 0/0 | 0 |
| `web-animations` | 134/206 (65.0%) | 2836/3458 (82.0%) | 134/206 | 0 |
| `web-based-payment-handler` | 4/13 (30.8%) | 38/68 (55.9%) | 0/0 | 0 |
| `web-bundle` | 0/28 (0.0%) | 1/29 (3.4%) | 0/0 | 0 |
| `web-extensions` | 0/6 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `web-install` | 0/4 (0.0%) | 0/17 (0.0%) | 0/0 | 0 |
| `web-locks` | 6/91 (6.6%) | 57/426 (13.4%) | 0/0 | 0 |
| `web-nfc` | 1/11 (9.1%) | 3/173 (1.7%) | 0/0 | 0 |
| `web-otp` | 0/1 (0.0%) | 6/13 (46.2%) | 0/0 | 0 |
| `web-share` | 2/15 (13.3%) | 16/68 (23.5%) | 0/0 | 0 |
| `webaudio` | 6/352 (1.7%) | 689/2890 (23.8%) | 0/0 | 0 |
| `webauthn` | 1/55 (1.8%) | 69/255 (27.1%) | 0/0 | 0 |
| `webcodecs` | 5/262 (1.9%) | 15/2348 (0.6%) | 0/0 | 0 |
| `webdriver` | 1/1 (100.0%) | 14/14 (100.0%) | 0/0 | 0 |
| `webgl` | 1/17 (5.9%) | 9/4231 (0.2%) | 0/0 | 0 |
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
| `webvtt` | 3/323 (0.9%) | 9/495 (1.8%) | 0/0 | 0 |
| `webxr` | 2/165 (1.2%) | 140/1253 (11.2%) | 0/0 | 0 |
| `window-management` | 0/5 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `workers` | 300/336 (89.3%) | 1491/1558 (95.7%) | 300/336 | 0 |
| `worklets` | 0/22 (0.0%) | 0/250 (0.0%) | 0/0 | 0 |
| `x-frame-options` | 6/6 (100.0%) | 157/157 (100.0%) | 6/6 | 0 |
| `xhr` | 402/434 (92.6%) | 2185/2282 (95.7%) | 402/434 | 0 |
| `xml` | 14/24 (58.3%) | 37/246 (15.0%) | 0/0 | 0 |

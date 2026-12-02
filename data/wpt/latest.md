# WPT Coverage Summary

- Run ID: `20261202T190434Z-1615359e`
- Timestamp: `2026-12-02T19:04:34Z`
- machopo commit: `1615359e3ae5b8fc57f23159b07d217249579c29`
- WPT commit: `0f195499f06d0833e768b01a1a8ce942b8622fc8`
- Machine: `steam-machine` (`release` profile, `6988s`)

## Overview

| Scope | Subtests passing | Test files passing | Fail | Error | Timeout | Crash | Skip |
| --- | --- | --- | --- | --- | --- | --- | --- |
| All WPT | 893872/2043368 (43.7%) | 26254/69208 (37.9%) | 33442 | 6519 | 2912 | 1 | 80 |
| Enrolled (`include.txt`) | 256075/312299 (82.0%) | 11510/15689 (73.4%) | 3414 | 519 | 246 | 0 | 0 |

## Changes

- Regressions: 27
- Newly passing / improvements: 43
- Enroll candidates: 78

### Regressions (top 20)

- `/FileAPI/BlobURL/cross-partition-navigation.https.html`: fail -> fail (subtests 4 -> 0)
- `/focus/focus-event-after-switching-iframes.sub.html`: pass -> timeout (subtests 4 -> 0)
- `/FileAPI/BlobURL/cross-partition.https.html`: timeout -> timeout (subtests 1 -> 0)
- `/css/css-color-adjust/rendering/dark-color-scheme/color-scheme-iframe-background-mismatch-opaque-cross-origin-001.sub.html`: pass -> fail (subtests 1 -> 0)
- `/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: pass -> fail (subtests 3 -> 2)
- `/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: pass -> fail (subtests 1 -> 0)
- `/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-204.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-301.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-311.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-411.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-413.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-414.html`: pass -> fail (subtests 1 -> 0)
- `/html-ruby-extensions/html-ruby-415.html`: pass -> fail (subtests 1 -> 0)
- `/html/browsers/browsing-the-web/overlapping-navigations-and-traversals/cross-document-traversal-cross-document-nav.html`: pass -> fail (subtests 2 -> 1)
- `/html/infrastructure/safe-passing-of-structured-data/shared-array-buffers/window-iframe-messagechannel.https.html`: pass -> fail (subtests 4 -> 3)
- `/infrastructure/reftest/reftest_multiple_mismatch-0.html`: pass -> fail (subtests 1 -> 0)
- `/infrastructure/reftest/reftest_wait_0.html`: pass -> fail (subtests 1 -> 0)
- `/infrastructure/reftest/reftest_wait_TestRendered.html`: pass -> fail (subtests 1 -> 0)
- `/intersection-observer/cross-origin-iframe.sub.html`: pass -> fail (subtests 5 -> 4)

### Enroll candidates (top 20)

- `css/css-multicol/crashtests/`: files 132/132 (100.0%), subtests 132/132 (100.0%)
- `html/dom/elements/requirements-relating-to-bidirectional-algorithm-formatting-characters/`: files 27/27 (100.0%), subtests 27/27 (100.0%)
- `css/css-inline/dominant-baseline/`: files 23/23 (100.0%), subtests 23/23 (100.0%)
- `html/syntax/parsing/template/`: files 19/19 (100.0%), subtests 329/329 (100.0%)
- `css/css-style-attr/`: files 16/16 (100.0%), subtests 16/16 (100.0%)
- `css/css-position/crashtests/`: files 14/14 (100.0%), subtests 14/14 (100.0%)
- `css/css-text/crashtests/`: files 13/13 (100.0%), subtests 13/13 (100.0%)
- `css/css-grid/subgrid/crashtests/`: files 12/12 (100.0%), subtests 12/12 (100.0%)
- `html/rendering/replaced-elements/embedded-content/`: files 11/11 (100.0%), subtests 23/23 (100.0%)
- `css/css-page/crashtests/`: files 10/10 (100.0%), subtests 10/10 (100.0%)
- `css/CSS2/box/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `css/css-text/text-encoding/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `html/syntax/parsing/crashtests/`: files 9/9 (100.0%), subtests 9/9 (100.0%)
- `css/css-ruby/crashtests/`: files 8/8 (100.0%), subtests 8/8 (100.0%)
- `css/css-writing-modes/crashtests/`: files 8/8 (100.0%), subtests 8/8 (100.0%)
- `css/css-gaps/agnostic/`: files 7/7 (100.0%), subtests 7/7 (100.0%)
- `content-security-policy/script-src/hash-always-converted-to-utf-8/`: files 6/6 (100.0%), subtests 8/8 (100.0%)
- `css/css-counter-styles/lower-roman/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `css/css-layout-api/fallback-intrinsic-sizes/`: files 6/6 (100.0%), subtests 6/6 (100.0%)
- `css/css-backgrounds/crashtests/`: files 5/5 (100.0%), subtests 5/5 (100.0%)

## Top-level directories

| Directory | All files | All subtests | Enrolled files | Crash |
| --- | --- | --- | --- | --- |
| `FileAPI` | 61/116 (52.6%) | 1221/1600 (76.3%) | 60/107 | 0 |
| `IndexedDB` | 2/819 (0.2%) | 32/2881 (1.1%) | 0/0 | 0 |
| `WebCryptoAPI` | 7/326 (2.1%) | 312/21178 (1.5%) | 6/9 | 0 |
| `accelerometer` | 1/12 (8.3%) | 8/150 (5.3%) | 0/0 | 0 |
| `accessibility` | 57/58 (98.3%) | 57/58 (98.3%) | 0/0 | 0 |
| `accname` | 0/19 (0.0%) | 0/487 (0.0%) | 0/0 | 0 |
| `acid` | 0/3 (0.0%) | 51/102 (50.0%) | 0/0 | 0 |
| `ai` | 1/185 (0.5%) | 3/476 (0.6%) | 0/0 | 0 |
| `ambient-light` | 1/10 (10.0%) | 4/50 (8.0%) | 0/0 | 0 |
| `animation-worklet` | 0/39 (0.0%) | 18/86 (20.9%) | 0/0 | 0 |
| `apng` | 1/2 (50.0%) | 1/2 (50.0%) | 0/0 | 0 |
| `audio-output` | 0/10 (0.0%) | 15/42 (35.7%) | 0/0 | 0 |
| `audio-session` | 0/3 (0.0%) | 14/40 (35.0%) | 0/0 | 0 |
| `autoplay-policy-detection` | 0/3 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `avif` | 0/2 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `background-fetch` | 0/14 (0.0%) | 18/140 (12.9%) | 0/0 | 0 |
| `background-sync` | 0/3 (0.0%) | 16/35 (45.7%) | 0/0 | 0 |
| `badging` | 0/8 (0.0%) | 34/67 (50.7%) | 0/0 | 0 |
| `battery-status` | 0/17 (0.0%) | 12/65 (18.5%) | 0/0 | 0 |
| `beacon` | 1/17 (5.9%) | 28/100 (28.0%) | 0/0 | 0 |
| `bluetooth` | 1/155 (0.6%) | 24/377 (6.4%) | 0/0 | 0 |
| `captured-mouse-events` | 0/4 (0.0%) | 2/26 (7.7%) | 0/0 | 0 |
| `clear-site-data` | 2/13 (15.4%) | 15/49 (30.6%) | 0/0 | 0 |
| `client-hints` | 51/132 (38.6%) | 109/209 (52.2%) | 0/0 | 0 |
| `clipboard-apis` | 3/61 (4.9%) | 26/247 (10.5%) | 0/0 | 0 |
| `close-watcher` | 0/65 (0.0%) | 0/95 (0.0%) | 0/0 | 0 |
| `compat` | 23/38 (60.5%) | 88/163 (54.0%) | 9/11 | 0 |
| `compression` | 0/78 (0.0%) | 8/402 (2.0%) | 0/0 | 0 |
| `compute-pressure` | 0/45 (0.0%) | 8/153 (5.2%) | 0/0 | 0 |
| `connection-allowlist` | 15/86 (17.4%) | 92/352 (26.1%) | 0/0 | 0 |
| `console` | 14/19 (73.7%) | 102/107 (95.3%) | 14/19 | 0 |
| `contacts` | 0/1 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `container-timing` | 0/29 (0.0%) | 0/29 (0.0%) | 0/0 | 0 |
| `content-dpr` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `content-index` | 0/5 (0.0%) | 15/52 (28.8%) | 0/0 | 0 |
| `content-security-policy` | 161/912 (17.7%) | 561/4208 (13.3%) | 31/34 | 0 |
| `contenteditable` | 2/4 (50.0%) | 6/8 (75.0%) | 0/0 | 0 |
| `cookies` | 59/89 (66.3%) | 1182/1291 (91.6%) | 59/89 | 0 |
| `cookiestore` | 0/76 (0.0%) | 47/342 (13.7%) | 0/0 | 0 |
| `core-aam` | 0/1 (0.0%) | 0/8 (0.0%) | 0/0 | 0 |
| `cors` | 2/27 (7.4%) | 108/463 (23.3%) | 0/0 | 0 |
| `cpu-performance` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `credential-management` | 0/16 (0.0%) | 31/151 (20.5%) | 0/0 | 0 |
| `css` | 17392/34336 (50.7%) | 87570/192546 (45.5%) | 6895/8437 | 1 |
| `cssom` | 2/2 (100.0%) | 2/2 (100.0%) | 0/0 | 0 |
| `custom-elements` | 49/198 (24.7%) | 2661/3679 (72.3%) | 49/198 | 0 |
| `delegated-ink` | 0/5 (0.0%) | 0/14 (0.0%) | 0/0 | 0 |
| `density-size-correction` | 7/22 (31.8%) | 7/26 (26.9%) | 0/0 | 0 |
| `deprecation-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `device-bound-session-credentials` | 1/27 (3.7%) | 1/56 (1.8%) | 0/0 | 0 |
| `device-memory` | 0/4 (0.0%) | 34/40 (85.0%) | 0/0 | 0 |
| `device-posture` | 0/5 (0.0%) | 14/31 (45.2%) | 0/0 | 0 |
| `digital-credentials` | 2/28 (7.1%) | 23/152 (15.1%) | 0/0 | 0 |
| `direct-sockets` | 0/4 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `document-picture-in-picture` | 1/22 (4.5%) | 1/40 (2.5%) | 0/0 | 0 |
| `document-policy` | 0/10 (0.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `dom` | 513/825 (62.2%) | 63492/65618 (96.8%) | 500/755 | 0 |
| `domparsing` | 24/82 (29.3%) | 307/1701 (18.0%) | 24/82 | 0 |
| `domxpath` | 2/36 (5.6%) | 4/124 (3.2%) | 0/0 | 0 |
| `dpub-aam` | 0/1 (0.0%) | 0/39 (0.0%) | 0/0 | 0 |
| `ecmascript` | 2/2 (100.0%) | 21/21 (100.0%) | 0/0 | 0 |
| `editing` | 148/859 (17.2%) | 7966/110421 (7.2%) | 0/0 | 0 |
| `element-timing` | 0/52 (0.0%) | 3/55 (5.5%) | 0/0 | 0 |
| `encoding` | 394/1344 (29.3%) | 360920/1151735 (31.3%) | 0/0 | 0 |
| `encoding-detection` | 17/75 (22.7%) | 17/75 (22.7%) | 0/0 | 0 |
| `encrypted-media` | 0/100 (0.0%) | 25/284 (8.8%) | 0/0 | 0 |
| `entries-api` | 0/3 (0.0%) | 20/73 (27.4%) | 0/0 | 0 |
| `event-timing` | 2/74 (2.7%) | 31/155 (20.0%) | 0/0 | 0 |
| `eventsource` | 0/101 (0.0%) | 0/143 (0.0%) | 0/0 | 0 |
| `eyedropper` | 0/2 (0.0%) | 4/11 (36.4%) | 0/0 | 0 |
| `fedcm` | 1/82 (1.2%) | 2/180 (1.1%) | 0/0 | 0 |
| `fenced-frame` | 4/9 (44.4%) | 6/19 (31.6%) | 0/0 | 0 |
| `fetch` | 285/952 (29.9%) | 6086/9205 (66.1%) | 231/621 | 0 |
| `file-system-access` | 0/10 (0.0%) | 34/161 (21.1%) | 0/0 | 0 |
| `focus` | 38/43 (88.4%) | 51/59 (86.4%) | 0/0 | 0 |
| `font-access` | 0/12 (0.0%) | 4/38 (10.5%) | 0/0 | 0 |
| `forced-colors-mode` | 14/63 (22.2%) | 15/87 (17.2%) | 0/0 | 0 |
| `fs` | 0/101 (0.0%) | 9/714 (1.3%) | 0/0 | 0 |
| `fullscreen` | 3/101 (3.0%) | 114/259 (44.0%) | 0/0 | 0 |
| `gamepad` | 1/6 (16.7%) | 42/116 (36.2%) | 0/0 | 0 |
| `generic-sensor` | 0/3 (0.0%) | 2/46 (4.3%) | 0/0 | 0 |
| `geolocation` | 5/22 (22.7%) | 93/131 (71.0%) | 5/22 | 0 |
| `geolocation-sensor` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `gif` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `gpc` | 0/7 (0.0%) | 34/43 (79.1%) | 0/0 | 0 |
| `graphics-aria` | 0/1 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `gyroscope` | 1/10 (10.0%) | 4/54 (7.4%) | 0/0 | 0 |
| `hr-time` | 12/18 (66.7%) | 80/90 (88.9%) | 9/14 | 0 |
| `hsts` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `html` | 3862/10423 (37.1%) | 95151/130645 (72.8%) | 2349/3346 | 0 |
| `html-aam` | 0/35 (0.0%) | 0/886 (0.0%) | 0/0 | 0 |
| `html-media-capture` | 0/2 (0.0%) | 14/22 (63.6%) | 0/0 | 0 |
| `html-ruby-extensions` | 13/84 (15.5%) | 13/84 (15.5%) | 0/0 | 0 |
| `https-upgrades` | 1/6 (16.7%) | 1/6 (16.7%) | 0/0 | 0 |
| `idle-detection` | 0/12 (0.0%) | 1/63 (1.6%) | 0/0 | 0 |
| `imagebitmap-renderingcontext` | 0/14 (0.0%) | 0/20 (0.0%) | 0/0 | 0 |
| `import-maps` | 9/58 (15.5%) | 31/100 (31.0%) | 0/0 | 0 |
| `inert` | 2/29 (6.9%) | 38/104 (36.5%) | 0/0 | 0 |
| `infrastructure` | 72/184 (39.1%) | 146/314 (46.5%) | 0/0 | 0 |
| `input-device-capabilities` | 0/1 (0.0%) | 9/22 (40.9%) | 0/0 | 0 |
| `input-events` | 2/35 (5.7%) | 116/3253 (3.6%) | 0/0 | 0 |
| `installedapp` | 0/2 (0.0%) | 14/18 (77.8%) | 0/0 | 0 |
| `intersection-observer` | 120/152 (78.9%) | 372/421 (88.4%) | 120/152 | 0 |
| `intervention-reporting` | 2/2 (100.0%) | 4/4 (100.0%) | 0/0 | 0 |
| `is-input-pending` | 10/12 (83.3%) | 38/41 (92.7%) | 10/12 | 0 |
| `jpegxl` | 8/59 (13.6%) | 8/63 (12.7%) | 0/0 | 0 |
| `js` | 16/35 (45.7%) | 114/160 (71.2%) | 0/0 | 0 |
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
| `mathml` | 250/622 (40.2%) | 376/3743 (10.0%) | 0/0 | 0 |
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
| `mediacapture-streams` | 2/58 (3.4%) | 21/389 (5.4%) | 0/0 | 0 |
| `mediasession` | 0/9 (0.0%) | 20/130 (15.4%) | 0/0 | 0 |
| `merchant-validation` | 1/4 (25.0%) | 1/17 (5.9%) | 0/0 | 0 |
| `mimesniff` | 2/7 (28.6%) | 1461/3886 (37.6%) | 0/0 | 0 |
| `mixed-content` | 1/388 (0.3%) | 5/2281 (0.2%) | 0/0 | 0 |
| `mst-content-hint` | 0/4 (0.0%) | 5/23 (21.7%) | 0/0 | 0 |
| `nav-tracking-mitigations` | 0/2 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `navigation-api` | 4/484 (0.8%) | 6/565 (1.1%) | 0/0 | 0 |
| `navigation-timing` | 45/58 (77.6%) | 409/433 (94.5%) | 45/58 | 0 |
| `netinfo` | 0/3 (0.0%) | 74/84 (88.1%) | 0/3 | 0 |
| `network-error-logging` | 0/12 (0.0%) | 0/12 (0.0%) | 0/0 | 0 |
| `notifications` | 0/29 (0.0%) | 14/210 (6.7%) | 0/0 | 0 |
| `old-tests` | 10/15 (66.7%) | 34/39 (87.2%) | 0/0 | 0 |
| `orientation-event` | 0/27 (0.0%) | 16/139 (11.5%) | 0/0 | 0 |
| `orientation-sensor` | 1/16 (6.2%) | 6/107 (5.6%) | 0/0 | 0 |
| `page-lifecycle` | 1/6 (16.7%) | 14/24 (58.3%) | 0/0 | 0 |
| `page-visibility` | 4/11 (36.4%) | 29/38 (76.3%) | 0/0 | 0 |
| `paint-timing` | 2/58 (3.4%) | 4/76 (5.3%) | 0/0 | 0 |
| `payment-method-basic-card` | 0/4 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `payment-method-id` | 0/1 (0.0%) | 0/4 (0.0%) | 0/0 | 0 |
| `payment-method-manifest` | 0/13 (0.0%) | 0/34 (0.0%) | 0/0 | 0 |
| `payment-request` | 1/33 (3.0%) | 4/221 (1.8%) | 0/0 | 0 |
| `performance-timeline` | 41/74 (55.4%) | 185/232 (79.7%) | 41/74 | 0 |
| `periodic-background-sync` | 0/3 (0.0%) | 20/68 (29.4%) | 0/0 | 0 |
| `permissions` | 3/18 (16.7%) | 79/172 (45.9%) | 0/0 | 0 |
| `permissions-policy` | 4/118 (3.4%) | 34/612 (5.6%) | 0/0 | 0 |
| `permissions-request` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `permissions-revoke` | 0/2 (0.0%) | 8/14 (57.1%) | 0/0 | 0 |
| `picture-in-picture` | 0/18 (0.0%) | 1/44 (2.3%) | 0/0 | 0 |
| `png` | 6/36 (16.7%) | 6/36 (16.7%) | 0/0 | 0 |
| `pointerevents` | 21/260 (8.1%) | 134/818 (16.4%) | 0/0 | 0 |
| `pointerlock` | 2/20 (10.0%) | 40/72 (55.6%) | 0/0 | 0 |
| `preload` | 16/86 (18.6%) | 110/889 (12.4%) | 5/15 | 0 |
| `presentation-api` | 0/13 (0.0%) | 16/115 (13.9%) | 0/0 | 0 |
| `print` | 1/1 (100.0%) | 1/1 (100.0%) | 0/0 | 0 |
| `private-click-measurement` | 0/1 (0.0%) | 15/17 (88.2%) | 0/0 | 0 |
| `proximity` | 1/4 (25.0%) | 3/19 (15.8%) | 0/0 | 0 |
| `push-api` | 0/16 (0.0%) | 35/133 (26.3%) | 0/0 | 0 |
| `quirks` | 17/50 (34.0%) | 82/119 (68.9%) | 0/0 | 0 |
| `referrer-policy` | 553/1392 (39.7%) | 3433/8473 (40.5%) | 0/0 | 0 |
| `remote-playback` | 0/9 (0.0%) | 12/47 (25.5%) | 0/0 | 0 |
| `reporting` | 0/26 (0.0%) | 5/68 (7.4%) | 0/0 | 0 |
| `requestidlecallback` | 17/20 (85.0%) | 56/58 (96.6%) | 17/20 | 0 |
| `resize-observer` | 27/39 (69.2%) | 100/114 (87.7%) | 27/39 | 0 |
| `resource-timing` | 4/169 (2.4%) | 96/1158 (8.3%) | 0/0 | 0 |
| `sanitizer-api` | 1/37 (2.7%) | 63/498 (12.7%) | 0/0 | 0 |
| `savedata` | 2/2 (100.0%) | 10/10 (100.0%) | 0/0 | 0 |
| `scheduler` | 0/118 (0.0%) | 2/201 (1.0%) | 0/0 | 0 |
| `screen-capture` | 1/15 (6.7%) | 16/187 (8.6%) | 0/0 | 0 |
| `screen-details` | 0/3 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `screen-orientation` | 0/15 (0.0%) | 4/64 (6.2%) | 0/0 | 0 |
| `screen-wake-lock` | 2/18 (11.1%) | 40/73 (54.8%) | 2/18 | 0 |
| `scroll-animations` | 27/275 (9.8%) | 344/2096 (16.4%) | 0/0 | 0 |
| `scroll-performance-timing` | 0/1 (0.0%) | 0/2 (0.0%) | 0/0 | 0 |
| `scroll-to-text-fragment` | 3/39 (7.7%) | 49/199 (24.6%) | 0/0 | 0 |
| `secure-contexts` | 0/8 (0.0%) | 6/36 (16.7%) | 0/0 | 0 |
| `secure-payment-confirmation` | 0/20 (0.0%) | 0/57 (0.0%) | 0/0 | 0 |
| `selection` | 122/192 (63.5%) | 34109/34479 (98.9%) | 122/192 | 0 |
| `serial` | 0/11 (0.0%) | 42/141 (29.8%) | 0/0 | 0 |
| `server-timing` | 2/10 (20.0%) | 5/15 (33.3%) | 0/0 | 0 |
| `service-workers` | 3/334 (0.9%) | 102/2147 (4.8%) | 0/0 | 0 |
| `shadow-dom` | 184/346 (53.2%) | 9326/9729 (95.9%) | 184/346 | 0 |
| `shape-detection` | 0/27 (0.0%) | 4/164 (2.4%) | 0/0 | 0 |
| `signed-exchange` | 3/60 (5.0%) | 3/94 (3.2%) | 0/0 | 0 |
| `soft-navigation-heuristics` | 1/94 (1.1%) | 2/122 (1.6%) | 0/0 | 0 |
| `speculation-rules` | 3/534 (0.6%) | 4/560 (0.7%) | 0/0 | 0 |
| `speech-api` | 0/17 (0.0%) | 18/309 (5.8%) | 0/0 | 0 |
| `storage` | 0/56 (0.0%) | 68/308 (22.1%) | 0/0 | 0 |
| `storage-access-api` | 0/40 (0.0%) | 11/106 (10.4%) | 0/0 | 0 |
| `streams` | 3/314 (1.0%) | 55/2924 (1.9%) | 0/0 | 0 |
| `subapps` | 0/8 (0.0%) | 11/51 (21.6%) | 0/0 | 0 |
| `subresource-integrity` | 3/36 (8.3%) | 205/439 (46.7%) | 0/0 | 0 |
| `svg` | 221/1369 (16.1%) | 1825/5287 (34.5%) | 76/109 | 0 |
| `svg-aam` | 0/7 (0.0%) | 0/54 (0.0%) | 0/0 | 0 |
| `timing-entrytypes-registry` | 3/3 (100.0%) | 8/8 (100.0%) | 0/0 | 0 |
| `touch-events` | 2/15 (13.3%) | 49/183 (26.8%) | 0/0 | 0 |
| `trust-tokens` | 0/3 (0.0%) | 1/15 (6.7%) | 0/0 | 0 |
| `trusted-types` | 11/241 (4.6%) | 61/857 (7.1%) | 0/0 | 0 |
| `ua-client-hints` | 0/4 (0.0%) | 34/94 (36.2%) | 0/0 | 0 |
| `uievents` | 53/74 (71.6%) | 375/434 (86.4%) | 35/43 | 0 |
| `upgrade-insecure-requests` | 0/197 (0.0%) | 3/1000 (0.3%) | 0/0 | 0 |
| `url` | 48/77 (62.3%) | 10637/12198 (87.2%) | 43/66 | 0 |
| `urlpattern` | 0/30 (0.0%) | 10/1650 (0.6%) | 0/0 | 0 |
| `user-timing` | 58/61 (95.1%) | 788/792 (99.5%) | 58/61 | 0 |
| `vibration` | 0/4 (0.0%) | 13/26 (50.0%) | 0/0 | 0 |
| `video-rvfc` | 0/8 (0.0%) | 12/34 (35.3%) | 0/0 | 0 |
| `viewport` | 0/1 (0.0%) | 0/1 (0.0%) | 0/0 | 0 |
| `viewport-segments` | 0/3 (0.0%) | 0/3 (0.0%) | 0/0 | 0 |
| `virtual-keyboard` | 0/3 (0.0%) | 15/43 (34.9%) | 0/0 | 0 |
| `visual-viewport` | 0/19 (0.0%) | 0/29 (0.0%) | 0/0 | 0 |
| `wai-aria` | 0/33 (0.0%) | 20/572 (3.5%) | 0/0 | 0 |
| `wasm` | 368/614 (59.9%) | 190654/191721 (99.4%) | 0/0 | 0 |
| `web-animations` | 126/206 (61.2%) | 2735/3380 (80.9%) | 126/206 | 0 |
| `web-based-payment-handler` | 4/13 (30.8%) | 26/56 (46.4%) | 0/0 | 0 |
| `web-bundle` | 0/28 (0.0%) | 1/32 (3.1%) | 0/0 | 0 |
| `web-extensions` | 0/6 (0.0%) | 0/6 (0.0%) | 0/0 | 0 |
| `web-install` | 0/4 (0.0%) | 0/17 (0.0%) | 0/0 | 0 |
| `web-locks` | 3/91 (3.3%) | 37/330 (11.2%) | 0/0 | 0 |
| `web-nfc` | 0/11 (0.0%) | 2/82 (2.4%) | 0/0 | 0 |
| `web-otp` | 0/1 (0.0%) | 6/13 (46.2%) | 0/0 | 0 |
| `web-share` | 2/15 (13.3%) | 16/68 (23.5%) | 0/0 | 0 |
| `webaudio` | 6/352 (1.7%) | 689/2890 (23.8%) | 0/0 | 0 |
| `webauthn` | 1/55 (1.8%) | 69/252 (27.4%) | 0/0 | 0 |
| `webcodecs` | 5/262 (1.9%) | 13/2347 (0.6%) | 0/0 | 0 |
| `webdriver` | 1/1 (100.0%) | 14/14 (100.0%) | 0/0 | 0 |
| `webgl` | 1/17 (5.9%) | 9/4231 (0.2%) | 0/0 | 0 |
| `webhid` | 1/6 (16.7%) | 42/162 (25.9%) | 0/0 | 0 |
| `webidl` | 29/62 (46.8%) | 734/821 (89.4%) | 9/13 | 0 |
| `webmcp` | 3/74 (4.1%) | 15/180 (8.3%) | 0/0 | 0 |
| `webmessaging` | 129/162 (79.6%) | 199/296 (67.2%) | 110/122 | 0 |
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
| `websockets` | 0/803 (0.0%) | 4/2399 (0.2%) | 0/0 | 0 |
| `webstorage` | 50/54 (92.6%) | 1264/1291 (97.9%) | 50/54 | 0 |
| `webtransport` | 0/107 (0.0%) | 2/690 (0.3%) | 0/0 | 0 |
| `webusb` | 0/49 (0.0%) | 49/844 (5.8%) | 0/0 | 0 |
| `webvtt` | 3/323 (0.9%) | 9/495 (1.8%) | 0/0 | 0 |
| `webxr` | 2/165 (1.2%) | 139/1250 (11.1%) | 0/0 | 0 |
| `window-management` | 0/5 (0.0%) | 0/9 (0.0%) | 0/0 | 0 |
| `workers` | 183/336 (54.5%) | 764/1206 (63.3%) | 183/336 | 0 |
| `worklets` | 0/22 (0.0%) | 0/250 (0.0%) | 0/0 | 0 |
| `x-frame-options` | 6/6 (100.0%) | 157/157 (100.0%) | 6/6 | 0 |
| `xhr` | 3/434 (0.7%) | 66/2024 (3.3%) | 0/0 | 0 |
| `xml` | 9/24 (37.5%) | 9/246 (3.7%) | 0/0 | 0 |

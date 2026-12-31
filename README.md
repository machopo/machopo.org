# machopo.org

Static website and continuous metrics hub for [Machopo](https://github.com/machopo/machopo) — a WebAssembly browser engine with a modular DOM supporting both V8 for JavaScript and Wasmtime for WebAssembly.

- **`/`** (`src/pages/[...lang]/index.astro` + `public/assets/home.js`) — Project home with live summary cards, interactive architecture stack, and latest news
- **`/news/`** (`src/pages/[...lang]/news/`) — Markdown-powered engineering updates, individual post pages, and RSS feed (`/news/rss.xml`)
- **`/wpt/`** (`src/pages/[...lang]/wpt/index.astro` + `public/assets/wpt.js`) — Full upstream Web Platform Tests coverage (`All WPT` & `Enrolled`), historical SVG trend, regressions/improvements/enroll candidates, and 3-level drilldown to individual subtest assertion messages
- **`/benchmarks/`** (`src/pages/[...lang]/benchmarks/index.astro` + `public/assets/benchmarks.js`) — Hardware-isolated Speedometer 3.1 scores vs Chromium/Chrome, historical trends, interactive suite dual bars, expandable Sync/Async sub-test breakdowns, and methodology details
- **`/download/`** (`src/pages/[...lang]/download/index.astro` + `public/assets/download.js`) — Links to the newest [nightly build](https://github.com/machopo/nightly-builds) for macOS, Windows, and Linux, with its day, commit, sizes, and SHA-256 from GitHub's API when it answers

Every page is also in Traditional Chinese (`/zh-tw/`, `/zh-tw/download/`), Simplified Chinese (`/zh-cn/`), Japanese (`/ja/`), and Korean (`/ko/`). Of the WPT and Benchmarks pages, only the top is translated. The RSS feed is in English alone.

## Repository Layout

```text
machopo.org/
├── astro.config.mjs         # Static Astro build + local /data/ dev middleware
├── package.json
├── locales/                 # What the pages say: en-US, and its translations
├── scripts/l10n.ts          # Lists what isn't translated, or is out of date
├── tests/                   # Of the translations' checks, and of the built pages
├── src/
│   ├── content.config.ts    # News Markdown collection schemas
│   ├── content/news/*.md    # News posts, in English (translations: locales/*/news/)
│   ├── news.ts              # The posts of a language
│   ├── data/architecture.ts # The parts of Home's architecture stack: crates and code (words: locales/)
│   ├── l10n/                # Reads and checks locales/, which language a link leads to
│   ├── layouts/BaseLayout.astro
│   ├── components/ArchitectureStack.astro
│   ├── styles/pages.css     # Styles for Home architecture stack & News
│   └── pages/
│       ├── news/rss.xml.ts  # The feed, in English
│       └── [...lang]/       # Pages in every language
│           ├── index.astro  # public/assets/home.js fills in the newest numbers
│           ├── news/        # List and post pages
│           ├── wpt/index.astro # Thin shell wrapping public/assets/wpt.js
│           ├── benchmarks/index.astro # Thin shell wrapping public/assets/benchmarks.js
│           └── download/index.astro # Works without JS; public/assets/download.js adds the build's details
├── public/
│   ├── CNAME                # Custom domain (machopo.org)
│   ├── favicon.*, apple-touch-icon.png # Machopo's icon, from `../machopo/scripts/icon.py`
│   └── assets/              # Vanilla JS & CSS shared across all pages
├── data/                    # Lightweight history & latest summaries committed to `main`
│   ├── wpt/{history.json,latest.json,latest.md}
│   └── benchmarks/{history.json,latest.json,latest.md}
└── .github/workflows/deploy.yml
```

Heavy WPT detail artifacts (`tree.json`, `diff.json`, `dirs/**/*.json`, and `wpt-prev-status.json.gz`) are uploaded to the rolling prerelease tag `latest` rather than committed to git, keeping repository history under ~500 KB/year while providing full per-subtest drilldown on the deployed site.

## Local Development & Publishing

### Developing the website (`npm run dev`)

```bash
npm install
npm run dev
```

`astro.config.mjs` includes a dev-only middleware that serves `/data/*` from `../machopo/target/metrics/staging/data/` when present (including downloaded WPT detail shards) and falls back to this repository's `data/` directory.

To add a news post, create a Markdown file in `src/content/news/` with frontmatter (`title`, `date`, `summary`, optional `author`, `tags`, `draft`).

### Translations

What a page in every language says is in `locales/en-US/*.toml`, not in the page. Sentences are in [MessageFormat 2](https://messageformat.unicode.org/), as in Machopo itself; `{#code}…{/code}`, `{#strong}…{/strong}`, and named links are all the markup there is.

- **To change the English**, change `locales/en-US/`. The four translations of that sentence are then out of date, and the pages show it in English until they are done again. If they are still right (it was a typo), say so: `npm run l10n -- accept ja download.one-text`, for each language.
- **To translate a sentence**, write it in `locales/<language>/` under the same name, then `npm run l10n -- accept <language> <file>.<name>`. Without names it accepts the ones that never were. That records which English it is a translation of, in the file's `[of]`: don't write there by hand.
- **To translate a news post**, write `locales/<language>/news/<post>.md`, with the English file's name, then `npm run l10n -- accept <language> news/<post>`. Its front matter has a `title` and a `summary`; the date, the author, and the tags are the English post's, and `of` is written by that command. Links to this site's pages lead to that language's (`/ja/wpt/`). Until there is a translation, the lists of that language have the post in English.
- A post is compared as a whole. When the English one changes, its translations stay, with a line at the top that leads to the English; accept them again once they are right.
- `npm run l10n` lists what is shown in English or is out of date, and why. So does the build, which that doesn't stop. What does stop it is a translation that can't be right: its syntax, a sentence or a value the English doesn't have, other links or `{#code}` than the English has.
- A sentence that a script fills in is in a `data-*` attribute of the page: `t.template("wpt-detail", "pass", …)` makes it, `MachopoSite.fillText` fills it in. Scripts have no words of their own there.
- `npm test` checks the pages in `dist/`, so `npm run build` first. Deploying does both.

A new language is a line in `src/l10n/languages.ts` and a folder in `locales/`; the dev server's redirects in `astro.config.mjs` name them too.

### Testing a static production build with `metrics.py serve`

From the sibling `../machopo` checkout:

```bash
npm --prefix ../machopo.org run build
python3 scripts/metrics.py serve --site ../machopo.org/dist --host 127.0.0.1 --port 8080

# Publish lightweight JSON to `main` and upload WPT details to the rolling `latest` Release
python3 scripts/metrics.py publish --site-repo ../machopo.org
```

`publish` refuses to run on a dirty working tree or non-`main` branch, runs `git pull --rebase` before merging `data/`, stages only `data/` (never touching edits in `src/` or `public/`), and uploads the `latest` Release before pushing `main` so GitHub Actions always deploys the matching WPT shard tarball.

## GitHub Pages & Custom Domain (`machopo.org`) Setup

1. In GitHub repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
2. At your DNS provider for `machopo.org`, configure the GitHub Pages apex records:
   - **A records** for `@` (`machopo.org`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **AAAA records** for `@` (optional IPv6):
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - **CNAME record** for `www` (optional): `machopo.github.io`
3. Once DNS propagates and the first `deploy.yml` run finishes, enable **Enforce HTTPS** in **Settings → Pages**.

## Automated Scheduling on Steam Machine (SteamOS + Distrobox)

Running full WPT (~2 hours on AMD Zen 4 + RDNA3 Vulkan at `--processes 20`) and Speedometer 3.1 (~2 minutes) uses two separate `systemd --user` timers staggered apart so they never contend for CPU, GPU, or RAM.

### One-time machine prerequisites

1. Keep the `machopo-dev` Ubuntu 24.04 Distrobox container ready with Rust, build dependencies, and `gh auth login` completed inside `machopo-dev`.
2. Disable automatic system suspend in SteamOS Desktop Power Management (screen blanking / DPMS is fine — both WPT and Speedometer run headless).
3. Enable systemd user lingering so timers run without an active desktop login:
   ```bash
   sudo loginctl enable-linger deck
   ```

### Timer 1: Full WPT Sweep + Publish (`02:00` daily)

`~/.config/systemd/user/machopo-wpt-full.service`:

```ini
[Unit]
Description=machopo full WPT coverage sweep and publish
After=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/bin/systemd-inhibit --what=sleep --who=machopo-wpt --why="Full WPT coverage sweep" \
  /usr/bin/distrobox enter machopo-dev -- bash -lc '\
    set -euo pipefail; \
    source "$HOME/.cargo/env"; \
    cd "$HOME/Desktop/machopo"; \
    git fetch origin && git checkout main && git pull --ff-only; \
    python3 scripts/metrics.py wpt-full \
      --processes 20 \
      --machine steam-machine \
      --history "$HOME/Desktop/machopo.org/data/wpt/history.json"; \
    python3 scripts/metrics.py publish --site-repo "$HOME/Desktop/machopo.org"'
```

`~/.config/systemd/user/machopo-wpt-full.timer`:

```ini
[Unit]
Description=Daily full WPT coverage sweep for machopo.org

[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true
RandomizedDelaySec=5m

[Install]
WantedBy=timers.target
```

### Timer 2: Speedometer 3.1 + Publish (`05:30` daily)

`~/.config/systemd/user/machopo-speedometer.service`:

```ini
[Unit]
Description=machopo Speedometer 3.1 measurement and publish
After=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/bin/systemd-inhibit --what=sleep --who=machopo-bench --why="Speedometer 3.1 benchmark" \
  /usr/bin/distrobox enter machopo-dev -- bash -lc '\
    set -euo pipefail; \
    source "$HOME/.cargo/env"; \
    cd "$HOME/Desktop/machopo"; \
    git fetch origin && git checkout main && git pull --ff-only; \
    python3 scripts/bench.py speedometer; \
    python3 scripts/metrics.py bench-export \
      --machine steam-machine \
      --machine-label "Steam Machine (SteamOS)" \
      --history "$HOME/Desktop/machopo.org/data/benchmarks/history.json" \
      --latest "$HOME/Desktop/machopo.org/data/benchmarks/latest.json"; \
    python3 scripts/metrics.py publish --site-repo "$HOME/Desktop/machopo.org" --skip-release'
```

`~/.config/systemd/user/machopo-speedometer.timer`:

```ini
[Unit]
Description=Daily Speedometer 3.1 run for machopo.org

[Timer]
OnCalendar=*-*-* 05:30:00
Persistent=true

[Install]
WantedBy=timers.target
```

### Enable & Monitor

```bash
systemctl --user daemon-reload
systemctl --user enable --now machopo-wpt-full.timer machopo-speedometer.timer
systemctl --user list-timers 'machopo-*'

# Inspect logs
journalctl --user -u machopo-wpt-full.service -n 100 --no-pager
journalctl --user -u machopo-speedometer.service -n 100 --no-pager

# Resume an interrupted WPT sweep without redoing completed chunks
distrobox enter machopo-dev -- bash -lc 'source "$HOME/.cargo/env" && cd "$HOME/Desktop/machopo" && python3 scripts/metrics.py wpt-full --resume --processes 20 --machine steam-machine'
```

# machopo.org

Static website and continuous metrics hub for [Machopo](https://github.com/machopo/machopo) — a WebAssembly browser engine with a modular DOM supporting both V8 for JavaScript and Wasmtime for WebAssembly.

- **`/`** (`site/index.html`) — Project home with live summary cards
- **`/wpt/`** (`site/wpt/index.html`) — Full upstream Web Platform Tests coverage (`All WPT` & `Enrolled`), historical SVG trend, regressions/improvements/enroll candidates, and 3-level drilldown to individual subtest assertion messages
- **`/benchmarks/`** (`site/benchmarks/index.html`) — Hardware-isolated Speedometer 3.1 scores vs Chrome for Testing, historical trends, interactive suite dual bars, expandable Sync/Async sub-test breakdowns, and methodology details

## Repository Layout

```text
machopo.org/
├── site/                    # Zero-build static frontend (HTML, CSS, vanilla JS, native SVG)
│   ├── CNAME                # Custom domain (machopo.org)
│   ├── index.html
│   ├── wpt/index.html
│   ├── benchmarks/index.html
│   └── assets/
├── data/                    # Lightweight history & latest summaries committed to `main`
│   ├── wpt/{history.json,latest.json,latest.md}
│   └── benchmarks/{history.json,latest.json,latest.md}
└── .github/workflows/deploy.yml
```

Heavy WPT detail artifacts (`tree.json`, `diff.json`, `dirs/**/*.json`, and `wpt-prev-status.json.gz`) are uploaded to the rolling prerelease tag `latest` rather than committed to git, keeping repository history under ~500 KB/year while providing full per-subtest drilldown on the deployed site.

## Local Preview & Publishing

From the sibling `../machopo` checkout:

```bash
# Preview `site/` overlaid with local `target/metrics/staging/data/`
python3 scripts/metrics.py serve --site-repo ../machopo.org --host 127.0.0.1 --port 8080

# Publish lightweight JSON to `main` and upload WPT details to the rolling `latest` Release
python3 scripts/metrics.py publish --site-repo ../machopo.org
```

`publish` refuses to run on a dirty working tree or non-`main` branch, runs `git pull --rebase` before merging `data/`, stages only `data/` (never touching edits in `site/`), and uploads the `latest` Release before pushing `main` so GitHub Actions always deploys the matching WPT shard tarball.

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

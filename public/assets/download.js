/* Download page for machopo.org: puts the visitor's platform first, and says
 * which build the links lead to. Without it, or without GitHub's API, the page
 * and its links are the same. */
(function () {
  "use strict";

  const LATEST = "https://api.github.com/repos/machopo/nightly-builds/releases/latest";
  const COMMIT = "https://github.com/machopo/machopo/commit/";

  function visitorPlatform() {
    const agent = navigator.userAgent;
    // Neither a phone nor an iPad, which says it is a Mac, runs any of them.
    if (/Android|iPhone|iPad|CrOS/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return "";
    if (/Windows/.test(agent)) return "windows";
    if (/Macintosh/.test(agent)) return "macos";
    if (/Linux/.test(agent)) return "linux";
    return "";
  }

  function showPlatform() {
    const card = document.querySelector(`.download-card[data-platform="${visitorPlatform()}"]`);
    if (!card) return;
    card.parentElement.prepend(card);
    card.querySelector(".download-btn").classList.add("btn-primary");
  }

  async function showBuild() {
    const { ok, data } = await window.MachopoSite.fetchJson(LATEST);
    if (!ok) return;
    const named = /^Nightly (\d{4}-\d{2}-\d{2}) \(([0-9a-f]{8})\)$/.exec(data.name);
    if (named) {
      const build = document.getElementById("download-build");
      const commit = document.createElement("a");
      commit.href = COMMIT + named[2];
      commit.textContent = named[2];
      build.append(`${named[1]} · `, commit);
      build.hidden = false;
    }
    for (const card of document.querySelectorAll(".download-card")) {
      const asset = (data.assets || []).find((asset) => asset.name === card.dataset.file);
      const digest = asset && /^sha256:([0-9a-f]{64})$/.exec(asset.digest);
      if (!digest) continue;
      const file = card.querySelector(".download-file");
      file.textContent = `${(asset.size / 1e6).toFixed(1)} MB · SHA-256 ${digest[1]}`;
      file.hidden = false;
    }
  }

  showPlatform();
  showBuild();
})();

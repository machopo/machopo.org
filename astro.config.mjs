import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

const ROOT = path.dirname(fileURLToPath(import.meta.url));

const CONTENT_TYPES = {
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".gz": "application/gzip",
  ".xml": "application/xml; charset=utf-8",
};

/**
 * Serves `/data/*` during `astro dev` from local staging (with full WPT detail
 * shards if present) falling back to this repo's `data/` directory.
 */
function machopoLocalDataPlugin() {
  const roots = [
    process.env.MACHOPO_DATA_DIR ? path.resolve(process.env.MACHOPO_DATA_DIR) : null,
    path.resolve(ROOT, "../machopo/target/metrics/staging/data"),
    path.resolve(ROOT, "data"),
  ].filter((p) => p !== null);

  return {
    name: "machopo-local-data",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== "GET" && req.method !== "HEAD")) {
          return next();
        }
        const parsed = new URL(req.url, "http://127.0.0.1");
        const pathname = decodeURIComponent(parsed.pathname);

        // Redirect directory routes without trailing slash so relative `../data/`
        // and `../assets/` paths match GitHub Pages behavior.
        if (pathname === "/wpt" || pathname === "/benchmarks" || pathname === "/news" || pathname === "/download") {
          res.statusCode = 302;
          res.setHeader("Location", `${pathname}/${parsed.search}`);
          res.end();
          return;
        }

        if (!pathname.startsWith("/data/")) {
          return next();
        }
        if (pathname.includes("\0") || pathname.includes("\\")) {
          res.statusCode = 404;
          res.end("404 Not Found\n");
          return;
        }

        const rel = pathname.slice("/data/".length);
        if (!rel || rel.endsWith("/")) {
          res.statusCode = 404;
          res.end("404 Not Found\n");
          return;
        }

        for (const base of roots) {
          const resolvedBase = path.resolve(base);
          const candidate = path.resolve(resolvedBase, rel);
          if (
            candidate !== resolvedBase &&
            candidate.startsWith(resolvedBase + path.sep) &&
            fs.existsSync(candidate) &&
            fs.statSync(candidate).isFile()
          ) {
            const ext = path.extname(candidate).toLowerCase();
            res.statusCode = 200;
            res.setHeader("Content-Type", CONTENT_TYPES[ext] || "application/octet-stream");
            res.setHeader("Cache-Control", "no-store");
            if (req.method === "HEAD") {
              res.end();
            } else {
              fs.createReadStream(candidate).pipe(res);
            }
            return;
          }
        }

        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end("404 Not Found\n");
      });
    },
  };
}

export default defineConfig({
  site: "https://machopo.org",
  output: "static",
  build: {
    format: "directory",
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [machopoLocalDataPlugin()],
  },
});

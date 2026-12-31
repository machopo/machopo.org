/** The pages as they were built: `npm run build` first. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { before, test } from "node:test";
import vm from "node:vm";
import { Catalog, type Files } from "../src/l10n/catalog.ts";
import { ENGLISH, LANGUAGES, type Language } from "../src/l10n/languages.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const SITE = "https://machopo.org/";
/** Where relative links are tried: at the root, one `../` too many is lost. */
const FOLDER = "https://example.com/some/folder/";

interface Element {
  name: string;
  attributes: Map<string, string>;
}

interface Page {
  /** `zh-tw/download/`. */
  address: string;
  elements: Element[];
  /** What is read, and where: the elements a text is in, the outermost first. */
  texts: { text: string; within: Element[] }[];
}

const VOID = new Set(["meta", "link", "img", "br", "hr", "input"]);

/** Enough of a parser for what Astro writes. */
function parsePage(address: string, html: string): Page {
  const page: Page = { address, elements: [], texts: [] };
  const within: Element[] = [];
  const token = /<!--[^]*?-->|<!doctype[^>]*>|<(script|style)\b([^>]*)>[^]*?<\/\1>|<(\/?)([a-z][\w-]*)((?:"[^"]*"|[^>"])*)>|([^<]+)/gi;
  for (const [, raw, rawAttributes, close, name, attributes, text] of html.matchAll(token)) {
    if (text !== undefined) {
      if (text.trim()) page.texts.push({ text: decode(text).replace(/\s+/g, " ").trim(), within: [...within] });
    } else if (close) {
      while (within.length > 0 && within.pop()!.name !== name) {}
    } else if (raw ?? name) {
      const element = { name: (raw ?? name)!, attributes: parseAttributes(rawAttributes ?? attributes ?? "") };
      page.elements.push(element);
      if (!raw && !VOID.has(element.name) && !attributes?.endsWith("/")) within.push(element);
    }
  }
  return page;
}

function parseAttributes(text: string): Map<string, string> {
  const found = text.matchAll(/([^\s="/]+)(?:="([^"]*)")?/g);
  return new Map([...found].map(([, name, value]) => [name!, decode(value ?? "")]));
}

function decode(text: string): string {
  const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"' };
  return text.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, decimal, hex, name) =>
    name ? (named[name] ?? all) : String.fromCodePoint(decimal ? Number(decimal) : parseInt(hex, 16)),
  );
}

const pages = new Map<string, Page>();

before(() => {
  assert.ok(fs.existsSync(DIST), "no dist/: `npm run build` makes it");
  for (const file of fs.readdirSync(DIST, { recursive: true, encoding: "utf8" })) {
    if (path.basename(file) !== "index.html") continue;
    const address = file.replaceAll("\\", "/").slice(0, -"index.html".length);
    pages.set(address, parsePage(address, fs.readFileSync(path.join(DIST, file), "utf8")));
  }
});

function languageOf(page: Page): Language {
  return LANGUAGES.find(({ prefix }) => prefix && page.address.startsWith(prefix)) ?? ENGLISH;
}

/** Where `link` leads, if to somewhere in the site. */
function addressOf(page: Page, link: string): string | undefined {
  const { href } = new URL(link, (link.startsWith("/") ? SITE : FOLDER) + page.address);
  const root = [FOLDER, SITE].find((root) => href.startsWith(root));
  assert.ok(root || !href.startsWith(new URL(FOLDER).origin), `${page.address} links out of the site: ${link}`);
  return root && decodeURIComponent(href.slice(root.length)).replace(/[?#].*/, "");
}

function attribute(page: Page, name: string, where: (element: Element) => boolean): string[] {
  return page.elements.filter(where).flatMap((element) => element.attributes.get(name) ?? []);
}

/** What is published beside the pages (`deploy.yml`), not all of it kept here. */
function isData(address: string): boolean {
  return /^data\/(wpt|benchmarks)\/[\w-]+\.(json|md)$/.test(address);
}

test("each language has its home page and download page", () => {
  for (const { prefix } of LANGUAGES) {
    for (const own of ["", "download/"]) assert.ok(pages.has(prefix + own), prefix + own);
  }
});

test("every link of the site's leads somewhere", () => {
  for (const page of pages.values()) {
    const links = [...attribute(page, "href", () => true), ...attribute(page, "src", () => true)];
    assert.ok(links.length > 0);
    for (const link of links) {
      const address = addressOf(page, link);
      if (address === undefined) continue;
      const there = address === "" || address.endsWith("/") ? pages.has(address) : fs.existsSync(path.join(DIST, address));
      assert.ok(there || isData(address), `${page.address || "the home page"} links to ${link}`);
    }
  }
});

test("a page's links stay in its language where they can", () => {
  for (const page of pages.values()) {
    const { prefix } = languageOf(page);
    // The list of languages is there to leave it by.
    const links = attribute(page, "href", (element) => element.name === "a" && !element.attributes.has("hreflang"));
    for (const link of links) {
      const address = addressOf(page, link);
      if (address === undefined) continue;
      assert.ok(address.startsWith(prefix) || !pages.has(prefix + address), `${page.address} links to ${link}`);
    }
  }
});

test("a page says its language, and each of its languages says the others", () => {
  for (const page of pages.values()) {
    const language = languageOf(page);
    const tag = language === ENGLISH ? "en" : language.tag;
    assert.deepEqual(attribute(page, "lang", ({ name }) => name === "html"), [tag], page.address);

    const alternates = page.elements.filter(({ name, attributes }) => name === "link" && attributes.has("hreflang"));
    const found = alternates.map(({ attributes }) => [attributes.get("hreflang"), attributes.get("href")]);
    const own = page.address.slice(language.prefix.length);
    const inAll = LANGUAGES.filter(({ prefix }) => pages.has(prefix + own));
    const expected = inAll.map(({ hreflang, prefix }) => [hreflang, SITE + prefix + own]);
    assert.deepEqual(found, inAll.length > 1 ? [...expected, ["x-default", SITE + own]] : [], page.address);
  }
});

test("the list of languages leads to the same page in each", () => {
  for (const page of pages.values()) {
    const own = page.address.slice(languageOf(page).prefix.length);
    const links = page.elements.filter(({ name, attributes }) => name === "a" && attributes.has("hreflang"));
    const found = links.map(({ attributes }) => addressOf(page, attributes.get("href")!));
    const expected = LANGUAGES.map(({ prefix }) => prefix + own).filter((address) => pages.has(address));
    assert.deepEqual(found, expected.length > 1 ? expected : [], page.address);
    // Whose button opens it, script or not.
    const opens = attribute(page, "popovertarget", ({ name }) => name === "button");
    const lists = attribute(page, "id", ({ name, attributes }) => name === "ul" && attributes.has("popover"));
    assert.deepEqual(opens, lists, page.address);
    assert.equal(lists.length, found.length > 0 ? 1 : 0, page.address);
    const current = links.filter(({ attributes }) => attributes.has("aria-current"));
    assert.deepEqual(current.map(({ attributes }) => attributes.get("lang")), found.length > 0 ? [languageOf(page).tag] : []);
  }
});

test("no English is left in a translated page but what isn't translated yet", () => {
  const catalog = readCatalog();
  const words = /[A-Za-z][a-z']+[,.:]? [A-Za-z][a-z']+/;
  for (const page of pages.values()) {
    const language = languageOf(page);
    if (language === ENGLISH) continue;
    // What it says for each English sentence, where that is text alone.
    const said = new Map<string, string>();
    for (const id of catalog.ids()) {
      try {
        said.set(catalog.text(ENGLISH.tag, id).text, catalog.text(language.tag, id).text);
      } catch {} // Has markup or values.
    }
    const english = pages.get(page.address.slice(language.prefix.length))!;
    const inEnglish = new Set(readOf(english));
    for (const text of readOf(page)) {
      // Not in the translations, if it isn't in `said`: wrong as well, but for names.
      const left = said.has(text) ? said.get(text) !== text : inEnglish.has(text) && words.test(text);
      assert.ok(!left, `${page.address}: ${text}`);
    }
  }
});

test("each sentence of the home page is on it, in the page's language", () => {
  const catalog = readCatalog();
  // Those of a script are there with the names of what it fills in: `{pass}`.
  const english = fs.readFileSync(path.join(ROOT, "locales", ENGLISH.tag, "home.toml"), "utf8");
  const names = Object.fromEntries([...english.matchAll(/\$(\w+)/g)].map(([, name]) => [name, `{${name}}`]));
  for (const { prefix, tag } of LANGUAGES) {
    const read = new Set(readOf(pages.get(prefix)!));
    for (const id of catalog.ids()) {
      if (!/^(home|architecture)\./.test(id)) continue;
      const { text } = catalog.text(tag, id, names);
      assert.ok(read.has(text), `${prefix || "the home page"} doesn't say ${id}: ${text}`);
    }
  }
});

/** All that is read of a page, but code and what says it is English. */
function readOf(page: Page): string[] {
  const texts = page.texts.filter(
    ({ within }) => !within.some(({ name, attributes }) => name === "code" || attributes.get("lang") === ENGLISH.tag),
  );
  return [...texts.map(({ text }) => text), ...attributeTexts(page)];
}

/** What is read of a page but isn't its text. */
function attributeTexts(page: Page): string[] {
  const descriptions = attribute(page, "content", ({ attributes }) => attributes.get("name") === "description");
  const labels = page.elements
    .filter(({ name }) => name !== "link")
    .flatMap(({ attributes }) => [...attributes])
    .filter(([name]) => ["aria-label", "title", "alt"].includes(name) || name.startsWith("data-"))
    .map(([, value]) => value);
  return [...descriptions, ...labels];
}

function readCatalog(): Catalog {
  const files: Files = {};
  for (const file of fs.readdirSync(path.join(ROOT, "locales"), { recursive: true, encoding: "utf8" })) {
    if (!file.endsWith(".toml")) continue;
    const text = fs.readFileSync(path.join(ROOT, "locales", file), "utf8");
    (files[path.dirname(file)] ??= {})[path.basename(file, ".toml")] = text;
  }
  return new Catalog(files);
}

const WPT = {
  run: {
    all: { subtests: { pass: 1234567, total: 2000000 }, files: { pass: 34567, fail: 1, total: 60000 } },
    enrolled: { subtests: { pass: 987, total: 1000 } },
    timestamp: "2026-12-30T17:00:00Z",
    machopo_rev: "0123456789",
  },
};

function speedometer(entry: object) {
  const run = { score_machopo: 30, valid_suites: 19, total_suites: 20, timestamp: "2026-12-30T17:00:00Z" };
  return { default_machine: "m", by_machine: { m: { ...run, ...entry } }, machines: { m: { label: "Box" } } };
}

/** What the home page at `address` says once its scripts have `data`. */
async function homeWith(address: string, data: Record<string, unknown>): Promise<Record<string, string>> {
  const elements = new Map(
    pages.get(address)!.elements.map(({ attributes }) => {
      const camel = (name: string) => name.slice("data-".length).replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
      const own = [...attributes].filter(([name]) => name.startsWith("data-"));
      const dataset = Object.fromEntries(own.map(([name, value]) => [camel(name), value]));
      return [attributes.get("id"), { dataset, textContent: "", innerHTML: "" }];
    }),
  );
  const fetched: string[] = [];
  const context: Record<string, unknown> = {
    URL,
    document: {
      readyState: "complete",
      documentElement: { getAttribute: () => null, setAttribute() {} },
      querySelectorAll: () => [],
      getElementById: (id: string) => elements.get(id),
      currentScript: { src: `${SITE}assets/app.js` },
    },
    fetch: async (url: string) => {
      fetched.push(url);
      const json = data[url.slice(`${SITE}data/`.length)];
      return { ok: json !== undefined, status: json === undefined ? 404 : 200, json: async () => json };
    },
  };
  context.window = context;
  vm.createContext(context);
  for (const script of ["app.js", "home.js"]) {
    vm.runInContext(fs.readFileSync(path.join(DIST, "assets", script), "utf8"), context);
  }
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(fetched, [`${SITE}data/wpt/latest.json`, `${SITE}data/benchmarks/latest.json`]);
  const ids = ["wpt-pct", "wpt-detail", "wpt-meta", "bench-score", "bench-detail", "bench-extra", "bench-meta"];
  return Object.fromEntries(ids.map((id) => [id, elements.get(`home-${id}`)!.textContent]));
}

test("the home page's numbers are put in its sentences", async () => {
  const files = (entry: object) => ({ "wpt/latest.json": WPT, "benchmarks/latest.json": speedometer(entry) });
  const slower = files({ score_chrome: 40, ratio_geomean: 1.25, peak_memory_mib: 512, chrome_version: "159" });
  assert.deepEqual(await homeWith("", slower), {
    "wpt-pct": "61.7%",
    "wpt-detail": "1,234,567 / 2,000,000 subtests · 34,567 / 60,000 files (Enrolled 98.7%)",
    "wpt-meta": "2026-12-30 · 01234567",
    "bench-score": "30.00",
    "bench-detail": "vs Chrome 40.00 (0.80×) · 19/20 valid suites",
    "bench-extra": "Box · Chrome 159 · Peak RAM: 512.0 MiB",
    "bench-meta": "2026-12-30 · unknown",
  });
  const faster = await homeWith("", files({ score_chrome: 20, ratio_geomean: 0.8 }));
  assert.equal(faster["bench-detail"], "vs Chrome 20.00 (1.25× faster) · 19/20 valid suites");
  const alone = await homeWith("", files({}));
  assert.equal(alone["bench-detail"], "speed — · 19/20 valid suites");

  for (const { prefix } of LANGUAGES.slice(1)) {
    for (const data of [slower, files({ score_chrome: 20, ratio_geomean: 0.8 }), files({})]) {
      const said = await homeWith(prefix, data);
      const english = await homeWith("", data);
      for (const [id, text] of Object.entries(said)) {
        // The same numbers, in other words.
        const numbers = (text: string) => text.match(/\d[\d,.]*/g)?.sort();
        assert.deepEqual(numbers(text), numbers(english[id]!), `${prefix} ${id}: ${text}`);
        assert.doesNotMatch(text, /[{}]|undefined|null/, `${prefix} ${id}: ${text}`);
      }
      assert.notEqual(said["wpt-detail"], english["wpt-detail"]);
      assert.notEqual(said["bench-detail"], english["bench-detail"]);
    }
  }
});

test("without them it says there are none", async () => {
  const none = { "wpt-pct": "No data", "wpt-meta": "HTTP 404", "bench-score": "No data", "bench-extra": "" };
  assert.deepEqual(await homeWith("", {}), {
    ...none,
    "wpt-detail": "No published WPT sweep yet.",
    "bench-detail": "No published Speedometer data yet.",
    "bench-meta": "HTTP 404",
  });
  const noRun = await homeWith("", { "wpt/latest.json": {}, "benchmarks/latest.json": { by_machine: {} } });
  assert.deepEqual([noRun["wpt-meta"], noRun["bench-score"]], ["unavailable", "No data"]);
  assert.equal(noRun["bench-detail"], "No Speedometer runs exported yet.");
  for (const { prefix } of LANGUAGES.slice(1)) {
    const said = await homeWith(prefix, {});
    for (const id of ["wpt-pct", "wpt-detail", "bench-score", "bench-detail"]) {
      assert.ok(said[id] && !/No |undefined/.test(said[id]), `${prefix} ${id}: ${said[id]}`);
    }
    const without = await homeWith(prefix, { "wpt/latest.json": {} });
    assert.doesNotMatch(without["wpt-meta"]!, /unavailable|undefined/, prefix);
  }
});

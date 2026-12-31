/** The pages as they were built: `npm run build` first. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { before, test } from "node:test";
import vm from "node:vm";
import { Catalog, type Files } from "../src/l10n/catalog.ts";
import { ENGLISH, LANGUAGES } from "../src/l10n/languages.ts";
import {
  type Page,
  ENGLISH_INSIDE,
  ROOT,
  SITE,
  addressOf,
  attribute,
  languageOf,
  languageWithin,
  readOf,
  readPages,
} from "./pages.ts";

const DIST = path.join(ROOT, "dist");
let pages: Map<string, Page>;

before(() => {
  assert.ok(fs.existsSync(DIST), "no dist/: `npm run build` makes it");
  pages = readPages(DIST);
});

/** What is published beside the pages (`deploy.yml`), not all of it kept here. */
function isData(address: string): boolean {
  return /^data\/(wpt|benchmarks)\/[\w-]+\.(json|md)$/.test(address);
}

test("each page is in every language, and a post in those it is translated into", () => {
  const english = [...pages.values()].filter((page) => languageOf(page) === ENGLISH);
  assert.ok(english.length >= 6);
  for (const { address } of english) {
    const post = address.match(/^news\/(.+)\/$/)?.[1];
    for (const { prefix, tag } of LANGUAGES) {
      const there = !post || !prefix || fs.existsSync(path.join(ROOT, "locales", tag, "news", `${post}.md`));
      assert.equal(pages.has(prefix + address), there, prefix + address);
    }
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
    // The others of those are English pages with another top.
    const alone = ENGLISH_INSIDE.includes(own);
    const canonical = attribute(page, "href", ({ attributes }) => attributes.get("rel") === "canonical");
    assert.deepEqual(canonical, alone && language !== ENGLISH ? [SITE + own] : [], page.address);
    const inAll = alone ? [] : LANGUAGES.filter(({ prefix }) => pages.has(prefix + own));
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
  const names = /Web Platform Tests|Component Model/g;
  const authors = new Set(
    [...pages.values()].flatMap(({ texts }) =>
      texts.filter(({ within }) => within.at(-1)!.attributes.get("class") === "article-author").map(({ text }) => text),
    ),
  );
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
      const left = said.has(text) ? said.get(text) !== text : inEnglish.has(text) && !authors.has(text) && words.test(text.replace(names, ""));
      assert.ok(!left, `${page.address}: ${text}`);
    }
  }
});

test("each sentence is on its page, in the page's language", () => {
  const catalog = readCatalog();
  // Those of a script are there with the names of what it fills in: `{pass}`.
  const english = fs.readFileSync(path.join(ROOT, "locales", ENGLISH.tag, "home.toml"), "utf8");
  const names = Object.fromEntries([...english.matchAll(/\$(\w+)/g)].map(([, name]) => [name, `{${name}}`]));
  const post = "news/2026-12-26-machopo/";
  const placed = (id: string): string[] => {
    if (/^(home|architecture)\./.test(id)) return [""];
    if (id === "site.english-inside") return ENGLISH_INSIDE;
    if (/^news\.(title|description|heading|subtitle|feed)$/.test(id)) return ["news/"];
    return id === "news.back" ? [post] : [];
  };
  for (const language of LANGUAGES) {
    const { prefix, tag } = language;
    for (const id of catalog.ids()) {
      if (id === "site.english-inside" && language === ENGLISH) continue;
      for (const own of placed(id)) {
        const { text } = catalog.text(tag, id, names);
        assert.ok(readOf(pages.get(prefix + own)!).includes(text), `${prefix}${own} doesn't say ${id}: ${text}`);
      }
    }
  }
});

test("inside a page that is in English alone, all but the note says so", () => {
  const catalog = readCatalog();
  for (const own of ENGLISH_INSIDE) {
    const texts = (page: Page) => page.texts.filter(({ within }) => within.some(({ name }) => name === "main"));
    const english = texts(pages.get(own)!).map(({ text }) => text);
    for (const { prefix, tag } of LANGUAGES.slice(1)) {
      const [note, ...others] = texts(pages.get(prefix + own)!);
      assert.equal(languageWithin(note!.within), tag);
      assert.deepEqual(others.map(({ text }) => text), english);
      for (const { text, within } of others) assert.equal(languageWithin(within), ENGLISH.tag, text);
      // Its script writes there too.
      const page = pages.get(prefix + own)!;
      const foot = page.elements.find(({ attributes }) => attributes.get("id")?.endsWith("-footer-meta"))!;
      assert.equal(languageWithin(foot.within), ENGLISH.tag);
      const title = page.texts.find(({ within }) => within.at(-1)!.name === "title")!;
      assert.equal(title.text, `${catalog.text(tag, `site.${own.slice(0, -1)}`).text} — machopo.org`);
    }
  }
});

test("a translated post has what the English one has, but for its words", () => {
  const inside = (page: Page) =>
    page.elements.filter(({ within }) => within.slice(0, -1).some(({ attributes }) => attributes.get("class") === "prose"));
  // The addresses are the English ones; the ids are made of the words.
  const shape = (page: Page) =>
    inside(page).map(({ name, attributes }) => {
      const kept = [...attributes].filter(([name]) => !["id", "alt", "aria-label"].includes(name));
      const { prefix } = languageOf(page);
      return [name, ...kept.map(([name, value]) => `${name}=${name === "href" ? value.replace(`/${prefix}`, "/") : value}`)];
    });
  const posts = [...pages.values()].filter(({ address }) => /^news\/./.test(address));
  assert.ok(posts.length > 0);
  for (const english of posts) {
    for (const { prefix, tag } of LANGUAGES.slice(1)) {
      const page = pages.get(prefix + english.address);
      if (!page) continue;
      assert.deepEqual(shape(page), shape(english), page.address);
      const date = (page: Page) => page.texts.find(({ within }) => within.at(-1)!.name === "time")!.text;
      const day = attribute(page, "datetime", () => true)[0]!;
      const long = { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" } as const;
      assert.equal(date(page), new Date(day).toLocaleDateString(tag, long));
    }
  }
});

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

test("the scripts of a page find the data, whatever its language", async () => {
  for (const [own, script] of [["wpt/", "wpt.js"], ["benchmarks/", "benchmarks.js"]] as const) {
    for (const { prefix } of LANGUAGES) {
      const page = pages.get(prefix + own)!;
      // As the page says: its scripts, from its address.
      const sources = attribute(page, "src", ({ name }) => name === "script").map((source) => addressOf(page, source)!);
      assert.deepEqual(sources, ["assets/app.js", "assets/charts.js", `assets/${script}`]);
      const fetched = await fetchedBy(sources, SITE + prefix + own);
      assert.deepEqual(fetched, ["latest", "history"].map((file) => `${SITE}data/${own}${file}.json`));
    }
  }
});

/** What `scripts` ask for on the page at `address`, where nothing answers. */
async function fetchedBy(scripts: string[], address: string): Promise<string[]> {
  const fetched: string[] = [];
  const document: Record<string, unknown> = {
    readyState: "complete",
    documentElement: { getAttribute: () => null, setAttribute() {} },
    querySelectorAll: () => [],
    getElementById: () => ({ innerHTML: "", textContent: "" }),
  };
  const context: Record<string, unknown> = {
    URL,
    URLSearchParams,
    document,
    location: new URL(address),
    addEventListener() {},
    fetch: async (url: string) => {
      fetched.push(new URL(url, address).href);
      return { ok: false, status: 404 };
    },
  };
  context.window = context;
  vm.createContext(context);
  for (const script of scripts) {
    document.currentScript = { src: SITE + script };
    vm.runInContext(fs.readFileSync(path.join(DIST, script), "utf8"), context);
  }
  await new Promise((resolve) => setImmediate(resolve));
  return fetched;
}

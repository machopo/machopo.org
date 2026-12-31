/** The pages as they were built: `npm run build` first. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { before, test } from "node:test";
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

test("each language has its download page", () => {
  for (const { prefix } of LANGUAGES) assert.ok(pages.has(`${prefix}download/`), prefix);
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
  const labels = ["aria-label", "title", "alt", "data-to-light", "data-to-dark"].flatMap((name) =>
    attribute(page, name, ({ name }) => name !== "link"),
  );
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

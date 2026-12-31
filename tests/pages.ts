/** What the tests of built pages share. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ENGLISH, LANGUAGES, type Language } from "../src/l10n/languages.ts";

export const ROOT = path.resolve(import.meta.dirname, "..");
export const SITE = "https://machopo.org/";
/** Where relative links are tried: at the root, one `../` too many is lost. */
const FOLDER = "https://example.com/some/folder/";

export interface Element {
  name: string;
  attributes: Map<string, string>;
  /** Itself and those it is in, the outermost first. */
  within: Element[];
}

export interface Page {
  /** `zh-tw/download/`. */
  address: string;
  elements: Element[];
  /** What is read, and where: the elements a text is in, the outermost first. */
  texts: { text: string; within: Element[] }[];
}

/** The pages of which only the top and the bottom are translated. */
export const ENGLISH_INSIDE = ["wpt/", "benchmarks/"];

const VOID = new Set(["meta", "link", "img", "br", "hr", "input"]);

/** Enough of a parser for what Astro writes. */
export function parsePage(address: string, html: string): Page {
  const page: Page = { address, elements: [], texts: [] };
  const within: Element[] = [];
  const token = /<!--[^]*?-->|<!doctype[^>]*>|<(script|style)\b([^>]*)>[^]*?<\/\1>|<(\/?)([a-z][\w-]*)((?:"[^"]*"|[^>"])*)>|([^<]+)/gi;
  for (const [, raw, rawAttributes, close, name, attributes, text] of html.matchAll(token)) {
    if (text !== undefined) {
      if (text.trim()) page.texts.push({ text: decode(text).replace(/\s+/g, " ").trim(), within: [...within] });
    } else if (close) {
      while (within.length > 0 && within.pop()!.name !== name) {}
    } else if (raw ?? name) {
      const element: Element = {
        name: (raw ?? name)!,
        attributes: parseAttributes(rawAttributes ?? attributes ?? ""),
        within: [],
      };
      element.within = [...within, element];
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

export function languageOf(page: Page): Language {
  return LANGUAGES.find(({ prefix }) => prefix && page.address.startsWith(prefix)) ?? ENGLISH;
}

/** Where `link` leads, if to somewhere in the site. */
export function addressOf(page: Page, link: string): string | undefined {
  const { href } = new URL(link, (link.startsWith("/") ? SITE : FOLDER) + page.address);
  const root = [FOLDER, SITE].find((root) => href.startsWith(root));
  assert.ok(root || !href.startsWith(new URL(FOLDER).origin), `${page.address} links out of the site: ${link}`);
  return root && decodeURIComponent(href.slice(root.length)).replace(/[?#].*/, "");
}

export function attribute(page: Page, name: string, where: (element: Element) => boolean): string[] {
  return page.elements.filter(where).flatMap((element) => element.attributes.get(name) ?? []);
}

/** The pages of a built site, by their address: `zh-tw/download/`. */
export function readPages(dist: string): Map<string, Page> {
  const pages = new Map<string, Page>();
  for (const file of fs.readdirSync(dist, { recursive: true, encoding: "utf8" })) {
    if (path.basename(file) !== "index.html") continue;
    const address = file.replaceAll("\\", "/").slice(0, -"index.html".length);
    pages.set(address, parsePage(address, fs.readFileSync(path.join(dist, file), "utf8")));
  }
  return pages;
}

/** What says which language a text is in, if not the page. */
export function languageWithin(within: Element[]): string | undefined {
  return within.findLast(({ name, attributes }) => name !== "html" && attributes.has("lang"))?.attributes.get("lang");
}

/** All that is read of a page, but code and what says it is English. */
export function readOf(page: Page): string[] {
  const texts = page.texts.filter(
    ({ within }) => !within.some(({ name }) => name === "code") && languageWithin(within) !== ENGLISH.tag,
  );
  return [...texts.map(({ text }) => text), ...attributeTexts(page)];
}

/** What is read of a page but isn't its text. */
function attributeTexts(page: Page): string[] {
  const { prefix } = languageOf(page);
  const own = page.address.slice(prefix.length);
  // For search engines, which are led to the English page.
  const descriptions = prefix && ENGLISH_INSIDE.includes(own)
    ? []
    : attribute(page, "content", ({ attributes }) => attributes.get("name") === "description");
  const labels = page.elements
    .filter(({ name, within }) => name !== "link" && languageWithin(within) !== ENGLISH.tag)
    .flatMap(({ attributes }) => [...attributes])
    .filter(([name]) => ["aria-label", "title", "alt"].includes(name) || name.startsWith("data-"))
    .map(([, value]) => value);
  return [...descriptions, ...labels];
}

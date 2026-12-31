/** The translations as pages use them. */
import { Catalog, type Files, type Values } from "./catalog.ts";
import { ENGLISH, LANGUAGES, type Language } from "./languages.ts";

// One with no folder yet is all in English.
const files: Files = Object.fromEntries(LANGUAGES.map(({ tag }) => [tag, {}]));
const read = import.meta.glob<string>("../../locales/*/*.toml", { query: "?raw", import: "default", eager: true });
for (const [path, text] of Object.entries(read)) {
  const [language, file] = path.split("/").slice(-2) as [string, string];
  (files[language] ??= {})[file.replace(".toml", "")] = text;
}

const catalog = new Catalog(files);
for (const { language, id, kind } of catalog.problems) {
  console.warn(`[l10n] ${language} ${id} is ${kind}: shown in English`);
}

/** The sentences of `locales/<language>/<file>.toml`. */
export function sentences(language: Language, file: string) {
  return {
    /** For a title or an attribute. */
    text: (id: string, values?: Values) => catalog.text(language.tag, `${file}.${id}`, values).text,
    /** For `set:html`. `links` has where each thing the sentence encloses leads. */
    html: (id: string, links?: Record<string, string>, values?: Values) =>
      catalog.html(language.tag, `${file}.${id}`, links, values),
    /** For a script to fill: `{$pass}`, given in `names`, is `{pass}` in it. */
    template: (id: string, ...names: string[]) =>
      catalog.text(language.tag, `${file}.${id}`, Object.fromEntries(names.map((name) => [name, `{${name}}`]))).text,
  };
}

/** The pages that are in every language; the others are in English alone. */
const TRANSLATED = new Set(["", "download/"]);

/** The languages the page at `path` is in. */
export function languagesOf(path: string): readonly Language[] {
  return TRANSLATED.has(path) ? LANGUAGES : [ENGLISH];
}

/** Where `path` is for a reader of `language`: in English, if only there. */
export function addressFor(language: Language, path: string): string {
  return languagesOf(path).includes(language) ? language.prefix + path : path;
}

/** A link from one of the site's addresses to another, relative as all are. */
export function linkBetween(from: string, to: string): string {
  if (from === to) return "./";
  return ("../".repeat(from.split("/").length - 1) || "./") + to;
}

/** Links from the page at `path`, as it is in `language`. */
export function linksFrom(language: Language, path: string) {
  const here = language.prefix + path;
  return {
    /** To another page, in the same language if it is in it. */
    page: (to: string) => linkBetween(here, addressFor(language, to)),
    /** To a file: those are the same for every language. */
    file: (to: string) => linkBetween(here, to),
  };
}

/** `getStaticPaths` of a page under `pages/[...lang]/`: one for each language. */
export function languagePaths() {
  return LANGUAGES.map((language) => ({
    params: { lang: language.prefix.replace("/", "") || undefined },
    props: { language },
  }));
}

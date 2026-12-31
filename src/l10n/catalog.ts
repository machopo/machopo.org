/**
 * The site's sentences and their translations: read, checked and put
 * together. Nothing here knows of Astro or of files, so the pages, the command
 * (`npm run l10n`) and the tests share it.
 *
 * `locales/<language>/<file>.toml` has a table `[messages]`, whose sentences
 * are in MessageFormat 2, the same as Machopo's own (`crates/l10n`). A
 * translation's file also has `[of]`: the fingerprint of the English each
 * sentence was translated from. Once the English is another, the sentence is
 * out of date and shown in English, so nobody is told what used to be true.
 */
import { createHash } from "node:crypto";
import { MessageFormat, type Model, isMarkup, isPatternMessage, parseMessage, validate } from "messageformat";
import { parse } from "smol-toml";

/** The language the others are translated from. */
export const SOURCE = "en-US";

/** What a sentence may call. */
const FUNCTIONS = new Set(["integer", "number", "string"]);

/** Each language's files' text: `files["zh-TW"]["download"]`. */
export type Files = Record<string, Record<string, string>>;

export type Values = Record<string, string | number>;

interface Sentence {
  message: Model.Message;
  variables: Set<string>;
  /** What it encloses, sorted: `["code", "code", "release"]`. */
  markup: string[];
  /** The English, for its fingerprint. */
  text: string;
}

export interface Problem {
  language: string;
  /** `download.open-dmg`. */
  id: string;
  /** `unaccepted`: it doesn't say which English it was translated from. */
  kind: "untranslated" | "outdated" | "unaccepted";
}

export interface Shown {
  text: string;
  /** In English though the page isn't. */
  english: boolean;
}

export class Catalog {
  /** What is shown in English for now, and why. */
  readonly problems: Problem[] = [];
  readonly #sentences = new Map<string, Map<string, Sentence>>();

  /** Throws what is wrong with `files`, all of it. */
  constructor(files: Files) {
    const errors: string[] = [];
    const english = readLanguage(SOURCE, files[SOURCE] ?? {}, errors).sentences;
    this.#sentences.set(SOURCE, english);
    for (const language of Object.keys(files).filter((language) => language !== SOURCE)) {
      const { sentences, of } = readLanguage(language, files[language]!, errors);
      for (const [id, sentence] of sentences) {
        const original = english.get(id);
        if (!original) {
          errors.push(`${where(language, id)} isn't in ${SOURCE}`);
        } else if (of.get(id) !== fingerprint(original.text)) {
          // What it has or lacks is of an English there no longer is.
          this.problems.push({ language, id, kind: of.has(id) ? "outdated" : "unaccepted" });
          sentences.delete(id);
        } else {
          compare(where(language, id), sentence, original, errors);
        }
      }
      for (const id of of.keys()) {
        if (!english.has(id)) errors.push(`${where(language, id)} in [of] isn't in ${SOURCE}`);
      }
      const known = new Set(this.problems.filter((p) => p.language === language).map((p) => p.id));
      for (const id of english.keys()) {
        if (!sentences.has(id) && !known.has(id)) this.problems.push({ language, id, kind: "untranslated" });
      }
      this.#sentences.set(language, sentences);
    }
    if (errors.length > 0) throw new Error(errors.join("\n"));
  }

  /** Every sentence's, as the English has them. */
  ids(): string[] {
    return [...this.#sentences.get(SOURCE)!.keys()];
  }

  /** The sentence as text alone: a title, an attribute, what a script shows. */
  text(language: string, id: string, values: Values = {}): Shown {
    const { sentence, spoken } = this.#find(language, id);
    if (sentence.markup.length > 0) throw new Error(`\`${id}\` has markup, and text can't`);
    let text = "";
    for (const part of parts(sentence, spoken, id, values)) text += part.text;
    return { text, english: spoken !== language };
  }

  /**
   * The sentence as HTML. `links` has where each thing it encloses leads;
   * `{#code}` and `{#strong}` are the elements. The words are escaped: no
   * translation can put in an element of its own.
   */
  html(language: string, id: string, links: Record<string, string> = {}, values: Values = {}): string {
    const { sentence, spoken } = this.#find(language, id);
    const enclosed = new Set(sentence.markup);
    for (const name of Object.keys(links)) {
      if (!enclosed.has(name)) throw new Error(`\`${id}\` has no {#${name}}`);
    }
    let html = "";
    for (const part of parts(sentence, spoken, id, values)) {
      if (part.markup === undefined) {
        html += escapeHtml(part.text);
      } else if (part.markup === "code" || part.markup === "strong") {
        html += part.open ? `<${part.markup}>` : `</${part.markup}>`;
      } else if (Object.hasOwn(links, part.markup)) {
        html += part.open ? `<a href="${escapeHtml(links[part.markup]!)}">` : "</a>";
      } else {
        throw new Error(`\`${id}\` has {#${part.markup}}, and the page doesn't say where it leads`);
      }
    }
    // For the fonts, and who reads it aloud.
    return spoken === language ? html : `<span lang="${spoken}">${html}</span>`;
  }

  #find(language: string, id: string): { sentence: Sentence; spoken: string } {
    const sentences = this.#sentences.get(language);
    if (!sentences) throw new Error(`no language ${language}`);
    const translated = sentences.get(id);
    if (translated) return { sentence: translated, spoken: language };
    const sentence = this.#sentences.get(SOURCE)!.get(id);
    if (!sentence) throw new Error(`no sentence \`${id}\``);
    return { sentence, spoken: SOURCE };
  }
}

/** What tells one English sentence from another. */
export function fingerprint(english: string): string {
  return createHash("sha256").update(english).digest("hex").slice(0, 8);
}

/**
 * `file` with `[of]` saying that `ids`' translations are of the English there
 * is now; the rest of it as it was. Of sentences no longer there it says
 * nothing.
 */
export function accept(file: string, english: string, ids: readonly string[]): string {
  const { messages, of } = tables(file);
  const originals = tables(english).messages;
  for (const id of ids) {
    if (!messages.has(id)) throw new Error(`\`${id}\` isn't translated`);
    const original = originals.get(id);
    if (original === undefined) throw new Error(`\`${id}\` isn't in ${SOURCE}`);
    of.set(id, fingerprint(original));
  }
  const lines = [...messages.keys()].filter((id) => of.has(id)).map((id) => `${id} = "${of.get(id)}"\n`);
  const start = file.search(/^\[of\]$/m);
  const kept = (start < 0 ? file : file.slice(0, start)).trimEnd();
  return `${kept}\n\n[of]\n${lines.join("")}`;
}

/** A file's sentences, and what each was translated from. */
export function tables(file: string): { messages: Map<string, string>; of: Map<string, string> } {
  const { messages = {}, of = {}, ...others } = parse(file) as Record<string, unknown>;
  const unknown = Object.keys(others);
  if (unknown.length > 0) throw new Error(`has \`${unknown.join("`, `")}\` besides [messages] and [of]`);
  return { messages: strings("messages", messages), of: strings("of", of) };
}

function strings(name: string, table: unknown): Map<string, string> {
  const entries = Object.entries(table as Record<string, unknown>);
  const other = entries.find(([, value]) => typeof value !== "string");
  if (other) throw new Error(`\`${other[0]}\` in [${name}] isn't a string`);
  return new Map(entries as [string, string][]);
}

function where(language: string, id: string): string {
  const dot = id.indexOf(".");
  return `locales/${language}/${id.slice(0, dot)}.toml: \`${id.slice(dot + 1)}\``;
}

function readLanguage(language: string, files: Record<string, string>, errors: string[]) {
  const sentences = new Map<string, Sentence>();
  const of = new Map<string, string>();
  for (const [file, text] of Object.entries(files)) {
    let read;
    try {
      read = tables(text);
    } catch (error) {
      errors.push(`locales/${language}/${file}.toml: ${(error as Error).message}`);
      continue;
    }
    for (const [name, hash] of read.of) of.set(`${file}.${name}`, hash);
    for (const [name, source] of read.messages) {
      const id = `${file}.${name}`;
      try {
        sentences.set(id, readSentence(source));
      } catch (error) {
        errors.push(`${where(language, id)}: ${(error as Error).message}`);
      }
    }
  }
  return { sentences, of };
}

function readSentence(text: string): Sentence {
  if (text.trim() === "") throw new Error("is empty");
  const message = parseMessage(text);
  const { functions, variables } = validate(message);
  // Otherwise found only as the page is put together, and shown as `{$n}`.
  for (const name of functions) {
    if (!FUNCTIONS.has(name)) throw new Error(`calls :${name}, which there isn't`);
  }
  const patterns = isPatternMessage(message) ? [message.pattern] : message.variants.map((variant) => variant.value);
  const [markup, ...others] = patterns.map(enclosed);
  if (others.some((other) => other.join() !== markup!.join())) throw new Error("encloses other things in some cases");
  return { message, variables, markup: markup!, text };
}

/** What `pattern` encloses, sorted. Each is closed before what it is in. */
function enclosed(pattern: Model.Pattern): string[] {
  const open: string[] = [];
  const names: string[] = [];
  for (const part of pattern) {
    if (!isMarkup(part)) continue;
    if (part.kind === "standalone") throw new Error(`has {#${part.name} /}, which encloses nothing`);
    if (part.kind === "open") {
      open.push(part.name);
      names.push(part.name);
    } else if (open.pop() !== part.name) {
      throw new Error(`has {/${part.name}} where it isn't open`);
    }
  }
  if (open.length > 0) throw new Error(`doesn't close {#${open.at(-1)}}`);
  return names.sort();
}

/** Whether the page can show `sentence` as it does `original`. */
function compare(place: string, sentence: Sentence, original: Sentence, errors: string[]) {
  for (const name of sentence.variables) {
    if (!original.variables.has(name)) errors.push(`${place} has $${name}, and the English doesn't`);
  }
  if (sentence.markup.join() !== original.markup.join()) {
    const list = (names: string[]) => names.map((name) => `{#${name}}`).join(" ") || "nothing";
    errors.push(`${place} encloses ${list(sentence.markup)}, and the English ${list(original.markup)}`);
  }
}

type Part = { text: string; markup?: undefined } | { markup: string; open: boolean; text: "" };

function parts(sentence: Sentence, language: string, id: string, values: Values): Part[] {
  for (const name of sentence.variables) {
    if (!Object.hasOwn(values, name)) throw new Error(`\`${id}\` needs $${name}`);
  }
  // Every language here is written left to right, and so are the values.
  const format = new MessageFormat(language, sentence.message, { bidiIsolation: "none" });
  const failed = (error: unknown) => {
    throw new Error(`\`${id}\`: ${error instanceof Error ? error.message : String(error)}`);
  };
  return format.formatToParts(values, failed).map((part): Part => {
    if (part.type === "markup") {
      const { name, kind } = part as unknown as { name: string; kind: string };
      return { markup: name, open: kind === "open", text: "" };
    }
    const { value, parts } = part as { value?: unknown; parts?: { value: unknown }[] };
    return { text: parts ? parts.map((inner) => String(inner.value)).join("") : String(value) };
  });
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

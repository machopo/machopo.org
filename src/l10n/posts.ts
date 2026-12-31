/**
 * The translations of news posts. A post is one text, so it is compared as a
 * whole: `locales/<language>/news/<post>.md` says in its front matter (`of`)
 * which English it was translated from. Once the English is another, readers
 * still get the translation, with a line that says so: a post has its date,
 * and what is added to it later is seldom all of it.
 */
import { fingerprint } from "./catalog.ts";

const FRONT_MATTER = /^---\n([^]*?\n)---\n/;

/** What a translation of `english` made now has as its `of`. */
export function fingerprintOfPost(english: string): string {
  return fingerprint(withLf(english));
}

/** `unaccepted`: it doesn't say which English it is of, and isn't shown. */
export function stateOfPost(english: string, of: string | undefined): "current" | "outdated" | "unaccepted" {
  if (of === undefined) return "unaccepted";
  return of === fingerprintOfPost(english) ? "current" : "outdated";
}

/** The `of` in a post's front matter. */
export function readOf(post: string): string | undefined {
  return frontMatter(post).match(/^of: "(\w+)"$/m)?.[1];
}

/** `post` saying that it is a translation of `english` as it is now. */
export function acceptPost(post: string, english: string): string {
  const kept = frontMatter(post).replace(/^of:.*\n/m, "");
  // In quotes, or YAML takes some of them for numbers: `12e45678`.
  const front = `---\n${kept}of: "${fingerprintOfPost(english)}"\n---\n`;
  return withLf(post).replace(FRONT_MATTER, () => front);
}

function frontMatter(post: string): string {
  const front = withLf(post).match(FRONT_MATTER)?.[1];
  if (front === undefined) throw new Error("has no front matter");
  return front;
}

function withLf(text: string): string {
  return text.replaceAll("\r\n", "\n");
}

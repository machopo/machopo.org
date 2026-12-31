/** The news as each language has it: a post is in English where it isn't translated. */
import fs from "node:fs";
import { getCollection, type CollectionEntry } from "astro:content";
import { ENGLISH, LANGUAGES, type Language } from "./l10n/languages.ts";
import { stateOfPost } from "./l10n/posts.ts";

export interface Post {
  /** Its name in the addresses, the same in each language. */
  id: string;
  /** The one it is in here: English, or that of the page. */
  language: Language;
  title: string;
  summary: string;
  /** What the English says, for each of them. */
  data: CollectionEntry<"news">["data"];
  /** For `render`. */
  entry: CollectionEntry<"news"> | CollectionEntry<"translatedNews">;
  /** The English has changed since it was translated. */
  outdated: boolean;
}

/** All posts for a reader of `language`, the newest first. */
export async function postsFor(language: Language): Promise<Post[]> {
  const { posts, translations } = await (all ??= readAll());
  return posts.map((post) => translations.get(`${language.tag}/news/${post.id}`) ?? post);
}

/** The languages the post `id` is in. */
export async function languagesOfPost(id: string): Promise<Language[]> {
  const { translations } = await (all ??= readAll());
  return LANGUAGES.filter((language) => language === ENGLISH || translations.has(`${language.tag}/news/${id}`));
}

let all: ReturnType<typeof readAll> | undefined;

async function readAll() {
  const english = await getCollection("news");
  const translations = new Map<string, Post>();
  for (const entry of await getCollection("translatedNews")) {
    const [tag, , id] = entry.id.split("/") as [string, string, string];
    const language = LANGUAGES.find((language) => language.tag === tag && language !== ENGLISH);
    const original = english.find((post) => post.id === id);
    if (!language || !original) throw new Error(`locales/${entry.id}.md: ${language ? "no such post" : "no such language"}`);
    const state = stateOfPost(fs.readFileSync(original.filePath!, "utf8"), entry.data.of);
    if (state !== "current") {
      const shown = state === "outdated" ? "shown with a note" : "shown in English";
      console.warn(`[l10n] ${tag} news/${id} is ${state}: ${shown}`);
    }
    if (state === "unaccepted") continue;
    const { title, summary } = entry.data;
    translations.set(entry.id, { id, language, title, summary, data: original.data, entry, outdated: state === "outdated" });
  }
  const posts = english
    .filter(({ data }) => !data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((entry): Post => {
      const { id, data } = entry;
      return { id, language: ENGLISH, title: data.title, summary: data.summary, data, entry, outdated: false };
    });
  return { posts, translations };
}

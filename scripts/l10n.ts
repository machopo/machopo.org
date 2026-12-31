/**
 * What the translations lack, and what of them is out of date.
 *
 *   npm run l10n
 *       Lists both. What is listed is shown in English,
 *       but for a post that is out of date: that says so.
 *   npm run l10n -- accept zh-TW
 *       The sentences of `locales/zh-TW` that don't say yet which English
 *       they were translated from are translations of the one there is now.
 *   npm run l10n -- accept zh-TW download.open-dmg [...]
 *       These are, though it changed: looked at again, or it was a typo.
 *       A post is `news/2026-12-26-machopo`.
 */
import fs from "node:fs";
import path from "node:path";
import { Catalog, SOURCE, accept, tables, type Files } from "../src/l10n/catalog.ts";
import { acceptPost, readOf, stateOfPost } from "../src/l10n/posts.ts";

const LOCALES = path.resolve(import.meta.dirname, "../locales");
const POSTS = path.resolve(import.meta.dirname, "../src/content/news");

function read(): Files {
  const files: Files = {};
  for (const language of fs.readdirSync(LOCALES)) {
    files[language] = {};
    for (const file of fs.readdirSync(path.join(LOCALES, language))) {
      if (!file.endsWith(".toml")) continue;
      files[language]![path.basename(file, ".toml")] = fs.readFileSync(path.join(LOCALES, language, file), "utf8");
    }
  }
  return files;
}

function list() {
  const { problems } = new Catalog(read());
  for (const { language, id, kind } of problems) console.log(`${language} ${id}: ${kind}`);
  console.log(problems.length === 0 ? "every sentence is translated" : `${problems.length} shown in English`);
  for (const language of fs.readdirSync(LOCALES)) {
    for (const { name, text, english } of translatedPosts(language)) {
      const state = stateOfPost(english, readOf(text));
      if (state !== "current") console.log(`${language} ${name}: ${state}`);
    }
  }
}

function translatedPosts(language: string) {
  const folder = path.join(LOCALES, language, "news");
  return (fs.existsSync(folder) ? fs.readdirSync(folder) : []).map((file) => {
    const at = path.join(folder, file);
    const english = fs.readFileSync(path.join(POSTS, file), "utf8");
    return { name: `news/${path.basename(file, ".md")}`, at, text: fs.readFileSync(at, "utf8"), english };
  });
}

function acceptAll(language: string, ids: string[]) {
  const files = read();
  const translated = files[language];
  if (!translated || language === SOURCE) throw new Error(`no translation ${language}`);
  const posts = translatedPosts(language);
  const unknown = ids.filter(
    (id) => !Object.hasOwn(translated, id.split(".")[0]!) && !posts.some(({ name }) => name === id),
  );
  if (unknown.length > 0) throw new Error(`no file for ${unknown.join(", ")} in locales/${language}`);
  for (const [file, text] of Object.entries(translated)) {
    const { messages, of } = tables(text);
    const names =
      ids.length > 0
        ? ids.filter((id) => id.startsWith(`${file}.`)).map((id) => id.slice(file.length + 1))
        : [...messages.keys()].filter((name) => !of.has(name));
    if (names.length === 0) continue;
    const accepted = accept(text, files[SOURCE]?.[file] ?? "", names);
    fs.writeFileSync(path.join(LOCALES, language, `${file}.toml`), accepted);
    console.log(`${language} ${file}: ${names.length} accepted`);
  }
  for (const { name, at, text, english } of posts) {
    if (ids.length > 0 ? !ids.includes(name) : readOf(text) !== undefined) continue;
    fs.writeFileSync(at, acceptPost(text, english));
    console.log(`${language} ${name}: accepted`);
  }
}

const [command, language, ...ids] = process.argv.slice(2);
try {
  if (command === undefined) {
    list();
  } else if (command === "accept" && language) {
    acceptAll(language, ids);
  } else {
    throw new Error("usage: npm run l10n [-- accept <language> [<sentence>...]]");
  }
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}

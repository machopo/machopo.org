/**
 * What the translations lack, and what of them is out of date.
 *
 *   npm run l10n
 *       Lists both. What is listed is shown in English.
 *   npm run l10n -- accept zh-TW
 *       The sentences of `locales/zh-TW` that don't say yet which English
 *       they were translated from are translations of the one there is now.
 *   npm run l10n -- accept zh-TW download.open-dmg [...]
 *       These are, though it changed: looked at again, or it was a typo.
 */
import fs from "node:fs";
import path from "node:path";
import { Catalog, SOURCE, accept, tables, type Files } from "../src/l10n/catalog.ts";

const LOCALES = path.resolve(import.meta.dirname, "../locales");

function read(): Files {
  const files: Files = {};
  for (const language of fs.readdirSync(LOCALES)) {
    files[language] = {};
    for (const file of fs.readdirSync(path.join(LOCALES, language))) {
      files[language]![path.basename(file, ".toml")] = fs.readFileSync(path.join(LOCALES, language, file), "utf8");
    }
  }
  return files;
}

function list() {
  const { problems } = new Catalog(read());
  for (const { language, id, kind } of problems) console.log(`${language} ${id}: ${kind}`);
  console.log(problems.length === 0 ? "every sentence is translated" : `${problems.length} shown in English`);
}

function acceptAll(language: string, ids: string[]) {
  const files = read();
  const translated = files[language];
  if (!translated || language === SOURCE) throw new Error(`no translation ${language}`);
  const unknown = ids.filter((id) => !Object.hasOwn(translated, id.split(".")[0]!));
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

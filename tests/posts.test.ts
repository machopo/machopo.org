/**
 * News that isn't translated, or no longer is: built from posts of its own, as
 * the site may have none of those.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { acceptPost, readOf as ofIn, stateOfPost } from "../src/l10n/posts.ts";
import { type Page, ROOT, SITE, addressOf, attribute, languageWithin, readPages } from "./pages.ts";

const FIRST = post("First post", "2026-01-01", "The words of the first.");
const SECOND = post("Second post", "2026-01-02", "The words of the second.");
const DRAFT = post("Draft post", "2026-01-04", "Not yet.").replace("---\n", "---\ndraft: true\n");
const ENGLISH_POSTS = {
  "2026-first": FIRST,
  "2026-second": SECOND,
  "2026-third": post("Third post", "2026-01-03", "The words of the third."),
  "2026-draft": DRAFT,
};
const TRANSLATED = {
  "zh-TW": { "2026-first": acceptPost(translation("第一篇"), FIRST), "2026-second": acceptPost(translation("第二篇"), SECOND) },
  // Of another English, of none it says, and of what isn't out yet.
  ja: {
    "2026-first": acceptPost(translation("最初"), "another"),
    "2026-second": translation("二番目"),
    "2026-draft": acceptPost(translation("下書き"), DRAFT),
  },
};

function post(title: string, date: string, words: string): string {
  return `---\ntitle: "${title}"\ndate: ${date}\nsummary: "${title} in short"\n---\n\n${words}\n`;
}

function translation(title: string): string {
  return `---\ntitle: "${title}"\nsummary: "${title}、短く"\n---\n\n${title}\n`;
}

const made: string[] = [];

/** Builds the site with those posts alone: where it is, and what was said. */
async function build(english: Record<string, string>, translated: Record<string, Record<string, string>>) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "machopo-org-"));
  made.push(root);
  const news = [path.join(ROOT, "src/content/news"), ...fs.globSync(path.join(ROOT, "locales/*/news"))];
  for (const name of ["src", "locales", "public", "package.json", "tsconfig.json"]) {
    const from = path.join(ROOT, name);
    if (fs.existsSync(from)) fs.cpSync(from, path.join(root, name), { recursive: true, filter: (at) => !news.includes(at) });
  }
  // Its own cache: the one of the site has the site's posts.
  const config = path.join(ROOT, "astro.config.mjs");
  fs.writeFileSync(
    path.join(root, "astro.config.mjs"),
    fs.readFileSync(config, "utf8").replace("defineConfig({", 'defineConfig({ cacheDir: "./.cache",'),
  );
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(root, "node_modules"), "junction");
  const write = (folder: string, posts: Record<string, string>) => {
    fs.mkdirSync(path.join(root, folder), { recursive: true });
    for (const [id, text] of Object.entries(posts)) fs.writeFileSync(path.join(root, folder, `${id}.md`), text);
  };
  write("src/content/news", english);
  for (const [language, posts] of Object.entries(translated)) write(`locales/${language}/news`, posts);

  const astro = path.join(root, "node_modules/astro/bin/astro.mjs");
  return new Promise<{ dist: string; failed: boolean; said: string }>((resolve) => {
    execFile(process.execPath, [astro, "build"], { cwd: root }, (error, out, err) => {
      resolve({ dist: path.join(root, "dist"), failed: error !== null, said: out + err });
    });
  });
}

let pages: Map<string, Page>;
let said: string;

before(async () => {
  const built = await build(ENGLISH_POSTS, TRANSLATED);
  assert.ok(!built.failed, built.said);
  pages = readPages(built.dist);
  said = built.said;
});

after(() => {
  for (const root of made) {
    // The link first, so that nothing follows it.
    fs.unlinkSync(path.join(root, "node_modules"));
    fs.rmSync(root, { recursive: true, maxRetries: 5 });
  }
});

/** The posts `page` lists: where each leads, its title, and the language that is marked as. */
function listed(address: string, heading: string) {
  const page = pages.get(address)!;
  return page.texts
    .filter(({ within }) => within.at(-1)!.attributes.get("class")?.startsWith(heading))
    .map(({ text, within }) => {
      const link = within.findLast(({ name }) => name === "a")!;
      return [addressOf(page, link.attributes.get("href")!), text, languageWithin(within)];
    });
}

test("a post has a page in the languages it is in", () => {
  const found = [...pages.keys()].filter((address) => /news\/./.test(address)).sort();
  assert.deepEqual(found, [
    "ja/news/2026-first/",
    "news/2026-first/",
    "news/2026-second/",
    "news/2026-third/",
    "zh-tw/news/2026-first/",
    "zh-tw/news/2026-second/",
  ]);
});

test("one that isn't translated is listed in English, and leads there", () => {
  const third = ["news/2026-third/", "Third post", "en-US"];
  const expected = {
    "": [["news/2026-third/", "Third post", undefined], ["news/2026-second/", "Second post", undefined], ["news/2026-first/", "First post", undefined]],
    "zh-tw/": [third, ["zh-tw/news/2026-second/", "第二篇", undefined], ["zh-tw/news/2026-first/", "第一篇", undefined]],
    "ja/": [third, ["news/2026-second/", "Second post", "en-US"], ["ja/news/2026-first/", "最初", undefined]],
    "ko/": [third, ["news/2026-second/", "Second post", "en-US"], ["news/2026-first/", "First post", "en-US"]],
  };
  for (const [prefix, posts] of Object.entries(expected)) {
    assert.deepEqual(listed(`${prefix}news/`, "news-row-title"), posts, prefix);
    assert.deepEqual(listed(prefix, "news-card-title"), posts, prefix);
    const summaries = posts.map(([address, title, language]) => [address, title + (/post/.test(title!) ? " in short" : "、短く"), language]);
    assert.deepEqual(listed(`${prefix}news/`, "news-row-summary"), summaries, prefix);
    assert.deepEqual(listed(prefix, "news-card-summary"), summaries, prefix);
  }
});

test("a post leads to the ones before and after it, in English where they are", () => {
  assert.deepEqual(listed("news/2026-first/", "article-back"), [["news/", "← Back to News", undefined]]);
  assert.deepEqual(listed("ja/news/2026-first/", "article-back"), [["ja/news/", "← ニュースに戻る", undefined]]);
  assert.deepEqual(listed("zh-tw/news/2026-second/", "pager-title"), [
    ["news/2026-third/", "Third post", "en-US"],
    ["zh-tw/news/2026-first/", "第一篇", undefined],
  ]);
  assert.deepEqual(listed("zh-tw/news/2026-second/", "pager-label").map(([, text]) => text), ["← 較新", "較舊 →"]);
  assert.deepEqual(listed("zh-tw/news/2026-first/", "pager-label").map(([, text]) => text), ["← 較新"]);
  assert.deepEqual(listed("news/2026-third/", "pager-title"), [["news/2026-second/", "Second post", undefined]]);
  const labels = (address: string) => attribute(pages.get(address)!, "aria-label", ({ name }) => name === "nav");
  assert.deepEqual(labels("zh-tw/news/2026-second/"), ["主要導覽", "其他文章"]);
});

test("a page of a post is titled with it, in its language", () => {
  const title = (address: string) => pages.get(address)!.texts.find(({ within }) => within.at(-1)!.name === "title")!.text;
  assert.equal(title("news/2026-first/"), "First post — Machopo News");
  assert.equal(title("zh-tw/news/2026-first/"), "第一篇 — Machopo 消息");
});

test("a translation the English has moved on from says so", () => {
  const noted = (address: string) =>
    pages.get(address)!.elements.filter(({ attributes }) => attributes.get("class") === "language-note").length;
  assert.equal(noted("ja/news/2026-first/"), 1);
  for (const address of ["zh-tw/news/2026-first/", "news/2026-first/"]) assert.equal(noted(address), 0, address);
  const page = pages.get("ja/news/2026-first/")!;
  const inNote = page.elements.find(({ name, within }) => name === "a" && within.at(-2)!.attributes.get("class") === "language-note")!;
  assert.equal(addressOf(page, inNote.attributes.get("href")!), "news/2026-first/");
  assert.match(said, /ja news\/2026-first is outdated/);
  assert.match(said, /ja news\/2026-second is unaccepted/);
  assert.doesNotMatch(said, /zh-TW news/);
});

test("a post's languages are the ones offered", () => {
  const offered = (address: string) =>
    attribute(pages.get(address)!, "hreflang", ({ name }) => name === "a");
  assert.deepEqual(offered("news/2026-first/"), ["en-US", "zh-TW", "ja"]);
  assert.deepEqual(offered("zh-tw/news/2026-second/"), ["en-US", "zh-TW"]);
  assert.deepEqual(offered("news/2026-third/"), []);
  const told = pages.get("news/2026-second/")!.elements.filter(({ name, attributes }) => name === "link" && attributes.has("hreflang"));
  assert.deepEqual(
    told.map(({ attributes }) => attributes.get("href")),
    [`${SITE}news/2026-second/`, `${SITE}zh-tw/news/2026-second/`, `${SITE}news/2026-second/`],
  );
});

test("a translation of no post, into no other language or with a date of its own stops the build", async () => {
  const wrong: [Record<string, Record<string, string>>, RegExp][] = [
    [{ ja: { "2026-frist": translation("最初") } }, /locales\/ja\/news\/2026-frist\.md: no such post/],
    [{ "en-US": { "2026-first": translation("First") } }, /locales\/en-US\/news\/2026-first\.md: no such language/],
    [{ ja: { "2026-first": translation("最初").replace("---\n", "---\ndate: 2026-01-01\n") } }, /ja\/news\/2026-first[^]*date/],
  ];
  const builds = wrong.map(async ([translated, why]) => {
    const { failed, said } = await build({ "2026-first": FIRST }, translated);
    assert.ok(failed, `${why}`);
    assert.match(said, why);
  });
  await Promise.all(builds);
});

test("a translation is of one English", () => {
  const english = FIRST;
  const translated = translation("最初");
  assert.equal(stateOfPost(english, ofIn(translated)), "unaccepted");
  const accepted = acceptPost(translated, english);
  assert.equal(stateOfPost(english, ofIn(accepted)), "current");
  assert.equal(stateOfPost(`${english}More.\n`, ofIn(accepted)), "outdated");
  // Accepted again: one `of`, and nothing else is another.
  const again = acceptPost(accepted, `${english}More.\n`);
  assert.equal(stateOfPost(`${english}More.\n`, ofIn(again)), "current");
  assert.equal(again.replace(/^of: "\w+"\n/m, ""), translated);
  // However the files' lines end.
  assert.equal(stateOfPost(english.replaceAll("\n", "\r\n"), ofIn(accepted.replaceAll("\n", "\r\n"))), "current");
  assert.equal(acceptPost(translated.replaceAll("\n", "\r\n"), english), accepted);
  // An `of` in the words is no front matter.
  assert.equal(ofIn(`${translated}\nof: "12345678"\n`), undefined);
  assert.throws(() => acceptPost("no front matter", english), /front matter/);
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { Catalog, accept, fingerprint, tables, type Files } from "../src/l10n/catalog.ts";

/** `sentences` as a file, the translation of `english` where that is given. */
function file(sentences: Record<string, string>, english?: Record<string, string>): string {
  const line = ([id, text]: [string, string]) => `${id} = ${JSON.stringify(text)}\n`;
  let text = `[messages]\n${Object.entries(sentences).map(line).join("")}`;
  if (english) {
    const of = Object.entries(english).map(([id, text]): [string, string] => [id, fingerprint(text)]);
    text += `\n[of]\n${of.map(line).join("")}`;
  }
  return text;
}

/** A page of `english` with a translation into Japanese. */
function site(english: Record<string, string>, translated: Record<string, string>): Files {
  const known = Object.fromEntries(Object.entries(english).filter(([id]) => id in translated));
  return { "en-US": { page: file(english) }, ja: { page: file(translated, known) } };
}

const HELLO = { hello: "Hello" };

test("a sentence is in the page's language", () => {
  const catalog = new Catalog(site(HELLO, { hello: "こんにちは" }));
  assert.deepEqual(catalog.text("ja", "page.hello"), { text: "こんにちは", english: false });
  assert.equal(catalog.html("ja", "page.hello"), "こんにちは");
  assert.deepEqual(catalog.text("en-US", "page.hello"), { text: "Hello", english: false });
  assert.equal(catalog.html("en-US", "page.hello"), "Hello");
  assert.deepEqual(catalog.problems, []);
});

test("one that isn't translated is in English, and says so", () => {
  const catalog = new Catalog(site(HELLO, {}));
  assert.deepEqual(catalog.text("ja", "page.hello"), { text: "Hello", english: true });
  assert.equal(catalog.html("ja", "page.hello"), '<span lang="en-US">Hello</span>');
  assert.deepEqual(catalog.problems, [{ language: "ja", id: "page.hello", kind: "untranslated" }]);
});

test("one whose English changed is in English until it is accepted", () => {
  const files = site(HELLO, { hello: "こんにちは" });
  files["en-US"]!.page = file({ hello: "Hello there" });
  let catalog = new Catalog(files);
  assert.equal(catalog.text("ja", "page.hello").text, "Hello there");
  assert.deepEqual(catalog.problems, [{ language: "ja", id: "page.hello", kind: "outdated" }]);

  files.ja!.page = accept(files.ja!.page!, files["en-US"]!.page!, ["hello"]);
  catalog = new Catalog(files);
  assert.equal(catalog.text("ja", "page.hello").text, "こんにちは");
  assert.deepEqual(catalog.problems, []);
});

test("one that doesn't say which English it is of is in English", () => {
  const catalog = new Catalog({ "en-US": { page: file(HELLO) }, ja: { page: file({ hello: "こんにちは" }) } });
  assert.equal(catalog.text("ja", "page.hello").text, "Hello");
  assert.deepEqual(catalog.problems, [{ language: "ja", id: "page.hello", kind: "unaccepted" }]);
});

test("one out of date may lack what the English has since", () => {
  const files = site(HELLO, { hello: "こんにちは" });
  files["en-US"]!.page = file({ hello: "Hello {$name}, {#code}hi{/code}" });
  assert.equal(new Catalog(files).problems.length, 1);
});

test("accepting changes nothing else in the file", () => {
  const english = file({ a: "A", b: "B", c: "C" });
  const translated = '# About it.\n[messages]\n# Said first.\nb = "ビー"\na = "エー"\n';
  const first = accept(translated, english, ["b"]);
  assert.equal(first, `${translated}\n[of]\nb = "${fingerprint("B")}"\n`);
  const both = accept(first, english, ["a"]);
  assert.equal(both, `${translated}\n[of]\nb = "${fingerprint("B")}"\na = "${fingerprint("A")}"\n`);
  assert.equal(accept(both, english, []), both);
  // One taken out of the translation is taken out of [of].
  assert.equal(tables(accept(both.replace('b = "ビー"\n', ""), english, [])).of.has("b"), false);
  assert.throws(() => accept(first, english, ["c"]), /`c` isn't translated/);
  assert.throws(() => accept(first, file({ a: "A" }), ["b"]), /`b` isn't in en-US/);
});

test("the translation has links and code where it needs them", () => {
  const english = { see: "See {#release}the release{/release} of {#code}machopo{/code}." };
  const catalog = new Catalog(site(english, { see: "{#code}machopo{/code}の{#release}リリース{/release}を見る。" }));
  const links = { release: "https://example.com/?a=1&b=2" };
  assert.equal(
    catalog.html("ja", "page.see", links),
    '<code>machopo</code>の<a href="https://example.com/?a=1&amp;b=2">リリース</a>を見る。',
  );
  assert.throws(() => catalog.html("ja", "page.see"), /doesn't say where it leads/);
  assert.throws(() => catalog.html("ja", "page.see", { ...links, other: "x" }), /has no \{#other\}/);
  assert.throws(() => catalog.text("ja", "page.see"), /has markup/);
});

test("a translation can't put in an element", () => {
  const catalog = new Catalog(site(HELLO, { hello: '<script>"&' }));
  assert.equal(catalog.html("ja", "page.hello"), "&lt;script&gt;&quot;&amp;");
});

test("values are put in as the language has them", () => {
  const english = { size: "{$count :integer} files of {$name}" };
  const catalog = new Catalog(site(english, { size: "{$name}の{$count :integer}個のファイル" }));
  assert.equal(catalog.text("ja", "page.size", { count: 12345, name: "<b>" }).text, "<b>の12,345個のファイル");
  assert.equal(catalog.html("ja", "page.size", {}, { count: 1, name: "<b>" }), "&lt;b&gt;の1個のファイル");
  assert.throws(() => catalog.text("ja", "page.size", { count: 1 }), /needs \$name/);
});

test("a sentence there isn't, or a language, is an error", () => {
  const catalog = new Catalog(site(HELLO, {}));
  assert.throws(() => catalog.text("ja", "page.bye"), /no sentence `page.bye`/);
  assert.throws(() => catalog.text("fr", "page.hello"), /no language fr/);
});

const WRONG: [name: string, english: string, translated: string, error: RegExp][] = [
  ["syntax", "Hi", "{", /ja\/page.toml: `hello`: parse-error/],
  ["empty", "Hi", " ", /`hello`: is empty/],
  ["function", "{$n :integer}", "{$n :integr}", /calls :integr/],
  ["variable", "{$n :integer}", "{$m :integer}", /has \$m, and the English doesn't/],
  ["not closed", "{#code}a{/code}", "{#code}a", /doesn't close \{#code\}/],
  ["closed before", "{#code}a{/code}", "{/code}a{#code}", /has \{\/code\} where it isn't open/],
  ["crossed", "{#a}{#b}x{/b}{/a}", "{#a}{#b}x{/a}{/b}", /has \{\/a\} where it isn't open/],
  ["alone", "{#code}a{/code}", "{#code /}a", /encloses nothing/],
  ["other markup", "{#code}a{/code}", "{#strong}a{/strong}", /encloses \{#strong\}, and the English \{#code\}/],
  ["no markup", "{#code}a{/code}", "a", /encloses nothing, and the English \{#code\}/],
  [
    "in some cases",
    "{$n :integer}",
    ".input {$n :integer} .match $n 1 {{{#code}a{/code}}} * {{b}}",
    /encloses other things in some cases/,
  ],
];
for (const [name, english, translated, error] of WRONG) {
  test(`what is wrong stops the build: ${name}`, () => {
    assert.throws(() => new Catalog(site({ hello: english }, { hello: translated })), error);
  });
}

test("so does a file that is", () => {
  const english = { page: file(HELLO) };
  const wrong: [string, RegExp][] = [
    [file({ hello: "a", bye: "b" }, HELLO), /`bye` isn't in en-US/],
    [`${file({}, {})}bye = "0"\n`, /`bye` in \[of\] isn't in en-US/],
    ["[messages]\nhello = 1\n", /`hello` in \[messages\] isn't a string/],
    ["[mesages]\n", /has `mesages` besides/],
    ["[messages\n", /locales\/ja\/page.toml: /],
  ];
  for (const [ja, error] of wrong) assert.throws(() => new Catalog({ "en-US": english, ja: { page: ja } }), error);
});

test("all that is wrong is said at once", () => {
  const files = site({ a: "A", b: "B" }, { a: "{", b: "}" });
  assert.throws(() => new Catalog(files), /`a`[^]*`b`/);
});

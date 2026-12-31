/**
 * The languages the site is in, the source's first. English keeps the
 * addresses it had; each other has them under a folder of its own.
 */
export interface Language {
  /** The folder under `locales/`, and what `<html lang>` says. */
  tag: string;
  /** What comes before a page's path. */
  prefix: string;
  /** Its own name, in itself. */
  name: string;
  /**
   * What search engines are told: who it is for, rather than where from. Those
   * in Hong Kong read `zh-TW`'s, as in Machopo itself.
   */
  hreflang: string;
}

export const ENGLISH: Language = { tag: "en-US", prefix: "", name: "English", hreflang: "en" };

export const LANGUAGES: readonly Language[] = [
  ENGLISH,
  { tag: "zh-TW", prefix: "zh-tw/", name: "繁體中文", hreflang: "zh-Hant" },
  { tag: "zh-CN", prefix: "zh-cn/", name: "简体中文", hreflang: "zh-Hans" },
  { tag: "ja", prefix: "ja/", name: "日本語", hreflang: "ja" },
  { tag: "ko", prefix: "ko/", name: "한국어", hreflang: "ko" },
];

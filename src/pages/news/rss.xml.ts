import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";

export async function GET(context: APIContext) {
  const posts = (
    await getCollection("news", ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: "Machopo News",
    description:
      "Project updates, architecture notes, Web Platform Tests milestones, and performance progress for Machopo.",
    site: context.site ?? "https://machopo.org",
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/news/${post.id}/`,
      categories: post.data.tags,
    })),
  });
}

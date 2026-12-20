import { getCollection } from "astro:content";
import { siteConfig } from "@/config/site";
import { recipeHref, visibleRecipes } from "@/lib/recipes";
import { blogueHref, visiblePosts } from "@/lib/blogue";
import { absoluteUrl, escapeXml } from "@/lib/site-utils";

/** How many of the most recent items (recipes + blogue posts) the feed carries. */
const FEED_LIMIT = 20;

/** RSS 2.0 requires RFC 822 dates, e.g. "Mon, 28 Sep 2026 00:00:00 GMT". */
const toRfc822 = (date: Date) => date.toUTCString();

type FeedItem = {
  title: string;
  href: string;
  description: string;
  date?: Date;
};

export async function GET() {
  const recipes = visibleRecipes(await getCollection("recipes")).map((recipe): FeedItem => ({
    title: recipe.data.title,
    href: recipeHref(recipe),
    description: recipe.data.excerpt,
    date: recipe.data.date,
  }));

  const posts = visiblePosts(await getCollection("blogue")).map((post): FeedItem => ({
    title: post.data.title,
    href: blogueHref(post),
    description: post.data.excerpt,
    date: post.data.date,
  }));

  // Newest first across both collections. Recipes without a date stay last.
  const items = [...recipes, ...posts]
    .sort((a, b) => (b.date?.getTime() ?? -Infinity) - (a.date?.getTime() ?? -Infinity))
    .slice(0, FEED_LIMIT);

  const itemXml = items
    .map((item) => {
      const url = absoluteUrl(item.href);
      const pubDate = item.date ? `\n  <pubDate>${toRfc822(item.date)}</pubDate>` : "";
      return `<item>
  <title>${escapeXml(item.title)}</title>
  <link>${escapeXml(url)}</link>
  <guid isPermaLink="true">${escapeXml(url)}</guid>${pubDate}
  <description>${escapeXml(item.description)}</description>
</item>`;
    })
    .join("\n");

  const feedUrl = absoluteUrl("/rss.xml");
  // Derived from the newest item rather than the build clock, so rebuilding an
  // unchanged site doesn't tell readers the content changed. Omitted when no
  // item has a date, keeping builds deterministic.
  const newest = items.find((item) => item.date)?.date;
  const lastBuildDate = newest ? `\n  <lastBuildDate>${toRfc822(newest)}</lastBuildDate>` : "";

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeXml(siteConfig.siteName)}</title>
  <link>${escapeXml(siteConfig.siteUrl)}</link>
  <description>${escapeXml(siteConfig.description)}</description>
  <language>${escapeXml(siteConfig.language)}</language>
  <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />${lastBuildDate}
${itemXml}
</channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

import { getCollection, type CollectionEntry } from "astro:content";
import { siteConfig } from "@/config/site";

export type BloguePost = CollectionEntry<"blogue">;

/** Slugs come from the Markdown filename, like recipes. */
export const blogueSlug = (post: BloguePost) => post.id.replace(/\.[^.]+$/, "");

export const blogueHref = (post: BloguePost) => `/blogue/${blogueSlug(post)}/`;

/** Newest first; posts always have a date, so the order is stable. */
export const byNewestPostFirst = (a: BloguePost, b: BloguePost) =>
  b.data.date.getTime() - a.data.date.getTime();

/** Published posts only, newest first. Drafts never reach the build. */
export const visiblePosts = (posts: BloguePost[]) =>
  posts.filter((post) => !post.data.draft).sort(byNewestPostFirst);

/** Listing eyebrow, e.g. "2 publicações por ler" / "1 publicação por ler". */
export const postsCountLabel = (count: number) =>
  `${count} ${count === 1 ? "publicação" : "publicações"} por ler`;

/** Shared `getStaticPaths` for `/blogue/[slug]/`. */
export const getBlogueStaticPaths = async () => {
  const posts = visiblePosts(await getCollection("blogue"));
  return posts.map((post) => ({
    params: { slug: blogueSlug(post) },
    props: { post },
  }));
};

/** Long date for the listing and article header, e.g. "5 de novembro de 2026". */
export const formatBlogueDate = (date: Date) =>
  new Intl.DateTimeFormat(siteConfig.dateLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

/** Rough reading time from the Markdown body, rounded up to the next minute. */
export const readingTime = (body?: string) => {
  const words = body?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
};

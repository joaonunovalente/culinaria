/**
 * Post-build smoke test: fails the release if the static output drifts
 * (missing page, missing JSON-LD, empty feed/index). Runs on `dist/`
 * so it catches Astro routing mistakes, not just TypeScript errors.
 *
 * Catalogue-aware: an empty catalogue (no recipes published yet) is valid.
 * Item-level checks (JSON-LD, RSS entries) are skipped when the search index
 * is empty instead of failing the release.
 *
 * Usage: npm run build && npm run test:smoke
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
let failures = 0;

const check = (label, file, predicate) => {
  const path = join(dist, file);
  if (!existsSync(path)) {
    console.error(`FAIL ${label}: missing ${file}`);
    failures += 1;
    return;
  }
  const body = readFileSync(path, "utf8");
  if (predicate && !predicate(body)) {
    console.error(`FAIL ${label}: assertion failed in ${file}`);
    failures += 1;
    return;
  }
  console.log(`ok ${label}`);
};

const skip = (label, reason) => {
  console.log(`skip ${label}: ${reason}`);
};

/** Search index entries, or null when the file is missing/invalid. */
const readIndex = () => {
  const path = join(dist, "search-index.json");
  if (!existsSync(path)) return null;
  try {
    const data = JSON.parse(readFileSync(path, "utf8"));
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
};

/** First article href from the built blogue listing, or null when it is empty. */
const readFirstBlogueHref = () => {
  const path = join(dist, "blogue/index.html");
  if (!existsSync(path)) return null;
  const body = readFileSync(path, "utf8");
  const match = body.match(/href="(\/blogue\/[^"#?]+\/)"/);
  return match?.[1] ?? null;
};

check("home", "index.html", (b) => b.includes("Últimas receitas"));
check("recipes listing", "receitas/index.html", (b) => b.includes("recipe-card-list"));
check("blogue listing", "blogue/index.html", (b) => b.includes("blogue-card"));

const index = readIndex();
if (index === null) {
  console.error("FAIL search index: missing or invalid search-index.json");
  failures += 1;
} else {
  const wellFormed = index.every((entry) => entry.searchText);
  if (!wellFormed) {
    console.error("FAIL search index: entry without searchText in search-index.json");
    failures += 1;
  } else {
    console.log(`ok search index (${index.length} ${index.length === 1 ? "entry" : "entries"})`);
  }

  if (index.length === 0) {
    skip("recipe JSON-LD", "catalogue is empty");
  } else {
    // First indexed recipe, e.g. { href: "/receitas/foo/" } -> "receitas/foo/index.html".
    const href = index[0].href?.replace(/^\//, "").replace(/\/$/, "");
    if (!href) {
      console.error("FAIL recipe JSON-LD: first index entry has no href");
      failures += 1;
    } else {
      check(
        "recipe JSON-LD",
        `${href}/index.html`,
        (b) => b.includes('"@type":"Recipe"') && b.includes("recipeIngredient"),
      );
    }
  }
}

const firstBlogueHref = readFirstBlogueHref();
if (!firstBlogueHref) {
  skip("blogue JSON-LD", "no blogue posts published");
} else {
  const href = firstBlogueHref.replace(/^\//, "").replace(/\/$/, "");
  check("blogue JSON-LD", `${href}/index.html`, (b) => b.includes('"@type":"BlogPosting"'));
}

check("categories", "categorias/index.html", (b) => b.includes("cat-grid"));
check("search page", "pesquisar/index.html", (b) => b.includes("search-index.json"));
check(
  "admin preview stylesheet",
  "admin/styles/global.css",
  (b) =>
    !b.includes('@import "tailwindcss"') &&
    !b.includes("@source ") &&
    !b.includes("@custom-variant"),
);
check(
  "sitemap",
  "sitemap.xml",
  (b) => b.includes("/receitas/") && b.includes("/categorias/") && b.includes("/blogue/"),
);
check(
  "rss",
  "rss.xml",
  (b) =>
    b.includes("<rss") &&
    b.includes("<channel>") &&
    // No <item> elements until the first recipe or blogue post is published.
    (readIndex()?.length === 0 && readFirstBlogueHref() === null ? true : b.includes("<item>")),
);

if (failures > 0) {
  console.error(`\n${failures} smoke check(s) failed`);
  process.exit(1);
}
console.log("\nsmoke: all green");

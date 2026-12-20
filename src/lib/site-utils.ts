import { siteConfig } from "@/config/site";
import { home } from "@/config/home";

/** Absolute URL on the configured site. Absolute inputs are returned untouched. */
export const absoluteUrl = (value: string) => new URL(value, siteConfig.siteUrl).toString();

/** Canonical URL for a site-relative pathname. */
export const canonicalUrl = (pathname: string) => new URL(pathname, siteConfig.siteUrl).toString();

/** Minimal XML escaping for RSS/sitemap feeds. */
export const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/**
 * Non-`noindex` static routes for the sitemap. Single source so a new page
 * can't be forgotten in `sitemap.xml.ts`. Search, 404 and print sheets
 * are internal and deliberately absent.
 */
export const sitemapStaticRoutes = [
  "/",
  "/receitas/",
  "/blogue/",
  "/categorias/",
  "/contacto/",
  "/politica-de-privacidade/",
  "/registo-de-alteracoes/",
] as const;

/** Re-exported so existing imports from `@/lib/site-utils` keep working. */
export type { NavLink } from "@/config/navigation";

/** True when `href` matches the current page (section-aware, except `/`). */
export const isCurrentPath = (currentPath: string, href: string) =>
  currentPath === href || (href !== "/" && currentPath.startsWith(href));

/**
 * Canonical SEO title: the homepage declares its full title in
 * `@/config/home` and passes through untouched; inner pages pass a bare
 * title and get `Page | Culinária`. Idempotent — never duplicates the
 * suffix when the caller already included it.
 */
export const buildPageTitle = (pageTitle?: string | null): string => {
  if (!pageTitle) return home.title;

  const normalized = pageTitle.trim().replace(/\s+/g, " ");
  if (!normalized) return home.title;

  // Bare "Culinária" or the home title get no suffix.
  if (normalized === siteConfig.siteName || normalized === home.title) {
    return home.title;
  }

  const suffix = `| ${siteConfig.siteName}`;
  // Already suffixed (any casing) — return as-is.
  if (normalized.toLowerCase().endsWith(suffix.toLowerCase())) return normalized;
  // Guard against legacy calls embedding the full title:
  // "Sobre | Culinária | Caderno..." — don't suffix again.
  if (normalized.toLowerCase().includes(suffix.toLowerCase())) return normalized;

  return `${normalized} ${suffix}`;
};

/**
 * Layout chrome: social row, header/footer navigation.
 *
 * EDIT FREELY: `socials`, `primaryNavigation` labels/hrefs,
 *    `footer.navigation.title`, `footer.categoryNavigation` title/columns,
 *    `footer.credits`.
 * DO NOT TOUCH: `get*Navigation` (logic — they hide `/contacto/` when the
 *    contact form is disabled and derive category links from the canonical
 *    list in `@/config/categories` so the footer can never drift from it).
 */
import { categories, categorySlug } from "@/config/categories";
import { contact } from "@/config/contact";

export interface NavLink {
  label: string;
  href: string;
}

/**
 * Single source for the primary links. `header.navigation` and
 * `footer.navigation.links` share this reference on purpose so the two can
 * never drift apart; the contact entry is filtered at read time (see below).
 */
const primaryNavigation: NavLink[] = [
  { label: "Receitas", href: "/receitas/" },
  { label: "Blogue", href: "/blogue/" },
  { label: "Contacto", href: "/contacto/" },
];

/** Social icon row, rendered in the header and the footer. */
export const socials: Array<NavLink & { icon: string }> = [
  {
    label: "Site pessoal",
    href: "https://joaonunovalente.com/",
    icon: "/icons/icon-user.svg",
  },
  {
    label: "Github",
    href: "https://github.com/joaonunovalente",
    icon: "/icons/icon-github.svg",
  },
  { label: "RSS", href: "/rss.xml", icon: "/icons/icon-rss.svg" },
];

/** Everything the site header renders. */
export const header = {
  navigation: primaryNavigation,
};

/** Everything the footer renders: link columns and the bottom credit row. */
export const footer = {
  navigation: {
    title: "Explorar",
    links: primaryNavigation,
  },
  categoryNavigation: {
    title: "Categorias",
    columns: true,
  },
  credits: {
    developerName: "João Nuno Valente",
    developerUrl: "https://joaonunovalente.com",
  },
};

const CONTACT_HREF = "/contacto/";

/** Header navigation, hiding the contact entry when the form is disabled. */
export const getHeaderNavigation = (): NavLink[] =>
  header.navigation.filter((item) => contact.enabled || item.href !== CONTACT_HREF);

/** Footer "Explorar" links, kept in sync with the header rule above. */
export const getFooterNavigation = (): NavLink[] =>
  footer.navigation.links.filter((link) => contact.enabled || link.href !== CONTACT_HREF);

/** Category links derived from the canonical list, in canonical order. */
export const getCategoryNavigation = (): NavLink[] =>
  categories.map((category) => ({
    label: category,
    href: `/categorias/${categorySlug(category)}/`,
  }));

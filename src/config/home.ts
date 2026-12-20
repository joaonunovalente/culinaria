/**
 * The homepage body: the static copy and switches for the blocks that sit
 * around the recipe content.
 *
 * EDIT FREELY: everything in this file is homepage copy and switches.
 *
 * Recipe content itself comes from the `recipes` collection, not from
 * config.
 */

import { siteConfig } from "@/config/site";

export const home = {
  /**
   * Full homepage title, declared here like every other page declares its
   * own. Inner pages pass a bare title and the layout suffixes
   * `| Culinária` via `buildPageTitle`; the homepage is already complete,
   * so the helper passes it through untouched.
   */
  title: `${siteConfig.siteName} | ${siteConfig.siteTagline}`,
};

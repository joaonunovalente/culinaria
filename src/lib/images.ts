/**
 * Intrinsic dimensions for `public/images/*`, measured once so every `<img>`
 * can carry `width`/`height` and avoid CLS. Portraits keep their ratio via
 * CSS `object-fit`. Add an entry here when a new image is published; unknown
 * paths fall back to 3:2 so a missing entry never breaks the layout.
 */
const DIMENSIONS: Record<string, { width: number; height: number }> = {
  "contact-photo.webp": { width: 900, height: 1120 },
  "sopa-abobora.jpg": { width: 1200, height: 800 },
  "torradas-abacate.jpg": { width: 1200, height: 1200 },
  "pasta-tomate.jpg": { width: 1200, height: 801 },
  "salada-arco-iris.jpg": { width: 1200, height: 800 },
  "pizza-caseira.jpg": { width: 1200, height: 1450 },
  "bolo-chocolate.jpg": { width: 1200, height: 882 },
  "brownie-nozes.jpg": { width: 1200, height: 1500 },
  "crepes-frutas.jpg": { width: 1200, height: 800 },
  "limonada-menta.jpg": { width: 1200, height: 1800 },
  "organizacao-cozinha.jpg": { width: 1200, height: 800 },
  "temporada-produtos.jpg": { width: 1200, height: 719 },
  "cafe-da-manha.jpg": { width: 1200, height: 817 },
};

const FALLBACK = { width: 1200, height: 800 };

/** Intrinsic size for a `/images/*` path, falling back to 3:2. */
export const imageSize = (src: string) => {
  const base = src.split("/").pop() ?? src;
  return DIMENSIONS[base] ?? FALLBACK;
};

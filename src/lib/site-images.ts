/**
 * Curated real photography for ZAYUNE editorial surfaces.
 * Sources: Pexels (primary) + Unsplash — local files in /public/editorial/
 * so the store never depends on remote hotlinks.
 */

const e = (file: string) => `/editorial/${file}`;

export const siteImages = {
  /** Full-bleed homepage hero slides */
  hero: {
    sweaterStack: e("hero-sweater-stack.jpg"),
    handsYarn: e("hero-hands-yarn.jpg"),
    scarfFold: e("hero-scarf-fold.jpg"),
    crochetFlowers: e("hero-crochet-flowers.jpg"),
    knitWindow: e("hero-knit-window.jpg"),
    yarnBasket: e("hero-yarn-basket.jpg"),
  },
  /** Collection / shop-by-piece tiles */
  banners: {
    sweaters: e("banner-sweater-beige.jpg"),
    baby: e("blog-baby-blanket.jpg"),
    bags: e("banner-crochet-bags.jpg"),
    beanies: e("blog-winter-beanie.jpg"),
    flowers: e("banner-crochet-flowers.jpg"),
    yarnBook: e("banner-yarn-book.jpg"),
    scarfStool: e("banner-scarf-stool.jpg"),
  },
  /** Journal covers */
  journal: {
    mehndiGajra: e("blog-mehndi-florals.jpg"),
    winterBeanies: e("blog-winter-beanie.jpg"),
    washCare: e("blog-care-yarn.jpg"),
    winterGifts: e("blog-pink-yarn.jpg"),
    butterflyStyle: e("blog-sweater-stack.jpg"),
    grannyBags: e("banner-crochet-bags.jpg"),
    baby: e("blog-baby-blanket.jpg"),
  },
  /** About / founders / studio story */
  studio: {
    yarnBalls: e("banner-yarn-basket.jpg"),
    handsCraft: e("studio-hands-blanket.jpg"),
    flowersBook: e("studio-crochet-flowers.jpg"),
    woolHands: e("studio-wool-hands.jpg"),
    yarnBook: e("banner-yarn-book.jpg"),
  },
} as const;

export function img(
  url: string,
  alt: string,
  kind = "hero",
  sortOrder = 0,
  id = ""
) {
  return { id, url, alt, kind, sortOrder, productId: "" };
}

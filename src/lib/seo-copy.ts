import { siteConfig, studioLocationLine } from "@/lib/site";

/** Shared keyword copy for brand + collection pages. */
export const brandFaqs = [
  {
    question: "Where can I buy handmade crochet beanies in Pakistan?",
    answer: `ZAYUNE makes handmade crochet beanies, scarves, gloves, sweaters, and winter pieces in ${studioLocationLine()}. Shop online or WhatsApp ${siteConfig.phoneDisplay}.`,
  },
  {
    question: "Do you make crochet gajras and hair clips for mehndi?",
    answer:
      "Yes — handmade crochet gajras and flower hair clips are part of our Mehndi Edit and Winter Special, finished by hand in Rawalpindi.",
  },
  {
    question: "Can I order custom crochet colors?",
    answer:
      "Custom colorways and one-of-a-kind crochet requests stay open year-round. Share your idea on the Custom orders page or WhatsApp the studio for a quote.",
  },
  {
    question: "What does ZAYUNE make?",
    answer:
      "Handmade crochet clothing and accessories: butterfly sweaters, granny cardigans, baby blankets, amigurumi, beanies, scarves, gajras, flower clips, market bags, cozies, and soft home gifts.",
  },
];

export const collectionSeo: Record<
  string,
  { h1Extra: string; body: string; keywords: string[] }
> = {
  "sweaters-cardigans": {
    h1Extra: "Handmade crochet sweaters & butterfly sweaters Pakistan",
    body: `Shop handmade crochet sweaters and cardigans from ZAYUNE in ${studioLocationLine()}. Our Atelier edit includes the signature tapestry Butterfly Crochet Sweater with monarch-wing colourwork, plus granny-square cardigans finished stitch by stitch in the studio.\n\nPieces are made to order in soft yarn with tidy seams and nationwide shipping across Pakistan. Message preferred size and colour on WhatsApp after checkout. Care: gentle hand wash, reshape flat, avoid high heat. Ideal as a winter layer, gift, or statement wedding-season cover.`,
    keywords: [
      "butterfly crochet sweater Pakistan",
      "monarch butterfly crochet sweater",
      "tapestry crochet sweater",
      "handmade butterfly wing sweater",
      "crochet sweater Rawalpindi",
    ],
  },
  "beanies-hats": {
    h1Extra: "Handmade crochet beanies & slouchy hats Pakistan",
    body: `Shop handmade crochet beanies, slouchy hats, messy-bun beanies, and balaclava hoods from ZAYUNE in ${studioLocationLine()}. Winter bestsellers with wide colorways, seasonal pricing, and guest checkout.\n\nMost beanies ship from ready stock; special colours are made to order. Soft acrylic or cotton blends with ribbed brims finished by hand. Sizes lean adult-universal — ask for kids sizing on WhatsApp. Care: cool hand wash and dry flat. Bundle with a scarf for gifting.`,
    keywords: [
      "crochet beanie Pakistan",
      "handmade slouchy hat",
      "winter beanie Rawalpindi",
      "kids crochet beanie Pakistan",
      "crochet bucket hat Pakistan",
    ],
  },
  "scarves-mufflers": {
    h1Extra: "Chunky crochet scarves & mufflers Pakistan",
    body: `Oversized handmade crochet scarves, mufflers, infinity loops, and soft stoles from ZAYUNE — cozy winter layers that photograph well and bundle with a beanie.\n\nDesigned and finished by hand in Rawalpindi with generous length and even tension. Choose chunky wraps for cold days or a lighter stole for evenings. Care: gentle wash, dry flat, store folded. Ships nationwide; gift notes available at checkout.`,
    keywords: [
      "chunky crochet scarf Pakistan",
      "handmade muffler",
      "winter scarf Rawalpindi",
    ],
  },
  "gloves-warmers": {
    h1Extra: "Fingerless gloves & hand warmers Pakistan",
    body: `Handmade crochet fingerless gloves and hand warmers from ZAYUNE — practical winter gifts that keep phones and keys easy to use.\n\nFinished in soft yarn with tidy cuffs in Satellite Town, Rawalpindi. Adult sizes with colour options; custom pairs on request. Care: hand wash cool and dry flat. Pair with a beanie or scarf for a ready gift set.`,
    keywords: [
      "fingerless gloves crochet Pakistan",
      "hand warmers handmade",
      "winter gift gloves",
    ],
  },
  "ponchos-shrugs": {
    h1Extra: "Handmade crochet ponchos & shrugs Pakistan",
    body: `Premium crochet ponchos and shrugs from ZAYUNE for winter outfits and wedding-season dinners. Made to order in Satellite Town, Rawalpindi with careful drape and clean edges.\n\nShare preferred length and colour on WhatsApp after checkout. Soft yarn layers that sit over kurtas or western wear. Care: gentle wash, reshape while damp. Nationwide shipping across Pakistan.`,
    keywords: [
      "crochet poncho Pakistan",
      "handmade shrug",
      "winter wedding layer",
    ],
  },
  "ear-warmers": {
    h1Extra: "Crochet ear warmers & headbands Pakistan",
    body: `Light handmade ear warmers and headbands from ZAYUNE — ideal winter add-ons and first-time gifts that ship easily across Pakistan.\n\nSoft yarn, tidy joins, and colourways that match our beanies. One-size stretch fit for most adults. Care: cool hand wash, dry flat. Add to a beanie order for a matching set.`,
    keywords: [
      "crochet ear warmer Pakistan",
      "handmade headband",
      "winter add-on",
    ],
  },
  "boot-cuffs": {
    h1Extra: "Handmade crochet boot cuffs Pakistan",
    body: `Crochet boot cuffs and soft leg warmers from ZAYUNE — a niche winter accessory with almost no local competition online.\n\nRibbed edges, soft yarn, and pair packing ready for gifts. Adult sizes; custom lengths on request. Care: hand wash and dry flat. Wear over boots, with skirts, or as lounge warmers.`,
    keywords: [
      "crochet boot cuffs Pakistan",
      "boot toppers handmade",
      "winter boot cuffs",
    ],
  },
  mehndi: {
    h1Extra: "Mehndi crochet gajras & clips Pakistan",
    body: `Handmade crochet gajras and flower hair clips from ZAYUNE for mehndi season — colour-forward floral pieces finished by hand in Rawalpindi.\n\nChoose bold mehndi tones or soft pastels; clips pin into braids and buns, gajras wrap for wrists or hair. Light to ship and gift-ready. Spot clean only; store dry. Pair with walima ivory pieces for a full wedding-week look.`,
    keywords: [
      "crochet gajra mehndi",
      "mehndi crochet accessories",
      "handmade gajra Pakistan",
      "gajra for mehndi",
    ],
  },
  walima: {
    h1Extra: "Walima crochet accessories Pakistan",
    body: `Soft ivory crochet gajras and shawl accents from ZAYUNE for walima evenings — quiet handmade florals that photograph cleanly against formal wear.\n\nFinished in soft neutrals in Rawalpindi. Spot clean and store flat. Order ahead of wedding week for made-to-order colour matches.`,
    keywords: [
      "ivory crochet gajra",
      "walima crochet accessories",
      "crochet shawl pin",
    ],
  },
  "hair-accessories": {
    h1Extra: "Crochet flower hair clips & gajras Pakistan",
    body: `Handmade crochet flower hair clips and gajras from ZAYUNE for everyday wear and mehndi or wedding functions.\n\nSets and singles available — clips for quick styling, gajras for fuller floral looks. Soft yarn petals with secure findings. Spot clean only. Shop the Mehndi Edit for event colourways or request a custom palette on WhatsApp.`,
    keywords: [
      "crochet flower hair clip",
      "handmade gajra Pakistan",
      "mehndi hair accessories",
    ],
  },
  "ornaments-gifts": {
    h1Extra: "Mini crochet ornaments & gift toppers",
    body: `Mini handmade crochet ornaments, flower bouquets, and gift toppers from ZAYUNE — light to ship for Christmas, New Year, and small celebrations.\n\nPackable, colourful, and finished by hand in Rawalpindi. Spot clean; keep dry. Add to winter orders as stocking fillers or desk gifts.`,
    keywords: [
      "crochet ornaments set",
      "gift toppers handmade",
      "christmas crochet Pakistan",
    ],
  },
  "bags-pouches": {
    h1Extra: "Handmade crochet tote bags & pouches Pakistan",
    body: `Chunky crochet totes, granny market bags, bridal soft clutches, AirPods cases, and laptop sleeves from ZAYUNE — everyday carry with handmade texture.\n\nFinished in Rawalpindi with reinforced joins where needed. Market bags pack flat; cases fit common device sizes (confirm on WhatsApp if unsure). Spot clean or gentle wash; reshape while damp. Strong gifting picks for students and wedding guests.`,
    keywords: [
      "crochet tote bag Pakistan",
      "handmade pouch",
      "granny square bag",
    ],
  },
  "baby-kids": {
    h1Extra: "Handmade crochet baby blankets & kids gifts Pakistan",
    body: `Shop soft handmade crochet baby blankets, loveys, and amigurumi gifts from ZAYUNE in ${studioLocationLine()} — shower-ready pieces with nationwide shipping.\n\nBaby-soft yarns, tidy edges, and gift-ready finish. Lovey and stroller sizes available on request. Amigurumi toys are decorative/cuddle pieces for older kids — not for unsupervised infants under 3. Care: gentle wash, dry flat. Perfect for baby showers and first winters.`,
    keywords: [
      "crochet baby blanket Pakistan",
      "handmade lovey Pakistan",
      "amigurumi bunny Pakistan",
      "baby shower crochet gift",
    ],
  },
  "home-desk": {
    h1Extra: "Handmade crochet coasters, cup cozies & desk gifts",
    body: `Handmade crochet home and desk gifts from ZAYUNE — coaster sets, cup cozies, and soft desk accents finished in Rawalpindi.\n\nPractical everyday pieces with tidy stitches and giftable colour sets. Spot clean or gentle wash; dry flat. Pair with a market bag or AirPods case for a ready desk-and-carry gift.`,
    keywords: [
      "crochet coasters Pakistan",
      "crochet cup cozy",
      "handmade laptop sleeve crochet",
      "crochet AirPods case Pakistan",
    ],
  },
  "tops-layers": {
    h1Extra: "Handmade crochet tops & light layers Pakistan",
    body: `Shop cropped crochet covers and light handmade layers from ZAYUNE — statement pieces made to order in Rawalpindi.\n\nOpen stitches for warmer weather layering over tanks or kurtis. Share size notes on WhatsApp after checkout. Care: gentle wash, dry flat, store folded. Ships nationwide across Pakistan.`,
    keywords: [
      "crochet crop top Pakistan",
      "handmade crochet cover top",
      "light crochet layer Pakistan",
    ],
  },
  "custom-orders": {
    h1Extra: "Custom crochet orders Pakistan",
    body: `Request custom crochet colorways and one-of-a-kind pieces from ZAYUNE — sweaters, accessories, baby gifts, and event florals. Quote first, then we make by hand in Rawalpindi.\n\nShare inspiration photos, colours, and timing. Most customs take about 7–14 days after approval. Nationwide shipping; WhatsApp updates while we make.`,
    keywords: [
      "custom crochet orders Pakistan",
      "made to order crochet Pakistan",
      "custom handmade accessories Pakistan",
    ],
  },
};

export const shopIntro = `Shop handmade crochet clothing and accessories from ZAYUNE in ${studioLocationLine()}. We make butterfly sweaters, granny cardigans, beanies, chunky scarves, fingerless gloves, gajras, flower hair clips, baby blankets, amigurumi, granny market bags, cozies, and soft home gifts — finished stitch by stitch in our Rawalpindi studio.

Most winter accessories ship from ready stock; sweaters, baby blankets, and custom colourways are made to order with clear lead times at checkout. Yarns are chosen for hand-feel and shape — soft acrylic and cotton blends with tidy edges. Adult-universal fits are standard; message WhatsApp for kids sizes, sleeve length, or palette matches.

Care is simple: cool hand wash or gentle cycle in a bag, reshape flat, and avoid high heat. Pieces are gift-ready for winter, mehndi week, baby showers, and desk surprises. Seasonal sale prices show the current price beside the marked-was amount · WELCOME10 for new customers · WINTER5 at checkout. We ship nationwide across Pakistan.`;

export const homeSeoParagraphs = [
  `ZAYUNE is a handmade crochet studio in ${studioLocationLine()}. We make crochet clothing and accessories — butterfly sweaters, granny cardigans, baby blankets, amigurumi, granny bags, beanies, scarves, gajras, cozies, and soft home gifts.`,
  `Every piece is finished by hand with clear checkout, guest shopping, custom colourways, and WhatsApp support on ${siteConfig.phoneDisplay}. We ship nationwide across Pakistan.`,
];

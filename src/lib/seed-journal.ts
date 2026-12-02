/**
 * Seed starter journal guides + a few approved reviews.
 */
import { PrismaClient } from "@prisma/client";

const posts = [
  {
    title: "How to wear a mehndi gajra",
    slug: "how-to-wear-a-mehndi-gajra",
    excerpt:
      "Simple ways to style a handmade crochet gajra for mehndi — on the wrist, in a bun, or paired with clips.",
    coverImage: "/editorial/blog-mehndi-florals.jpg",
    coverAlt: "Handmade crochet floral arrangements for mehndi styling",
    seoTitle: "How to Wear a Mehndi Gajra | ZAYUNE Journal",
    seoDescription:
      "Learn how to wear a handmade crochet mehndi gajra — wrist, bun, and clip pairings from ZAYUNE Pakistan.",
    tags: ["mehndi", "gajra", "styling"],
    body: `A crochet gajra is light, colourful, and easy to restyle through mehndi day. Start with a clean, dry base — lotion-free wrists and hair so the yarn stays neat in photos.

For wrists, wrap once or twice and tuck the end under a snug loop. Keep it above henna so wet paste does not stain the yarn. For hair, pin through the centre with two bobby pins so the flowers sit forward of the bun or braid.

Pair a gajra with two or three flower clips on the opposite side for balance. Soft pastels read gentle for day; brighter marigold and fuchsia pop under evening lights. Spot-clean only after the function, then store flat in a dry box.

Shop the Mehndi Edit for ready colourways, or WhatsApp ZAYUNE for a custom palette that matches your outfit.`,
  },
  {
    title: "Best winter beanies in Pakistan — what to look for",
    slug: "best-winter-beanies-pakistan",
    excerpt:
      "Fit, yarn, brim, and colour tips for buying a handmade crochet beanie that actually gets worn all season.",
    coverImage: "/editorial/blog-winter-beanie.jpg",
    coverAlt: "Soft winter beanie in natural light — handmade crochet guide",
    seoTitle: "Best Winter Beanies in Pakistan | ZAYUNE Journal",
    seoDescription:
      "What to look for in a winter crochet beanie in Pakistan — fit, yarn, brim, and gifting tips from ZAYUNE Rawalpindi.",
    tags: ["winter", "beanie", "buying guide"],
    body: `A good winter beanie should stay on in wind, feel soft on the forehead, and match the scarves you already own. Handmade crochet gives you that soft structure without the stiff factory feel.

Look for a ribbed brim that recovers after wear, even crown decreases, and yarn that is warm but not itchy. Adult-universal sizing works for most; ask for kids sizing if you need a tighter crown.

Colour matters for gifting — camel, ivory, charcoal, and blush cover most winter outfits in Pakistan. Bundle a beanie with a chunky muffler if you want a ready set.

ZAYUNE finishes beanies by hand in Satellite Town, Rawalpindi, with seasonal pricing and nationwide shipping. Browse Beanies & Hats when you are ready.`,
  },
  {
    title: "How to wash handmade crochet items",
    slug: "how-to-wash-handmade-crochet",
    excerpt:
      "Gentle care that keeps stitches tidy — hand wash, reshape, and store tips for beanies, scarves, and gajras.",
    coverImage: "/editorial/blog-care-yarn.jpg",
    coverAlt: "Yarn, crochet flowers and tea — gentle crochet care mood",
    seoTitle: "How to Wash Handmade Crochet | ZAYUNE Journal",
    seoDescription:
      "How to wash handmade crochet beanies, scarves, and gajras — cool water, reshape flat, and storage tips from ZAYUNE.",
    tags: ["care", "crochet", "washing"],
    body: `Crochet lasts longer when you wash it gently. Use cool water and a mild detergent. Squeeze — never wring — then roll the piece in a towel to remove water.

Reshape while damp: smooth the brim of a beanie, straighten scarf ends, and flatten gajra petals. Dry flat away from direct sun and heaters. High heat and tumble dryers can shrink or fuzz soft yarn.

For florals and bridal pieces, spot-clean first. Store dry, folded or in a box, away from mothballs that leave a strong scent. If a piece stretches, a light reshape after washing usually brings it back.

When in doubt, WhatsApp the studio with a photo — we will tell you the safest method for that yarn.`,
  },
  {
    title: "Crochet gift ideas for winter in Pakistan",
    slug: "crochet-gift-ideas-winter-pakistan",
    excerpt:
      "Giftable handmade crochet under common budgets — beanies, scarves, baby loveys, cozies, and mehndi florals.",
    coverImage: "/editorial/blog-pink-yarn.jpg",
    coverAlt: "Soft pink yarn and needles — winter crochet gift ideas",
    seoTitle: "Crochet Gift Ideas for Winter Pakistan | ZAYUNE",
    seoDescription:
      "Handmade crochet gift ideas for winter in Pakistan — beanies, scarves, baby blankets, cozies, and mehndi florals from ZAYUNE.",
    tags: ["gifts", "winter", "pakistan"],
    body: `Winter is the easiest season to gift crochet in Pakistan. Warm pieces feel useful immediately, and light accessories ship without drama.

Under a smaller budget, think flower clips, cup cozies, or coaster sets. Mid-range favourites are beanies, fingerless gloves, and infinity scarves. For a larger gesture, choose a chunky muffler, granny market bag, baby blanket lovey, or made-to-order sweater.

Add a short note at checkout and we pack with care. Custom colourways work well when you know the recipient's wardrobe — share a photo on WhatsApp and we will quote first.

Browse the full shop or jump to Baby & Kids, Beanies, and Bags for ready gift paths.`,
  },
  {
    title: "Butterfly crochet sweater — what makes the style",
    slug: "butterfly-crochet-sweater-style",
    excerpt:
      "Why tapestry monarch-wing colourwork stands out, and how to wear a handmade butterfly sweater in Pakistan.",
    coverImage: "/editorial/blog-sweater-stack.jpg",
    coverAlt: "Stack of cozy knitted sweaters in soft light",
    seoTitle: "Butterfly Crochet Sweater Style Guide | ZAYUNE",
    seoDescription:
      "What makes a tapestry butterfly crochet sweater special — monarch wing colourwork, fit notes, and styling from ZAYUNE.",
    tags: ["sweater", "butterfly", "atelier"],
    body: `A butterfly crochet sweater is not lace appliqué on a cardigan — the look that shops well is tapestry colourwork where wing shapes are built into the fabric with black, orange, and white yarn.

Wear it over a simple tee or kurta so the wings stay the focus. Straight jeans or a long skirt keep the silhouette calm. Because pieces are made to order, share size notes on WhatsApp after checkout.

Care is gentle: cool wash, reshape flat, dry away from heat. Store folded so the colourwork does not stretch on a hanger.

See the Butterfly Crochet Sweater on the shop when you are ready to order.`,
  },
  {
    title: "Granny square bags — everyday carry with handmade texture",
    slug: "granny-square-bags-everyday-carry",
    excerpt:
      "How a crochet market tote earns a spot in daily rotation — packing, care, and colour tips.",
    coverImage: "/editorial/banner-crochet-bags.jpg",
    coverAlt: "Beige and white handmade crochet bags — everyday carry",
    seoTitle: "Granny Square Crochet Bags Pakistan | ZAYUNE Journal",
    seoDescription:
      "Why granny square crochet market bags work for everyday carry in Pakistan — packing, care, and colour tips from ZAYUNE.",
    tags: ["bags", "granny square", "everyday"],
    body: `Granny square market bags pack flat, stretch for bazaar runs, and still look intentional with jeans or a lawn suit. Choose cream-and-sage for quiet outfits, or terracotta accents when you want more colour.

Do not overload past what the handles feel comfortable with. Spot-clean the body, reshape while damp, and let it dry open so squares stay even.

Pair with a small pouch or AirPods case from the same edit for a matching handmade set. Shop Bags & Pouches for the current granny market tote and soft clutches.`,
  },
];

export async function seedJournalContent(prisma: PrismaClient) {
  let postsUpserted = 0;
  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        body: post.body,
        coverImage: post.coverImage,
        coverAlt: post.coverAlt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        tags: post.tags,
        published: true,
        publishedAt: new Date(),
      },
      create: {
        ...post,
        published: true,
        publishedAt: new Date(),
      },
    });
    postsUpserted += 1;
  }

  const reviewTargets = await prisma.product.findMany({
    where: {
      slug: {
        in: [
          "crochet-beanie-slouchy-hat",
          "chunky-crochet-scarf-muffler",
          "butterfly-crochet-sweater",
          "soft-baby-blanket-lovey",
        ],
      },
      published: true,
    },
    select: { id: true, slug: true },
  });

  const bySlug = new Map(reviewTargets.map((p) => [p.slug, p.id]));
  const sampleReviews = [
    {
      slug: "crochet-beanie-slouchy-hat",
      authorName: "Ayesha R.",
      rating: 5,
      title: "Soft and actually warm",
      body: "Ordered the camel beanie for my brother — fit is great and the brim holds shape. Shipping to Lahore was quick.",
    },
    {
      slug: "chunky-crochet-scarf-muffler",
      authorName: "Hassan M.",
      rating: 5,
      title: "Perfect winter gift",
      body: "The oatmeal muffler looks expensive in person. Wrapped once and it still felt cozy on a Rawalpindi evening.",
    },
    {
      slug: "butterfly-crochet-sweater",
      authorName: "Sara K.",
      rating: 5,
      title: "Wings look handmade, not printed",
      body: "The tapestry butterfly wings are the reason I ordered. Took the made-to-order time but worth waiting.",
    },
    {
      slug: "soft-baby-blanket-lovey",
      authorName: "Fatima N.",
      rating: 5,
      title: "Lovely shower gift",
      body: "Bought the ivory lovey for a cousin's baby shower. Soft edges and tidy finish — everyone asked where it was from.",
    },
  ];

  let reviewsCreated = 0;
  for (const sample of sampleReviews) {
    const productId = bySlug.get(sample.slug);
    if (!productId) continue;
    const existing = await prisma.review.findFirst({
      where: {
        productId,
        authorName: sample.authorName,
        title: sample.title,
      },
    });
    if (existing) continue;
    await prisma.review.create({
      data: {
        productId,
        authorName: sample.authorName,
        rating: sample.rating,
        title: sample.title,
        body: sample.body,
        approved: true,
      },
    });
    reviewsCreated += 1;
  }

  return { postsUpserted, reviewsCreated };
}

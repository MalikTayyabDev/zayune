import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal — Crochet Guides & Studio Notes",
  description:
    "Read ZAYUNE journal guides on mehndi gajras, winter beanies, crochet care, and handmade gifting from Rawalpindi, Pakistan.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="container-content py-14 sm:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Journal"
        title="Guides & studio notes"
        description="Practical crochet guides for Pakistan shoppers — how to wear, wash, gift, and style handmade pieces from ZAYUNE."
        accent="star"
      />

      {posts.length === 0 ? (
        <p className="mt-12 max-w-xl text-sm text-aubergine/65">
          New guides are on the way. Meanwhile browse the{" "}
          <Link href="/shop" className="text-copper hover:underline">
            shop
          </Link>{" "}
          or follow{" "}
          <Link href="/about" className="text-copper hover:underline">
            the studio story
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/journal/${post.slug}`}
                className="group block h-full border border-stone/80 bg-porcelain transition-colors hover:border-brass/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone/30">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-stone/40 via-porcelain to-sage/20" />
                  )}
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-nav text-aubergine/40">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("en-PK", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "Journal"}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-aubergine group-hover:text-copper">
                    {post.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-aubergine/65">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-block text-nav text-copper">
                    Read guide →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

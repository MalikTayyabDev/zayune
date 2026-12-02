import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getPostBySlug, getPublishedPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Journal" };
  return pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/journal/${post.slug}`,
    image: post.coverImage || "/og.png",
    absoluteTitle: Boolean(post.seoTitle?.match(/zayune/i)),
  });
}

export default async function JournalPostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const paragraphs = post.body.split(/\n\n+/).filter(Boolean);
  const base = siteConfig.url.replace(/\/$/, "");
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage
      ? post.coverImage.startsWith("http")
        ? post.coverImage
        : `${base}${post.coverImage}`
      : `${base}/og.png`,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: "ZAYUNE",
    },
    publisher: {
      "@type": "Organization",
      name: "ZAYUNE",
      logo: {
        "@type": "ImageObject",
        url: `${base}/logo.png`,
      },
    },
    mainEntityOfPage: `${base}/journal/${post.slug}`,
  };

  return (
    <article className="container-content py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: post.title, path: `/journal/${post.slug}` },
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-8 text-nav text-aubergine/45">
        <Link href="/journal" className="hover:text-copper">
          Journal
        </Link>
        <span className="mx-2">/</span>
        <span className="text-aubergine/70">{post.title}</span>
      </nav>

      <header className="mx-auto max-w-2xl">
        <p className="text-nav text-aubergine/45">
          {post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString("en-PK", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "Journal"}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-aubergine sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-aubergine/70 sm:text-lg">
          {post.excerpt}
        </p>
      </header>

      {post.coverImage && (
        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-3xl overflow-hidden bg-stone/30">
          <Image
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose-zayune mx-auto mt-10 max-w-2xl space-y-5 text-sm leading-relaxed text-aubergine/75 sm:text-base">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 48)}>{p}</p>
        ))}
      </div>

      {post.tags.length > 0 && (
        <ul className="mx-auto mt-12 flex max-w-2xl flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="border border-stone/80 px-3 py-1 text-[10px] uppercase tracking-nav text-aubergine/50"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="mx-auto mt-14 max-w-2xl border-t border-stone/70 pt-8">
        <Link href="/journal" className="text-nav text-copper hover:text-aubergine">
          ← All journal guides
        </Link>
        <p className="mt-4 text-sm text-aubergine/65">
          Ready to shop?{" "}
          <Link href="/shop" className="text-copper hover:underline">
            Browse handmade crochet
          </Link>{" "}
          or{" "}
          <Link href="/custom" className="text-copper hover:underline">
            request a custom piece
          </Link>
          .
        </p>
      </div>
    </article>
  );
}

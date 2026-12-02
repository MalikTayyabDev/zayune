import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMetaInput = {
  /** Page title without brand suffix — template adds " · ZAYUNE". */
  title: string;
  description: string;
  /** Path only, e.g. `/about` or `/`. */
  path: string;
  image?: string;
  noIndex?: boolean;
  /** Skip the root title template (homepage / titles that already include the brand). */
  absoluteTitle?: boolean;
  /** Ignored — Google does not use meta keywords; kept optional for call-site compat. */
  keywords?: string[];
};

export function absoluteUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Consistent title, description, self-canonical, and social tags. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noIndex,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image || "/og.png";
  const twitterHandle = siteConfig.instagramHandle.replace(/^@/, "");

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} · ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: `@${twitterHandle}`,
      creator: `@${twitterHandle}`,
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false },
          },
        }
      : {}),
  };
}

export const noIndexRobots: Metadata["robots"] = {
  index: false,
  follow: false,
  googleBot: { index: false, follow: false },
};

import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

export type BlogPostListItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  coverAlt: string | null;
  tags: string[];
  publishedAt: Date | null;
  updatedAt: Date;
};

export async function getPublishedPosts(): Promise<BlogPostListItem[]> {
  if (isDemoMode()) return [];
  return prisma.blogPost.findMany({
    where: { published: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
      coverAlt: true,
      tags: true,
      publishedAt: true,
      updatedAt: true,
    },
  });
}

export async function getPostBySlug(slug: string) {
  if (isDemoMode()) return null;
  return prisma.blogPost.findFirst({
    where: { slug, published: true },
  });
}

export async function getAllPostsAdmin() {
  if (isDemoMode()) return [];
  return prisma.blogPost.findMany({
    orderBy: [{ updatedAt: "desc" }],
  });
}

export function slugifyTitle(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

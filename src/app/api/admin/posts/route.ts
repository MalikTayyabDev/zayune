import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { slugifyTitle } from "@/lib/blog";
import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";
import { revalidateSitemaps } from "@/lib/sitemap-data";

const schema = z.object({
  title: z.string().min(3),
  slug: z.string().min(2).optional().nullable(),
  excerpt: z.string().min(10),
  body: z.string().min(40),
  coverImage: z.string().optional().nullable(),
  coverAlt: z.string().optional().nullable(),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().default(false),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as { role?: string }).role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (isDemoMode()) return NextResponse.json({ posts: [] });
  const posts = await prisma.blogPost.findMany({
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as { role?: string }).role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (isDemoMode()) {
    return NextResponse.json(
      { error: "Journal posts require a live database." },
      { status: 400 }
    );
  }

  try {
    const data = schema.parse(await request.json());
    const slug =
      (data.slug?.trim() || slugifyTitle(data.title)).replace(/^\/+|\/+$/g, "") ||
      slugifyTitle(data.title);

    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "A post with this slug already exists." },
        { status: 400 }
      );
    }

    const post = await prisma.blogPost.create({
      data: {
        title: data.title.trim(),
        slug,
        excerpt: data.excerpt.trim(),
        body: data.body.trim(),
        coverImage: data.coverImage?.trim() || null,
        coverAlt: data.coverAlt?.trim() || null,
        seoTitle: data.seoTitle?.trim() || null,
        seoDescription: data.seoDescription?.trim() || null,
        tags: data.tags?.map((t) => t.trim()).filter(Boolean) || [],
        published: data.published,
        publishedAt: data.published ? new Date() : null,
      },
    });

    await revalidateSitemaps().catch(() => null);
    return NextResponse.json({ post });
  } catch (error) {
    console.error("[admin/posts POST]", error);
    return NextResponse.json(
      {
        error: "Unable to create post",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 }
    );
  }
}

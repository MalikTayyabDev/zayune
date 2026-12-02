import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  productId: z.string().min(1),
  authorName: z.string().min(2),
  authorEmail: z.string().email().optional().nullable(),
  rating: z.number().int().min(1).max(5),
  title: z.string().optional().nullable(),
  body: z.string().min(10),
  approved: z.boolean().default(true),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as { role?: string }).role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (isDemoMode()) return NextResponse.json({ reviews: [] });

  const reviews = await prisma.review.findMany({
    orderBy: [{ approved: "asc" }, { createdAt: "desc" }],
    include: {
      product: { select: { id: true, name: true, slug: true } },
    },
  });
  return NextResponse.json({ reviews });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as { role?: string }).role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (isDemoMode()) {
    return NextResponse.json(
      { error: "Reviews require a live database." },
      { status: 400 }
    );
  }

  try {
    const data = schema.parse(await request.json());
    const product = await prisma.product.findUnique({
      where: { id: data.productId },
      select: { id: true },
    });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const review = await prisma.review.create({
      data: {
        productId: data.productId,
        authorName: data.authorName.trim(),
        authorEmail: data.authorEmail?.trim() || null,
        rating: data.rating,
        title: data.title?.trim() || null,
        body: data.body.trim(),
        approved: data.approved,
      },
    });
    return NextResponse.json({ review });
  } catch (error) {
    console.error("[admin/reviews POST]", error);
    return NextResponse.json(
      {
        error: "Unable to create review",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 }
    );
  }
}

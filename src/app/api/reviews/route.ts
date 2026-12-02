import { NextResponse } from "next/server";
import { z } from "zod";
import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  productId: z.string().min(1),
  authorName: z.string().min(2).max(80),
  authorEmail: z.string().email().optional().nullable(),
  rating: z.number().int().min(1).max(5),
  title: z.string().max(120).optional().nullable(),
  body: z.string().min(20).max(2000),
});

/** Public review submit — saved as pending until admin approves. */
export async function POST(request: Request) {
  if (isDemoMode()) {
    return NextResponse.json(
      { error: "Reviews are unavailable in demo mode." },
      { status: 400 }
    );
  }

  try {
    const data = schema.parse(await request.json());
    const product = await prisma.product.findFirst({
      where: { id: data.productId, published: true },
      select: { id: true },
    });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await prisma.review.create({
      data: {
        productId: data.productId,
        authorName: data.authorName.trim(),
        authorEmail: data.authorEmail?.trim() || null,
        rating: data.rating,
        title: data.title?.trim() || null,
        body: data.body.trim(),
        approved: false,
      },
    });

    return NextResponse.json({
      ok: true,
      message: "Thanks — your review will appear after approval.",
    });
  } catch (error) {
    console.error("[reviews POST]", error);
    return NextResponse.json(
      {
        error: "Unable to submit review",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 }
    );
  }
}

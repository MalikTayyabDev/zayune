import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  authorName: z.string().min(2).optional(),
  authorEmail: z.string().email().optional().nullable(),
  rating: z.number().int().min(1).max(5).optional(),
  title: z.string().optional().nullable(),
  body: z.string().min(10).optional(),
  approved: z.boolean().optional(),
});

type Params = { params: { id: string } };

export async function PUT(request: Request, { params }: Params) {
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
    const review = await prisma.review.update({
      where: { id: params.id },
      data: {
        ...(data.authorName ? { authorName: data.authorName.trim() } : {}),
        ...(data.authorEmail !== undefined
          ? { authorEmail: data.authorEmail?.trim() || null }
          : {}),
        ...(data.rating !== undefined ? { rating: data.rating } : {}),
        ...(data.title !== undefined
          ? { title: data.title?.trim() || null }
          : {}),
        ...(data.body ? { body: data.body.trim() } : {}),
        ...(data.approved !== undefined ? { approved: data.approved } : {}),
      },
    });
    return NextResponse.json({ review });
  } catch (error) {
    console.error("[admin/reviews PUT]", error);
    return NextResponse.json(
      {
        error: "Unable to update review",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: Request, { params }: Params) {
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

  await prisma.review.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}

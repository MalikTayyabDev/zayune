import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

export async function getApprovedReviewsForProduct(productId: string) {
  if (isDemoMode()) return [];
  return prisma.review.findMany({
    where: { productId, approved: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductReviewStats(productId: string) {
  if (isDemoMode()) {
    return { reviewCount: 0, ratingValue: 0 };
  }
  const agg = await prisma.review.aggregate({
    where: { productId, approved: true },
    _avg: { rating: true },
    _count: { _all: true },
  });
  return {
    reviewCount: agg._count._all,
    ratingValue: agg._avg.rating ? Number(agg._avg.rating.toFixed(1)) : 0,
  };
}

export async function getAllReviewsAdmin() {
  if (isDemoMode()) return [];
  return prisma.review.findMany({
    orderBy: [{ approved: "asc" }, { createdAt: "desc" }],
    include: {
      product: { select: { id: true, name: true, slug: true } },
    },
  });
}

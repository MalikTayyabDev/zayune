import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { ReviewManager } from "@/components/admin/ReviewManager";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { authOptions } from "@/lib/auth";
import { isDemoMode } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";
import { getAllReviewsAdmin } from "@/lib/reviews";

export default async function AdminReviewsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const [reviews, products] = await Promise.all([
    getAllReviewsAdmin(),
    isDemoMode()
      ? Promise.resolve([])
      : prisma.product.findMany({
          where: { published: true },
          orderBy: { name: "asc" },
          select: { id: true, name: true, slug: true },
        }),
  ]);

  return (
    <div className="py-4">
      <SectionHeading
        title="Reviews"
        description="Approve customer reviews or add studio-verified ones. Approved reviews show on product pages and in Product schema."
      />
      <ReviewManager reviews={reviews} products={products} />
    </div>
  );
}

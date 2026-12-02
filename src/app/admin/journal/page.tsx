import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { BlogPostManager } from "@/components/admin/BlogPostManager";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { authOptions } from "@/lib/auth";
import { getAllPostsAdmin } from "@/lib/blog";

export default async function AdminJournalPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const posts = await getAllPostsAdmin();

  return (
    <div className="py-4">
      <SectionHeading
        title="Journal"
        description="Write guides and studio notes. Published posts appear on /journal and in the sitemap."
      />
      <BlogPostManager
        posts={posts.map((p) => ({
          ...p,
          publishedAt: p.publishedAt,
          updatedAt: p.updatedAt,
        }))}
      />
    </div>
  );
}

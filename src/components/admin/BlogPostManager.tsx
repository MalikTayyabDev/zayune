"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  FormCheckbox,
  FormInput,
  FormTextarea,
} from "@/components/ui/FormControls";
import { readApiError } from "@/lib/api-error";
import { slugifyTitle } from "@/lib/blog";

export type AdminBlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverImage: string | null;
  coverAlt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  tags: string[];
  published: boolean;
  publishedAt: string | Date | null;
  updatedAt: string | Date;
};

const emptyForm = {
  title: "",
  slug: "",
  excerpt: "",
  body: "",
  coverImage: "",
  coverAlt: "",
  seoTitle: "",
  seoDescription: "",
  tags: "",
  published: false,
};

export function BlogPostManager({ posts }: { posts: AdminBlogPost[] }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sorted = useMemo(
    () =>
      [...posts].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      ),
    [posts]
  );

  function loadPost(post: AdminBlogPost) {
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      body: post.body,
      coverImage: post.coverImage || "",
      coverAlt: post.coverAlt || "",
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      tags: post.tags.join(", "),
      published: post.published,
    });
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      title: form.title,
      slug: form.slug || slugifyTitle(form.title),
      excerpt: form.excerpt,
      body: form.body,
      coverImage: form.coverImage || null,
      coverAlt: form.coverAlt || null,
      seoTitle: form.seoTitle || null,
      seoDescription: form.seoDescription || null,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      published: form.published,
    };

    const res = await fetch(
      editingId ? `/api/admin/posts/${editingId}` : "/api/admin/posts",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(readApiError(data, "Unable to save post"));
      return;
    }
    resetForm();
    router.refresh();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this journal post?")) return;
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(readApiError(data, "Unable to delete post"));
      return;
    }
    if (editingId === id) resetForm();
    router.refresh();
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        onSubmit={save}
        className="space-y-4 border border-stone bg-porcelain p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl">
            {editingId ? "Edit post" : "New journal post"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-nav text-copper hover:text-aubergine"
            >
              Clear
            </button>
          )}
        </div>

        <label className="block">
          <span className="text-nav text-aubergine/55">Title</span>
          <FormInput
            value={form.title}
            onChange={(e) => {
              const title = e.target.value;
              setForm((f) => ({
                ...f,
                title,
                slug: f.slug && editingId ? f.slug : slugifyTitle(title),
              }));
            }}
            required
          />
        </label>

        <label className="block">
          <span className="text-nav text-aubergine/55">Slug</span>
          <FormInput
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            required
          />
        </label>

        <label className="block">
          <span className="text-nav text-aubergine/55">Excerpt</span>
          <FormTextarea
            value={form.excerpt}
            onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            rows={3}
            required
          />
        </label>

        <label className="block">
          <span className="text-nav text-aubergine/55">
            Body (paragraphs separated by blank lines)
          </span>
          <FormTextarea
            value={form.body}
            onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
            rows={12}
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-nav text-aubergine/55">Cover image URL</span>
            <FormInput
              value={form.coverImage}
              onChange={(e) =>
                setForm((f) => ({ ...f, coverImage: e.target.value }))
              }
              placeholder="/products/..."
            />
          </label>
          <label className="block">
            <span className="text-nav text-aubergine/55">Cover alt text</span>
            <FormInput
              value={form.coverAlt}
              onChange={(e) =>
                setForm((f) => ({ ...f, coverAlt: e.target.value }))
              }
            />
          </label>
        </div>

        <label className="block">
          <span className="text-nav text-aubergine/55">Tags (comma-separated)</span>
          <FormInput
            value={form.tags}
            onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
            placeholder="mehndi, care, winter"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-nav text-aubergine/55">SEO title</span>
            <FormInput
              value={form.seoTitle}
              onChange={(e) =>
                setForm((f) => ({ ...f, seoTitle: e.target.value }))
              }
            />
          </label>
          <label className="block">
            <span className="text-nav text-aubergine/55">SEO description</span>
            <FormInput
              value={form.seoDescription}
              onChange={(e) =>
                setForm((f) => ({ ...f, seoDescription: e.target.value }))
              }
            />
          </label>
        </div>

        <FormCheckbox
          checked={form.published}
          onChange={(e) =>
            setForm((f) => ({ ...f, published: e.target.checked }))
          }
          label="Published (visible on /journal)"
        />

        {error && <p className="text-sm text-copper">{error}</p>}

        <Button type="submit" disabled={loading}>
          {loading ? "Saving…" : editingId ? "Update post" : "Create post"}
        </Button>
      </form>

      <div className="space-y-4">
        <h2 className="font-display text-2xl">All posts ({sorted.length})</h2>
        {sorted.length === 0 && (
          <p className="text-sm text-aubergine/60">No journal posts yet.</p>
        )}
        <ul className="divide-y divide-stone border border-stone">
          {sorted.map((post) => (
            <li key={post.id} className="space-y-2 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-aubergine">{post.title}</p>
                  <p className="mt-1 text-xs text-aubergine/45">
                    /journal/{post.slug} ·{" "}
                    {post.published ? "Published" : "Draft"}
                  </p>
                </div>
                <div className="flex gap-3 text-nav">
                  <button
                    type="button"
                    onClick={() => loadPost(post)}
                    className="text-copper hover:text-aubergine"
                  >
                    Edit
                  </button>
                  {post.published && (
                    <Link
                      href={`/journal/${post.slug}`}
                      className="text-copper hover:text-aubergine"
                      target="_blank"
                    >
                      View
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(post.id)}
                    className="text-copper hover:text-aubergine"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="line-clamp-2 text-sm text-aubergine/65">
                {post.excerpt}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

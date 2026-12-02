"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/components/ui/FormControls";
import { readApiError } from "@/lib/api-error";

type ProductOption = { id: string; name: string; slug: string };

export type AdminReview = {
  id: string;
  productId: string;
  authorName: string;
  authorEmail: string | null;
  rating: number;
  title: string | null;
  body: string;
  approved: boolean;
  createdAt: string | Date;
  product: ProductOption;
};

export function ReviewManager({
  reviews,
  products,
}: {
  reviews: AdminReview[];
  products: ProductOption[];
}) {
  const router = useRouter();
  const [productId, setProductId] = useState(products[0]?.id || "");
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [rating, setRating] = useState("5");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [approved, setApproved] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const pendingCount = useMemo(
    () => reviews.filter((r) => !r.approved).length,
    [reviews]
  );

  async function createReview(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        authorName,
        authorEmail: authorEmail || null,
        rating: Number(rating),
        title: title || null,
        body,
        approved,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(readApiError(data, "Unable to create review"));
      return;
    }
    setAuthorName("");
    setAuthorEmail("");
    setTitle("");
    setBody("");
    setApproved(true);
    router.refresh();
  }

  async function setApproval(id: string, next: boolean) {
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: next }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(readApiError(data, "Unable to update review"));
      return;
    }
    router.refresh();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this review?")) return;
    const res = await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(readApiError(data, "Unable to delete review"));
      return;
    }
    router.refresh();
  }

  return (
    <div className="mt-10 space-y-10">
      <form
        onSubmit={createReview}
        className="grid gap-4 border border-stone bg-porcelain p-6 sm:grid-cols-2"
      >
        <h2 className="font-display text-2xl sm:col-span-2">Add review</h2>

        <label className="block sm:col-span-2">
          <span className="text-nav text-aubergine/55">Product</span>
          <FormSelect
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            required
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </FormSelect>
        </label>

        <label className="block">
          <span className="text-nav text-aubergine/55">Reviewer name</span>
          <FormInput
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </label>
        <label className="block">
          <span className="text-nav text-aubergine/55">Email (optional)</span>
          <FormInput
            type="email"
            value={authorEmail}
            onChange={(e) => setAuthorEmail(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-nav text-aubergine/55">Rating</span>
          <FormSelect
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} star{n === 1 ? "" : "s"}
              </option>
            ))}
          </FormSelect>
        </label>
        <label className="block">
          <span className="text-nav text-aubergine/55">Title (optional)</span>
          <FormInput
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-nav text-aubergine/55">Review</span>
          <FormTextarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            required
          />
        </label>
        <FormCheckbox
          checked={approved}
          onChange={(e) => setApproved(e.target.checked)}
          label="Approved (shows on product page)"
        />
        {error && (
          <p className="text-sm text-copper sm:col-span-2">{error}</p>
        )}
        <div className="sm:col-span-2">
          <Button type="submit" disabled={loading || !productId}>
            {loading ? "Saving…" : "Add review"}
          </Button>
        </div>
      </form>

      <div>
        <h2 className="font-display text-2xl">
          All reviews ({reviews.length}
          {pendingCount > 0 ? ` · ${pendingCount} pending` : ""})
        </h2>
        <ul className="mt-4 divide-y divide-stone border border-stone">
          {reviews.map((review) => (
            <li key={review.id} className="space-y-2 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-aubergine">
                    {review.authorName} · {review.rating}/5
                    {!review.approved && (
                      <span className="ml-2 text-[10px] uppercase tracking-nav text-copper">
                        Pending
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs text-aubergine/45">
                    <Link
                      href={`/product/${review.product.slug}`}
                      className="hover:text-copper"
                    >
                      {review.product.name}
                    </Link>
                  </p>
                </div>
                <div className="flex gap-3 text-nav">
                  {!review.approved ? (
                    <button
                      type="button"
                      onClick={() => setApproval(review.id, true)}
                      className="text-copper hover:text-aubergine"
                    >
                      Approve
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setApproval(review.id, false)}
                      className="text-copper hover:text-aubergine"
                    >
                      Unpublish
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(review.id)}
                    className="text-copper hover:text-aubergine"
                  >
                    Delete
                  </button>
                </div>
              </div>
              {review.title && (
                <p className="text-sm font-medium text-aubergine">
                  {review.title}
                </p>
              )}
              <p className="text-sm text-aubergine/70">{review.body}</p>
            </li>
          ))}
          {reviews.length === 0 && (
            <li className="p-4 text-sm text-aubergine/60">No reviews yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

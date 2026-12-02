"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/components/ui/FormControls";
import { readApiError } from "@/lib/api-error";

export type PublicReview = {
  id: string;
  authorName: string;
  rating: number;
  title: string | null;
  body: string;
  createdAt: string | Date;
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-brass" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="text-aubergine/25">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export function ProductReviews({
  productId,
  productName,
  reviews,
  averageRating,
}: {
  productId: string;
  productName: string;
  reviews: PublicReview[];
  averageRating: number;
}) {
  const router = useRouter();
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [rating, setRating] = useState("5");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        authorName,
        authorEmail: authorEmail || null,
        rating: Number(rating),
        title: title || null,
        body,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(readApiError(data, "Unable to submit review"));
      return;
    }
    setAuthorName("");
    setAuthorEmail("");
    setTitle("");
    setBody("");
    setRating("5");
    setMessage("Thanks — your review will appear after approval.");
    router.refresh();
  }

  return (
    <section className="mt-16 border-t border-stone/70 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-nav text-aubergine/45">Customer reviews</p>
          <h2 className="mt-2 font-display text-3xl text-aubergine">
            Reviews for {productName}
          </h2>
        </div>
        {reviews.length > 0 && (
          <p className="text-sm text-aubergine/65">
            <Stars rating={Math.round(averageRating)} />{" "}
            <span className="ml-2">
              {averageRating.toFixed(1)} · {reviews.length} review
              {reviews.length === 1 ? "" : "s"}
            </span>
          </p>
        )}
      </div>

      <ul className="mt-8 divide-y divide-stone/70 border-y border-stone/70">
        {reviews.map((review) => (
          <li key={review.id} className="py-6">
            <div className="flex flex-wrap items-center gap-3">
              <Stars rating={review.rating} />
              <p className="text-sm font-medium text-aubergine">
                {review.authorName}
              </p>
            </div>
            {review.title && (
              <p className="mt-2 text-sm font-medium text-aubergine">
                {review.title}
              </p>
            )}
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-aubergine/70">
              {review.body}
            </p>
          </li>
        ))}
        {reviews.length === 0 && (
          <li className="py-6 text-sm text-aubergine/60">
            No reviews yet — be the first to share how this piece wears.
          </li>
        )}
      </ul>

      <form
        onSubmit={submit}
        className="mt-10 grid max-w-xl gap-4 border border-stone/80 bg-stone/10 p-6"
      >
        <h3 className="font-display text-2xl text-aubergine">Write a review</h3>
        <label className="block">
          <span className="text-nav text-aubergine/55">Your name</span>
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
        <label className="block">
          <span className="text-nav text-aubergine/55">Your review</span>
          <FormTextarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            required
            minLength={20}
          />
        </label>
        {error && <p className="text-sm text-copper">{error}</p>}
        {message && <p className="text-sm text-sage">{message}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? "Sending…" : "Submit review"}
        </Button>
      </form>
    </section>
  );
}

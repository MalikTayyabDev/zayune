"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CopperStar } from "@/components/brand/CopperStar";
import { Button } from "@/components/ui/Button";
import { FormInput, FormTextarea } from "@/components/ui/FormControls";
import { readApiError } from "@/lib/api-error";
import { cn } from "@/lib/utils";

export type PublicReview = {
  id: string;
  authorName: string;
  rating: number;
  title: string | null;
  body: string;
  createdAt: string | Date;
};

function Stars({
  rating,
  size = "md",
}: {
  rating: number;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-base";
  return (
    <span
      className={cn("inline-flex tracking-[0.12em] text-brass", sizeClass)}
      aria-label={`${rating} out of 5 stars`}
    >
      {"★".repeat(Math.max(0, Math.min(5, rating)))}
      <span className="text-aubergine/20">
        {"★".repeat(Math.max(0, 5 - rating))}
      </span>
    </span>
  );
}

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div
      className="flex items-center gap-1"
      onMouseLeave={() => setHover(0)}
      role="radiogroup"
      aria-label="Rating"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n === 1 ? "" : "s"}`}
          onMouseEnter={() => setHover(n)}
          onFocus={() => setHover(n)}
          onBlur={() => setHover(0)}
          onClick={() => onChange(n)}
          className={cn(
            "px-0.5 text-2xl leading-none transition-colors",
            shown >= n ? "text-brass" : "text-aubergine/20 hover:text-brass/60"
          )}
        >
          ★
        </button>
      ))}
      <span className="ml-3 text-nav text-aubergine/45">
        {value}/5
      </span>
    </div>
  );
}

function formatReviewDate(value: string | Date) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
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
  const [rating, setRating] = useState(5);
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
        rating,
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
    setRating(5);
    setMessage("Thanks — your review will appear after approval.");
    router.refresh();
  }

  return (
    <section className="mt-16 border-t border-stone/70 pt-12 sm:mt-20 sm:pt-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="text-nav inline-flex items-center gap-2 text-aubergine/45">
            <CopperStar size={10} />
            Customer reviews
          </p>
          <h2 className="mt-3 font-display text-3xl text-aubergine sm:text-4xl">
            What buyers say
          </h2>
          <p className="mt-2 text-sm text-aubergine/60">
            Honest notes on {productName} — wear, feel, and gifting.
          </p>
        </div>

        {reviews.length > 0 ? (
          <div className="shrink-0 border border-stone/70 bg-stone/15 px-5 py-4">
            <div className="flex items-center gap-3">
              <p className="font-display text-3xl text-aubergine">
                {averageRating.toFixed(1)}
              </p>
              <div>
                <Stars rating={Math.round(averageRating)} />
                <p className="mt-1 text-[11px] uppercase tracking-nav text-aubergine/45">
                  {reviews.length} review{reviews.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
        <div>
          {reviews.length === 0 ? (
            <div className="border border-dashed border-stone bg-porcelain px-6 py-10 text-center sm:px-10">
              <p className="font-display text-2xl text-aubergine">
                No reviews yet
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-aubergine/60">
                Be the first to share how this piece wears, gifts, or feels in
                person — your note helps the next buyer.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {reviews.map((review) => (
                <li
                  key={review.id}
                  className="border border-stone/80 bg-porcelain px-5 py-5 sm:px-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Stars rating={review.rating} size="sm" />
                      <p className="mt-2 text-sm font-medium text-aubergine">
                        {review.authorName}
                      </p>
                    </div>
                    {formatReviewDate(review.createdAt) ? (
                      <p className="text-[11px] uppercase tracking-nav text-aubergine/40">
                        {formatReviewDate(review.createdAt)}
                      </p>
                    ) : null}
                  </div>
                  {review.title ? (
                    <p className="mt-3 text-sm font-medium text-aubergine">
                      {review.title}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm leading-relaxed text-aubergine/70">
                    {review.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="lg:sticky lg:top-28">
          <form
            onSubmit={submit}
            className="relative overflow-hidden border border-stone/80 bg-gradient-to-b from-stone/25 via-porcelain to-porcelain p-6 sm:p-8"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent"
              aria-hidden
            />
            <p className="text-nav inline-flex items-center gap-2 text-aubergine/45">
              <CopperStar size={10} />
              Share your experience
            </p>
            <h3 className="mt-3 font-display text-2xl text-aubergine sm:text-3xl">
              Write a review
            </h3>
            <p className="mt-2 text-sm text-aubergine/60">
              Reviews are checked before they appear on the product page.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <span className="text-nav text-aubergine/55">Rating</span>
                <div className="mt-2">
                  <StarPicker value={rating} onChange={setRating} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-nav text-aubergine/55">Your name</span>
                  <FormInput
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Ayesha"
                    required
                    autoComplete="name"
                  />
                </label>
                <label className="block">
                  <span className="text-nav text-aubergine/55">
                    Email{" "}
                    <span className="normal-case tracking-normal text-aubergine/35">
                      (optional)
                    </span>
                  </span>
                  <FormInput
                    type="email"
                    value={authorEmail}
                    onChange={(e) => setAuthorEmail(e.target.value)}
                    placeholder="you@email.com"
                    autoComplete="email"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-nav text-aubergine/55">
                  Title{" "}
                  <span className="normal-case tracking-normal text-aubergine/35">
                    (optional)
                  </span>
                </span>
                <FormInput
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Soft and actually warm"
                  maxLength={120}
                />
              </label>

              <label className="block">
                <span className="text-nav text-aubergine/55">Your review</span>
                <FormTextarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={5}
                  required
                  minLength={20}
                  placeholder="How does it feel, fit, or gift? A few honest sentences help most."
                />
                <span className="mt-1.5 block text-[11px] text-aubergine/40">
                  At least 20 characters
                </span>
              </label>

              {error ? (
                <p className="border border-copper/30 bg-copper/5 px-3 py-2 text-sm text-copper">
                  {error}
                </p>
              ) : null}
              {message ? (
                <p className="border border-sage/40 bg-sage/10 px-3 py-2 text-sm text-aubergine/75">
                  {message}
                </p>
              ) : null}

              <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                {loading ? "Sending…" : "Submit review"}
              </Button>
            </div>
          </form>
        </aside>
      </div>
    </section>
  );
}

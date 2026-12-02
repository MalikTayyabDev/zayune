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
      className="flex items-center gap-0.5"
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
            "-ml-0.5 px-1.5 py-1 text-[1.65rem] leading-none transition-colors first:ml-0",
            shown >= n ? "text-brass" : "text-aubergine/20 hover:text-brass/55"
          )}
        >
          ★
        </button>
      ))}
      <span className="ml-2 min-w-[2.5rem] text-nav text-aubergine/45">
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
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div className="max-w-xl">
          <p className="text-nav inline-flex items-center gap-2 text-aubergine/45">
            <CopperStar size={10} />
            Customer reviews
          </p>
          <h2 className="mt-3 font-display text-3xl text-aubergine sm:text-4xl">
            What buyers say
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-aubergine/60">
            Honest notes on {productName} — wear, feel, and gifting.
          </p>
        </div>

        {reviews.length > 0 ? (
          <div className="inline-flex shrink-0 items-center gap-3 self-start border border-stone/70 bg-stone/20 px-4 py-3 sm:self-auto">
            <p className="font-display text-3xl leading-none text-aubergine">
              {averageRating.toFixed(1)}
            </p>
            <div>
              <Stars rating={Math.round(averageRating)} />
              <p className="mt-1 text-[11px] uppercase tracking-nav text-aubergine/45">
                {reviews.length} review{reviews.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-start lg:gap-10 xl:gap-14">
        <div className="order-2 min-w-0 lg:order-1">
          {reviews.length === 0 ? (
            <div className="border border-dashed border-stone bg-stone/10 px-6 py-12 text-center sm:px-10">
              <CopperStar size={14} className="mx-auto text-brass" />
              <p className="mt-4 font-display text-2xl text-aubergine">
                No reviews yet
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-aubergine/60">
                Be the first to share how this piece wears, gifts, or feels in
                person — your note helps the next buyer.
              </p>
            </div>
          ) : (
            <ul className="space-y-3 sm:space-y-4">
              {reviews.map((review) => (
                <li
                  key={review.id}
                  className="border border-stone/70 bg-porcelain/80 px-5 py-5 sm:px-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <Stars rating={review.rating} size="sm" />
                      <p className="mt-2 text-sm font-medium text-aubergine">
                        {review.authorName}
                      </p>
                    </div>
                    {formatReviewDate(review.createdAt) ? (
                      <p className="shrink-0 pt-0.5 text-[11px] uppercase tracking-nav text-aubergine/40">
                        {formatReviewDate(review.createdAt)}
                      </p>
                    ) : null}
                  </div>
                  {review.title ? (
                    <p className="mt-3 font-display text-lg leading-snug text-aubergine">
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

        <aside className="order-1 min-w-0 lg:sticky lg:top-28 lg:order-2">
          <form
            onSubmit={submit}
            className="relative border border-stone/80 bg-stone/15 p-5 sm:p-7"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/45 to-transparent"
              aria-hidden
            />
            <p className="text-nav inline-flex items-center gap-2 text-aubergine/45">
              <CopperStar size={10} />
              Share your experience
            </p>
            <h3 className="mt-2.5 font-display text-2xl text-aubergine sm:text-[1.75rem]">
              Write a review
            </h3>
            <p className="mt-1.5 text-sm text-aubergine/55">
              Reviews are checked before they appear on the product page.
            </p>

            <div className="mt-6 space-y-4">
              <div className="border border-stone/60 bg-porcelain px-4 py-3">
                <span className="text-nav text-aubergine/55">Rating</span>
                <div className="mt-1">
                  <StarPicker value={rating} onChange={setRating} />
                </div>
              </div>

              <label className="block">
                <span className="text-nav text-aubergine/55">Your name</span>
                <FormInput
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ayesha"
                  required
                  autoComplete="name"
                  className="bg-porcelain"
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
                  className="bg-porcelain"
                />
              </label>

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
                  className="bg-porcelain"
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
                  placeholder="How does it feel, fit, or gift? A few honest sentences help most."
                  className="bg-porcelain"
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

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Sending…" : "Submit review"}
              </Button>
            </div>
          </form>
        </aside>
      </div>
    </section>
  );
}

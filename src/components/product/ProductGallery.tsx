"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ImageItem = {
  url: string;
  alt: string;
  kind?: string;
};

type Props = {
  images: ImageItem[];
  productName: string;
};

export function ProductGallery({ images, productName }: Props) {
  const [active, setActive] = useState(0);
  const current = images[active] || images[0];

  if (!current) {
    return (
      <div className="flex aspect-square items-center justify-center bg-stone/40 text-sm text-aubergine/50">
        Image forthcoming
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="relative aspect-square overflow-hidden bg-stone/25">
        <Image
          key={current.url}
          src={current.url}
          alt={current.alt || productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover fade-in"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              className={cn(
                "relative aspect-square h-16 w-16 shrink-0 overflow-hidden border bg-stone/20 transition-colors sm:h-20 sm:w-20",
                active === index
                  ? "border-aubergine"
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={image.url}
                alt={image.alt || `${productName} ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

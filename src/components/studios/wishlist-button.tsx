"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/context/wishlist-context";
import { cn } from "@/lib/utils";

export function WishlistButton({
  studioId,
  className,
}: {
  studioId: string;
  className?: string;
}) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(studioId);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved studios" : "Save studio"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(studioId);
      }}
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white",
        className,
      )}
    >
      <Heart
        className={cn("size-[18px]", saved && "fill-primary text-primary")}
      />
    </button>
  );
}

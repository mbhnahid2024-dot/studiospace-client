"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2, Star } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import { api, errorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Review } from "@/types";

export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(
            "size-4",
            n <= value
              ? "fill-primary text-primary"
              : "text-muted-foreground/40",
          )}
        />
      ))}
    </span>
  );
}

export function Reviews({
  studioId,
  hostId,
  reviews,
  onChanged,
}: {
  studioId: string;
  hostId: string;
  reviews: Review[];
  onChanged: () => void;
}) {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (comment.trim().length < 5)
      return void toast.error("Write at least 5 characters.");
    setBusy(true);
    try {
      await api.post(`/studios/${studioId}/reviews`, { rating, comment });
      toast.success("Thanks for your review!");
      setComment("");
      onChanged();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="reviews-title" className="space-y-6">
      <h2 id="reviews-title" className="font-heading text-2xl font-semibold">
        Reviews ({reviews.length})
      </h2>

      {reviews.length === 0 ? (
        <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
          No reviews yet. Guests with a confirmed booking can leave the first
          one.
        </p>
      ) : (
        <ul className="space-y-4">
          {reviews.map((r) => (
            <li key={r._id} className="rounded-2xl border bg-card p-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-9">
                  <AvatarImage src={r.userImage ?? undefined} alt="" />
                  <AvatarFallback>{r.userName[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{r.userName}</p>
                  <Stars value={r.rating} />
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
            </li>
          ))}
        </ul>
      )}

      {!user ? (
        <p className="text-sm text-muted-foreground">
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            Log in
          </Link>{" "}
          to leave a review.
        </p>
      ) : user.id !== hostId ? (
        <form
          onSubmit={submit}
          className="space-y-3 rounded-2xl border bg-card p-4"
        >
          <p className="text-sm font-semibold">Write a review</p>
          <div className="flex gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} stars`}
                onClick={() => setRating(n)}
              >
                <Star
                  className={cn(
                    "size-6",
                    n <= rating
                      ? "fill-primary text-primary"
                      : "text-muted-foreground/40",
                  )}
                />
              </button>
            ))}
          </div>
          <Textarea
            aria-label="Your review"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="How was the space, equipment and host?"
          />
          <Button type="submit" disabled={busy}>
            {busy && <Loader2 className="size-4 animate-spin" />} Submit review
          </Button>
        </form>
      ) : null}
    </section>
  );
}

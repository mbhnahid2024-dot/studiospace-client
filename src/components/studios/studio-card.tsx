import Image from "next/image";
import Link from "next/link";
import { ImageOff, MapPin, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { WishlistButton } from "@/components/studios/wishlist-button";
import { money } from "@/lib/format";
import type { Studio } from "@/types";

export function StudioCard({ studio }: { studio: Studio }) {
  const cover = studio.images[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {cover ? (
          <Image
            src={cover}
            alt={`${studio.title}, a ${studio.category.toLowerCase()} in ${studio.location}`}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <ImageOff className="size-8" aria-hidden />
          </div>
        )}
        <Badge className="absolute left-3 top-3 bg-white/90 text-neutral-900 hover:bg-white/90">
          {studio.category}
        </Badge>
        <WishlistButton
          studioId={studio._id}
          className="absolute right-3 top-3"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 font-heading text-lg font-semibold">
            {studio.title}
          </h3>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
            <Star className="size-3 fill-current" aria-hidden />
            {studio.reviewCount > 0 ? studio.averageRating.toFixed(1) : "New"}
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" aria-hidden />
          <span className="line-clamp-1">{studio.location}</span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Users className="size-4 shrink-0" aria-hidden /> Up to{" "}
          {studio.maxCapacity} people
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <p>
            <span className="text-xl font-semibold">
              {money(studio.hourlyRate)}
            </span>
            <span className="text-sm text-muted-foreground"> / hr</span>
          </p>
          <Button asChild size="sm">
            <Link href={`/studios/${studio._id}`}>View Details</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function StudioCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/5" />
        <div className="flex items-center justify-between pt-3">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    </div>
  );
}

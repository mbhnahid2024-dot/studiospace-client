"use client";

import Image from "next/image";
import { useState } from "react";
import { useParams } from "next/navigation";
import { Check, MapPin, SearchX, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookingDialog } from "@/components/bookings/booking-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { Reviews, Stars } from "@/components/studios/reviews";
import { WishlistButton } from "@/components/studios/wishlist-button";
import { useApi } from "@/hooks/use-api";
import { money } from "@/lib/format";
import type { Review, Studio } from "@/types";

export default function StudioDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const studio = useApi<Studio>(`/studios/${id}`);
  const reviews = useApi<Review[]>(`/studios/${id}/reviews`);
  const [idx, setIdx] = useState(0);

  if (studio.error)
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={SearchX}
          title="Studio not found"
          description={studio.error}
          actionLabel="Browse studios"
          actionHref="/studios"
        />
      </div>
    );
  if (studio.loading || !studio.data)
    return (
      <div className="container-page space-y-4 py-10">
        <Skeleton className="aspect-[16/9] w-full rounded-3xl" />
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-24 w-full" />
      </div>
    );

  const s = studio.data;
  const reload = () => {
    studio.reload();
    reviews.reload();
  };

  return (
    <div className="container-page py-8 pb-28 lg:pb-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-muted">
              <Image
                src={s.images[idx] ?? s.images[0]}
                alt={`${s.title} photo ${idx + 1}`}
                fill
                priority
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover"
              />
              <WishlistButton
                studioId={s._id}
                className="absolute right-4 top-4"
              />
            </div>
            {s.images.length > 1 && (
              <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
                {s.images.map((src, i) => (
                  <li key={src + i}>
                    <button
                      onClick={() => setIdx(i)}
                      aria-label={`Show image ${i + 1}`}
                      aria-current={i === idx}
                      className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 ${i === idx ? "border-primary" : "border-transparent"}`}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="100px"
                        className="object-cover"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <Badge variant="secondary">{s.category}</Badge>
            <h1 className="section-title mt-3">{s.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {s.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="size-4" />
                Up to {s.maxCapacity} people
              </span>
              <span className="flex items-center gap-2">
                <Stars value={Math.round(s.averageRating)} />
                {s.reviewCount > 0
                  ? `${s.averageRating.toFixed(1)} (${s.reviewCount})`
                  : "No ratings yet"}
              </span>
            </div>
          </div>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold">
              About this space
            </h2>
            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
              {s.description}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-2xl font-semibold">
              Amenities
            </h2>
            {s.amenities.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                The host has not listed amenities.
              </p>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {s.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <Avatar className="size-14">
              <AvatarImage src={s.hostImage ?? undefined} alt="" />
              <AvatarFallback>{s.hostName[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Hosted by
              </p>
              <p className="font-heading text-lg font-semibold">{s.hostName}</p>
            </div>
          </section>

          <Reviews
            studioId={s._id}
            hostId={s.hostId}
            reviews={reviews.data ?? []}
            onChanged={reload}
          />
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4 rounded-3xl border bg-card p-6 shadow-sm">
            <p>
              <span className="text-3xl font-semibold">
                {money(s.hourlyRate)}
              </span>{" "}
              <span className="text-muted-foreground">/ hour</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Security deposit: {money(s.securityDeposit)}
            </p>
            <BookingDialog studio={s} className="w-full" />
            <p className="text-xs text-muted-foreground">
              You will not be charged online. Your request is sent to the host
              as Pending.
            </p>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
        <p>
          <span className="text-xl font-semibold">{money(s.hourlyRate)}</span>
          <span className="text-sm text-muted-foreground"> / hr</span>
        </p>
        <BookingDialog studio={s} />
      </div>
    </div>
  );
}

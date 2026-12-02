"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  StudioCard,
  StudioCardSkeleton,
} from "@/components/studios/studio-card";
import { api, errorMessage } from "@/lib/api";
import type { Studio } from "@/types";

export function FeaturedStudios() {
  const [studios, setStudios] = useState<Studio[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    api
      .get<Studio[]>("/studios/featured")
      .then((data) => {
        if (active) {
          setStudios(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(errorMessage(err));
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  const handleRetry = () => {
    setError(null);
    setStudios(null);
    setAttempt((current) => current + 1);
  };

  return (
    <section className="container-page py-20" aria-labelledby="featured-title">
      <SectionHeading
        kicker="Featured spaces"
        title="Top-rated studios, ready to book"
        description="A live look at the highest-rated and newest spaces on the platform."
        action={
          <Button asChild variant="outline">
            <Link href="/studios">
              View all studios <ArrowRight className="size-4" />
            </Link>
          </Button>
        }
      />

      {error ? (
        <EmptyState
          icon={RefreshCw}
          title="We could not load studios"
          description={error}
          actionLabel="Try again"
          onAction={handleRetry}
        />
      ) : studios === null ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <StudioCardSkeleton key={index} />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No studios listed yet"
          description="Be the first host on StudioSpace and put your creative space in front of local creators."
          actionLabel="Host your space"
          actionHref="/add-studio"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard key={studio._id} studio={studio} />
          ))}
        </div>
      )}
    </section>
  );
}

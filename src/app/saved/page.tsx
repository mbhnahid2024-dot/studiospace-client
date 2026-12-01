"use client";

import { Heart } from "lucide-react";
import { RequireAuth } from "@/components/auth/require-auth";
import { EmptyState } from "@/components/shared/empty-state";
import {
  StudioCard,
  StudioCardSkeleton,
} from "@/components/studios/studio-card";
import { useApi } from "@/hooks/use-api";
import type { Studio } from "@/types";

function Content() {
  const { data, error, loading, reload } = useApi<Studio[]>("/wishlist");
  return (
    <section className="container-page py-12">
      <h1 className="section-title">Saved studios</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Spaces you have hearted. Refresh after removing one to update this list.
      </p>
      {error ? (
        <EmptyState
          icon={Heart}
          title="Could not load saved studios"
          description={error}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <StudioCardSkeleton key={i} />
          ))}
        </div>
      ) : data!.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved studios"
          description="Tap the heart on any studio to keep it here for later."
          actionLabel="Explore studios"
          actionHref="/studios"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data!.map((s) => (
            <StudioCard key={s._id} studio={s} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function SavedPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

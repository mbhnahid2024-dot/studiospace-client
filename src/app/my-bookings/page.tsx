"use client";

import { useState } from "react";
import { CalendarX, Download } from "lucide-react";
import { toast } from "sonner";
import { RequireAuth } from "@/components/auth/require-auth";
import { BookingCard } from "@/components/bookings/booking-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import type { Booking } from "@/types";

function Content() {
  const { data, setData, error, loading, reload } =
    useApi<Booking[]>("/my-bookings");
  const [target, setTarget] = useState<Booking | null>(null);
  const [busy, setBusy] = useState(false);

  async function cancel() {
    if (!target) return;
    setBusy(true);
    try {
      const u = await api.patch<Booking>(`/bookings/${target._id}/cancel`);
      setData((p) => p?.map((b) => (b._id === u._id ? u : b)) ?? p);
      toast.success("Booking cancelled.");
      setTarget(null);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container-page py-12">
      <h1 className="section-title">My bookings</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Track your requests and download invoices once confirmed.
      </p>

      {error ? (
        <EmptyState
          icon={CalendarX}
          title="Could not load bookings"
          description={error}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
          ))}
        </div>
      ) : data!.length === 0 ? (
        <EmptyState
          icon={CalendarX}
          title="No bookings yet"
          description="Find a studio you like and send your first booking request."
          actionLabel="Explore studios"
          actionHref="/studios"
        />
      ) : (
        <ul className="space-y-4">
          {data!.map((b) => (
            <BookingCard
              key={b._id}
              booking={b}
              actions={
                <>
                  {b.status === "Pending" && (
                    <Button
                      variant="outline"
                      className="text-destructive"
                      onClick={() => setTarget(b)}
                    >
                      Cancel Booking
                    </Button>
                  )}
                  {(b.status === "Confirmed" || b.status === "Completed") && (
                    <Button variant="outline" asChild>
                      <a href={`/api/bookings/${b._id}/invoice`}>
                        <Download className="size-4" /> Invoice PDF
                      </a>
                    </Button>
                  )}
                </>
              }
            />
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!target}
        onOpenChange={(o) => !o && setTarget(null)}
        title="Cancel this booking?"
        description="The request will be marked Cancelled and kept in your history."
        confirmLabel="Cancel booking"
        busy={busy}
        onConfirm={cancel}
      />
    </section>
  );
}

export default function MyBookingsPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

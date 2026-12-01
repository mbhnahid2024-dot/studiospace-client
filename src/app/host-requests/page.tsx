"use client";

import { Inbox } from "lucide-react";
import { toast } from "sonner";
import { RequireAuth } from "@/components/auth/require-auth";
import { BookingCard } from "@/components/bookings/booking-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import type { Booking } from "@/types";

function Content() {
  const { data, setData, error, loading, reload } =
    useApi<Booking[]>("/host-bookings");

  async function act(b: Booking, action: "confirm" | "complete" | "cancel") {
    try {
      const u = await api.patch<Booking>(`/bookings/${b._id}/${action}`);
      setData((p) => p?.map((x) => (x._id === u._id ? u : x)) ?? p);
      toast.success(`Booking ${u.status.toLowerCase()}.`);
    } catch (e) {
      toast.error(errorMessage(e)); // 409 here = overlapping confirmed booking
    }
  }

  return (
    <section className="container-page py-12">
      <h1 className="section-title">Booking requests</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Confirm requests for your studios. A confirmed time slot cannot be
        double-booked.
      </p>

      {error ? (
        <EmptyState
          icon={Inbox}
          title="Could not load requests"
          description={error}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : loading ? (
        <div className="space-y-4">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
          ))}
        </div>
      ) : data!.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No booking requests yet"
          description="When someone books one of your studios, it will appear here."
          actionLabel="View my listings"
          actionHref="/my-listings"
        />
      ) : (
        <ul className="space-y-4">
          {data!.map((b) => (
            <BookingCard
              key={b._id}
              booking={b}
              showCustomer
              actions={
                <>
                  {b.status === "Pending" && (
                    <Button onClick={() => act(b, "confirm")}>Confirm</Button>
                  )}
                  {b.status === "Confirmed" && (
                    <Button onClick={() => act(b, "complete")}>
                      Mark completed
                    </Button>
                  )}
                  {(b.status === "Pending" || b.status === "Confirmed") && (
                    <Button
                      variant="outline"
                      className="text-destructive"
                      onClick={() => act(b, "cancel")}
                    >
                      Decline / cancel
                    </Button>
                  )}
                </>
              }
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default function HostRequestsPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

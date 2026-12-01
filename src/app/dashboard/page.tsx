"use client";

import Link from "next/link";
import {
  CalendarCheck,
  Heart,
  Inbox,
  LayoutDashboard,
  PlusCircle,
  Store,
} from "lucide-react";
import { RequireAuth } from "@/components/auth/require-auth";
import { StatusBadge } from "@/components/bookings/booking-card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { useAuth } from "@/context/auth-context";
import { useApi } from "@/hooks/use-api";
import type { Booking } from "@/types";

interface Stats {
  host: {
    listings: number;
    totalBookings: number;
    pending: number;
    confirmed: number;
    completed: number;
  };
  customer: { totalBookings: number; upcoming: number; saved: number };
  recent: Booking[];
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <p className="text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

const LINKS = [
  { href: "/add-studio", label: "Add New Studio", icon: PlusCircle },
  { href: "/my-listings", label: "My Studio Listings", icon: Store },
  { href: "/my-bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/host-requests", label: "Booking Requests", icon: Inbox },
  { href: "/saved", label: "Saved Studios", icon: Heart },
];

function Content() {
  const { user } = useAuth();
  const { data, error, loading, reload } = useApi<Stats>("/dashboard/stats");

  return (
    <section className="container-page space-y-10 py-12">
      <div>
        <h1 className="section-title">Hello, {user!.name.split(" ")[0]}</h1>
        <p className="mt-2 text-muted-foreground">
          Your activity on StudioSpace at a glance.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {LINKS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-4 text-center text-sm font-medium transition hover:border-primary hover:text-primary"
          >
            <Icon className="size-5" /> {label}
          </Link>
        ))}
      </div>

      {error ? (
        <EmptyState
          icon={LayoutDashboard}
          title="Could not load your dashboard"
          description={error}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : loading ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : (
        <>
          <div>
            <h2 className="mb-3 font-heading text-xl font-semibold">
              As a host
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Stat label="Studio listings" value={data!.host.listings} />
              <Stat label="Total requests" value={data!.host.totalBookings} />
              <Stat label="Pending" value={data!.host.pending} />
              <Stat label="Confirmed" value={data!.host.confirmed} />
            </div>
          </div>
          <div>
            <h2 className="mb-3 font-heading text-xl font-semibold">
              As a customer
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              <Stat label="My bookings" value={data!.customer.totalBookings} />
              <Stat label="Upcoming" value={data!.customer.upcoming} />
              <Stat label="Saved studios" value={data!.customer.saved} />
            </div>
          </div>
          <div>
            <h2 className="mb-3 font-heading text-xl font-semibold">
              Recent activity
            </h2>
            {data!.recent.length === 0 ? (
              <EmptyState
                icon={CalendarCheck}
                title="No activity yet"
                description="Bookings you make or receive will show up here."
                actionLabel="Explore studios"
                actionHref="/studios"
              />
            ) : (
              <ul className="divide-y rounded-2xl border bg-card">
                {data!.recent.map((b) => (
                  <li
                    key={b._id}
                    className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm"
                  >
                    <span className="font-medium">{b.studioTitle}</span>
                    <span className="text-muted-foreground">
                      {b.bookingDate} · {b.startTime}–{b.endTime}
                    </span>
                    <StatusBadge status={b.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default function DashboardPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

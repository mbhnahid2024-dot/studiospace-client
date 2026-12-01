import Image from "next/image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { money } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Booking, BookingStatus } from "@/types";

const STYLES: Record<BookingStatus, string> = {
  Pending:
    "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200",
  Confirmed:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200",
  Completed: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200",
  Cancelled:
    "bg-neutral-200 text-neutral-700 dark:bg-neutral-700/60 dark:text-neutral-200",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return <Badge className={cn("border-0", STYLES[status])}>{status}</Badge>;
}

export function BookingCard({
  booking: b,
  showCustomer,
  actions,
}: {
  booking: Booking;
  showCustomer?: boolean;
  actions?: React.ReactNode;
}) {
  return (
    <li className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:flex-row">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-44">
        {b.studioImage && (
          <Image
            src={b.studioImage}
            alt={b.studioTitle}
            fill
            sizes="176px"
            className="object-cover"
          />
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={b.status} />
          <Link
            href={`/studios/${b.studioId}`}
            className="truncate font-heading text-lg font-semibold hover:text-primary"
          >
            {b.studioTitle}
          </Link>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4" />
          {b.studioLocation}
        </p>
        <p className="flex items-center gap-1.5 text-sm">
          <CalendarDays className="size-4 text-muted-foreground" />
          {format(parseISO(b.bookingDate), "EEE, d MMM yyyy")}
        </p>
        <p className="flex items-center gap-1.5 text-sm">
          <Clock className="size-4 text-muted-foreground" />
          {b.startTime} – {b.endTime} ({b.hours} hr)
        </p>
        {showCustomer && (
          <p className="text-sm text-muted-foreground">
            Requested by {b.customerName} ({b.customerEmail})
          </p>
        )}
        <p className="text-sm">
          Total <span className="font-semibold">{money(b.totalCost)}</span>{" "}
          <span className="text-muted-foreground">
            · deposit {money(b.securityDepositSnapshot)}
          </span>
        </p>
      </div>
      {actions && (
        <div className="flex flex-row flex-wrap items-start gap-2 sm:flex-col">
          {actions}
        </div>
      )}
    </li>
  );
}

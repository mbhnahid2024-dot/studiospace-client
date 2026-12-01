import {
  BadgeDollarSign,
  CalendarClock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const ITEMS = [
  {
    icon: BadgeDollarSign,
    title: "Transparent pricing",
    text: "Hourly rate and security deposit are shown on every listing. The total is calculated by our server, so it cannot be altered in the browser.",
  },
  {
    icon: UserCheck,
    title: "Accountable hosts",
    text: "Every listing is tied to a signed-in host account. Only the owner can edit or delete a listing.",
  },
  {
    icon: ShieldCheck,
    title: "Host-approved bookings",
    text: "Requests start as Pending. A host confirms them, and a confirmed time slot cannot be double-booked.",
  },
  {
    icon: CalendarClock,
    title: "Clear cancellation",
    text: "Cancel any Pending request from My Bookings. Cancelled bookings stay in your history.",
  },
];

export function Guarantee() {
  return (
    <section
      className="bg-secondary/60 py-20"
      aria-labelledby="guarantee-title"
    >
      <div className="container-page">
        <SectionHeading
          kicker="Host guarantee and creator support"
          title="Rules that protect both sides"
          description="Simple, visible safeguards for the people who rent a room and the people who own it."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex h-full gap-4 rounded-2xl border bg-card p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

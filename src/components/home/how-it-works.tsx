import { CalendarCheck, Clapperboard, Clock, Search } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const STEPS = [
  {
    icon: Search,
    title: "Discover Spaces",
    text: "Search by category, location, price and capacity to shortlist rooms that fit your shoot.",
  },
  {
    icon: Clock,
    title: "Select Shoot Hours",
    text: "Pick a date and a start and end time. The total is calculated for you before you submit.",
  },
  {
    icon: CalendarCheck,
    title: "Book Instantly",
    text: "Send your booking request in one click. It starts as Pending until the host confirms.",
  },
  {
    icon: Clapperboard,
    title: "Create & Produce",
    text: "Arrive, set up and make something great. Your booking stays in My Bookings for reference.",
  },
];

export function HowItWorks() {
  return (
    <section className="container-page py-20" aria-labelledby="how-title">
      <SectionHeading
        kicker="How booking works"
        title="From idea to booked in four steps"
        description="No back-and-forth emails. Every price and time slot is visible up front."
      />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className="relative flex h-full flex-col rounded-2xl border bg-card p-6"
          >
            <span className="absolute right-5 top-4 font-heading text-5xl font-semibold text-muted-foreground/20">
              {i + 1}
            </span>
            <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="size-6" aria-hidden />
            </span>
            <h3 className="font-heading text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

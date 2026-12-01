import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <section className="container-page max-w-3xl py-14">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
        About StudioSpace
      </p>
      <h1 className="section-title">
        A marketplace built for people who make things
      </h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
        <p>
          Great work needs the right room. Photographers need clean light,
          podcasters need quiet, musicians need rooms that sound good. Yet
          finding and booking those rooms usually means phone calls, vague
          quotes and surprise fees.
        </p>
        <p>
          StudioSpace connects creators with hosts who own those spaces. Prices
          are listed per hour, deposits are visible before you book, and every
          request moves through a clear Pending, Confirmed, Completed or
          Cancelled flow.
        </p>
        <p>
          For hosts, it is a way to earn from hours a studio would otherwise sit
          empty, while keeping control of which requests to confirm.
        </p>
      </div>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link href="/studios">Explore studios</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/add-studio">Host your space</Link>
        </Button>
      </div>
    </section>
  );
}

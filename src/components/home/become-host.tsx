import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BecomeHost() {
  return (
    <section className="container-page py-20">
      <div className="relative overflow-hidden rounded-3xl bg-[#1c1512] px-6 py-14 text-white md:px-14">
        <div
          className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/40 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-2xl">
          <h2 className="section-title text-white">
            Got a room that creators would love?
          </h2>
          <p className="mt-4 text-white/80">
            List your photography studio, stage, podcast lounge or workshop in a
            few minutes. You set the hourly rate, the deposit and the rules, and
            you decide which requests to confirm.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/add-studio">
              Host your space <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

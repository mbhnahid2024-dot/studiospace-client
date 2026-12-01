import Link from "next/link";
import { Clapperboard, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <div className="relative mb-8 flex size-40 items-center justify-center rounded-full bg-accent">
        <Clapperboard className="size-20 text-primary" aria-hidden />
        <Lightbulb
          className="absolute -right-2 top-2 size-10 -rotate-12 text-primary"
          aria-hidden
        />
      </div>
      <p className="font-heading text-6xl font-semibold text-primary">404</p>
      <h1 className="section-title mt-2">
        This scene was cut from the final edit
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has moved. Let us get you
        back on set.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Return to Home</Link>
      </Button>
    </section>
  );
}

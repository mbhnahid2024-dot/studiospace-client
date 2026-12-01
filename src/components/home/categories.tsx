import Link from "next/link";
import { Camera, Clapperboard, Mic, Music, Palette } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { CATEGORY_CARDS } from "@/lib/constants";

const ICONS = [Camera, Clapperboard, Mic, Music, Palette];

export function Categories() {
  return (
    <section
      className="bg-secondary/60 py-20"
      aria-labelledby="categories-title"
    >
      <div className="container-page">
        <SectionHeading
          kicker="Browse by category"
          title="Whatever you create, there is a room for it"
          description="Pick a category and we will open Explore Studios with it already selected."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORY_CARDS.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <Link
                key={c.value}
                href={`/studios?category=${encodeURIComponent(c.value)}`}
                className="group flex h-full flex-col rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="font-heading text-lg font-semibold">
                  {c.label}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

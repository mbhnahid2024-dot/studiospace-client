import Link from "next/link";
import { Aperture } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="StudioSpace home"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Aperture className="size-5" strokeWidth={2.2} aria-hidden />
      </span>
      <span className="font-heading text-xl font-semibold tracking-tight">
        Studio<span className="text-primary">Space</span>
      </span>
    </Link>
  );
}

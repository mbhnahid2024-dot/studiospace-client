"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/logo";
import { GithubLogo, XLogo } from "@/components/shared/x-icons";
import { CATEGORY_CARDS } from "@/lib/constants";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/add-studio", label: "Host Your Space" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    // Honest feedback: the newsletter is not connected to a mailing service yet.
    toast.info(
      "Newsletter sign-ups are not open yet. We will switch them on soon.",
    );
    setEmail("");
  }

  return (
    <footer className="mt-24 border-t bg-card">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Our mission is to put every creator one booking away from the right
            room, with clear prices and hosts who care about the craft.
          </p>
          <div className="flex items-center gap-2">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="StudioSpace on X"
              className="flex size-9 items-center justify-center rounded-full border text-foreground/80 transition-colors hover:border-primary hover:text-primary"
            >
              <XLogo className="size-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="StudioSpace on GitHub"
              className="flex size-9 items-center justify-center rounded-full border text-foreground/80 transition-colors hover:border-primary hover:text-primary"
            >
              <GithubLogo className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
            Quick links
          </h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
            Popular categories
          </h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {CATEGORY_CARDS.map((c) => (
              <li key={c.value}>
                <Link
                  href={`/studios?category=${encodeURIComponent(c.value)}`}
                  className="transition-colors hover:text-primary"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
            Newsletter
          </h3>
          <p className="mb-3 text-sm text-muted-foreground">
            Studio tips and new spaces, once a month.
          </p>
          <form onSubmit={onSubscribe} className="flex gap-2" noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button type="submit">Join</Button>
          </form>
        </div>
      </div>

      <div className="border-t">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} StudioSpace. All rights reserved.</p>
          <p>
            By using StudioSpace you agree to our Terms of Use and Privacy
            Policy.
          </p>
        </div>
      </div>
    </footer>
  );
}

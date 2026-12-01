"use client";

import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { GithubLogo, GoogleLogo } from "@/components/shared/x-icons";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container-page flex justify-center py-12 md:py-20">
      <div className="w-full max-w-md rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
        <h1 className="section-title !text-3xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function SocialButtons({
  next,
  github = true,
}: {
  next: string;
  github?: boolean;
}) {
  async function go(provider: "google" | "github") {
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: `${window.location.origin}${next}`,
    });
    if (error)
      toast.error(error.message ?? `Could not start ${provider} login.`);
  }
  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => go("google")}
      >
        <GoogleLogo className="size-4" /> Continue with Google
      </Button>
      {github && (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => go("github")}
        >
          <GithubLogo className="size-4" /> Continue with GitHub
        </Button>
      )}
    </div>
  );
}

export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
      <span className="h-px flex-1 bg-border" /> or{" "}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

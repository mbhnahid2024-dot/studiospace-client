import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export default function Page() {
  return (
    <main className="container-page py-16">
      <div className="mb-10 flex items-center justify-between">
        <Logo />
        <ThemeToggle />
      </div>
      <Badge variant="secondary">Design system preview</Badge>
      <h1 className="section-title mt-4">Book creative studios by the hour</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Warm cream, charcoal text and a terracotta accent. Toggle the theme to
        check both modes.
      </p>
      <div className="mt-6 flex gap-3">
        <Button>Explore Studios</Button>
        <Button variant="outline">Host Your Space</Button>
      </div>
    </main>
  );
}

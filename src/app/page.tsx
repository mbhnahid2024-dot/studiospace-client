import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <section className="container-page py-16">
      <Badge variant="secondary">Layout preview</Badge>

      <h1 className="section-title mt-4">Book creative studios by the hour</h1>

      <p className="mt-3 max-w-xl text-muted-foreground">
        The navbar and footer are now global. The real homepage arrives in the
        next step.
      </p>

      <div className="mt-6 flex gap-3">
        <Button>Explore Studios</Button>
        <Button variant="outline">Host Your Space</Button>
      </div>
    </section>
  );
}

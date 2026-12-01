"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { RequireAuth } from "@/components/auth/require-auth";
import { StudioForm } from "@/components/studios/studio-form";
import { useAuth } from "@/context/auth-context";
import { api } from "@/lib/api";

function Content() {
  const { user } = useAuth();
  const router = useRouter();
  return (
    <section className="container-page max-w-3xl py-12">
      <h1 className="section-title">Add a new studio</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Tell creators what makes your space special.
      </p>
      <StudioForm
        hostName={user!.name}
        hostEmail={user!.email}
        submitLabel="Publish studio"
        onSubmit={async (p) => {
          await api.post("/studios", p);
          toast.success("Studio published successfully.");
          router.push("/my-listings");
        }}
      />
    </section>
  );
}

export default function AddStudioPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

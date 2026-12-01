"use client";

import { useParams, useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { RequireAuth } from "@/components/auth/require-auth";
import { EmptyState } from "@/components/shared/empty-state";
import { PageLoader } from "@/components/shared/page-loader";
import { StudioForm } from "@/components/studios/studio-form";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api";
import type { Studio } from "@/types";

function Content() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, error, loading } = useApi<Studio>(`/my-studios/${id}`);

  if (loading) return <PageLoader label="Loading your studio…" />;
  if (error || !data)
    return (
      <div className="container-page py-12">
        <EmptyState
          icon={AlertTriangle}
          title="Cannot edit this studio"
          description={error ?? "Not found."}
          actionLabel="Back to my listings"
          actionHref="/my-listings"
        />
      </div>
    );

  return (
    <section className="container-page max-w-3xl py-12">
      <h1 className="section-title">Update studio</h1>
      <p className="mb-8 mt-2 text-muted-foreground">
        Changes appear on your public listing straight away.
      </p>
      <StudioForm
        initial={data}
        hostName={data.hostName}
        hostEmail={data.hostEmail ?? ""}
        submitLabel="Save changes"
        onSubmit={async (p) => {
          await api.patch(`/studios/${id}`, p);
          toast.success("Studio updated successfully.");
          router.push("/my-listings");
        }}
      />
    </section>
  );
}

export default function EditStudioPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

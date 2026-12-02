"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { RequireAuth } from "@/components/auth/require-auth";
import { StudioForm } from "@/components/studios/studio-form";
import { useAuth } from "@/context/auth-context";
import { Studio } from "@/types";

interface EditStudioPageProps {
  params: Promise<{ id: string }>;
}

function EditStudioContent({ id }: { id: string }) {
  const { user } = useAuth();
  const router = useRouter();

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudio() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/my-studios/${id}`, {
          method: "GET",
          credentials: "include",
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load this studio.");
        }

        const studioData =
          result.studio ?? result.data?.studio ?? result.data ?? result;

        setStudio(studioData as Studio);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadStudio();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="container-page py-12">
        <p className="text-muted-foreground">Loading studio...</p>
      </main>
    );
  }

  if (error || !studio) {
    return (
      <main className="container-page py-12">
        <h1 className="text-2xl font-bold">Unable to load studio</h1>

        <p className="mt-3 text-red-600">{error || "Studio not found."}</p>

        <button
          type="button"
          onClick={() => router.push("/my-listings")}
          className="mt-6 rounded-lg bg-primary px-5 py-3 text-white"
        >
          Back to my listings
        </button>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="container-page py-12">
        <p className="text-muted-foreground">Loading user information...</p>
      </main>
    );
  }

  return (
    <section className="container-page max-w-3xl py-12">
      <h1 className="section-title">Edit studio</h1>

      <p className="mb-8 mt-2 text-muted-foreground">
        Update your studio information, images, pricing, and amenities.
      </p>

      <StudioForm
        initial={studio}
        hostName={user.name}
        hostEmail={user.email}
        submitLabel="Save changes"
        onSubmit={async (payload) => {
          const response = await fetch(`/api/studios/${id}`, {
            method: "PUT",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          });

          const result = await response.json();

          if (!response.ok) {
            throw new Error(result.message || "Failed to update studio.");
          }

          toast.success("Studio updated successfully.");
          router.push("/my-listings");
          router.refresh();
        }}
      />
    </section>
  );
}

export default function EditStudioPage({ params }: EditStudioPageProps) {
  const { id } = use(params);

  return (
    <RequireAuth>
      <EditStudioContent id={id} />
    </RequireAuth>
  );
}

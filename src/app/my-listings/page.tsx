"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Building2, MapPin, Pencil, PlusCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { RequireAuth } from "@/components/auth/require-auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { useApi } from "@/hooks/use-api";
import { api, errorMessage } from "@/lib/api";
import { money } from "@/lib/format";
import type { Studio } from "@/types";

function Content() {
  const { data, setData, error, loading, reload } =
    useApi<Studio[]>("/my-studios");
  const [target, setTarget] = useState<Studio | null>(null);
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (!target) return;
    setBusy(true);
    try {
      await api.del(`/studios/${target._id}`);
      setData((p) => p?.filter((s) => s._id !== target._id) ?? p);
      toast.success("Studio deleted.");
      setTarget(null);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container-page py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">My studio listings</h1>
          <p className="mt-2 text-muted-foreground">
            Manage the spaces you host.
          </p>
        </div>
        <Button asChild>
          <Link href="/add-studio">
            <PlusCircle className="size-4" /> Add studio
          </Link>
        </Button>
      </div>

      {error ? (
        <EmptyState
          icon={Building2}
          title="Could not load your listings"
          description={error}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
      ) : data!.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No studio listings yet"
          description="List your first space and start receiving booking requests."
          actionLabel="Add your first studio"
          actionHref="/add-studio"
        />
      ) : (
        <ul className="space-y-4">
          {data!.map((s) => (
            <li
              key={s._id}
              className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-44">
                {s.images[0] && (
                  <Image
                    src={s.images[0]}
                    alt={s.title}
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Badge variant="secondary">{s.category}</Badge>
                <h2 className="mt-2 truncate font-heading text-lg font-semibold">
                  {s.title}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4" />
                  {s.location}
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {money(s.hourlyRate)}{" "}
                  <span className="font-normal text-muted-foreground">
                    / hr
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline">
                  <Link href={`/studios/edit/${s._id}`}>
                    <Pencil className="size-4" /> Update
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="text-destructive"
                  onClick={() => setTarget(s)}
                >
                  <Trash2 className="size-4" /> Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!target}
        onOpenChange={(o) => !o && setTarget(null)}
        title="Delete this studio?"
        description={`“${target?.title ?? ""}” will be removed permanently. Pending requests for it will be cancelled.`}
        confirmLabel="Delete studio"
        busy={busy}
        onConfirm={remove}
      />
    </section>
  );
}

export default function MyListingsPage() {
  return (
    <RequireAuth>
      <Content />
    </RequireAuth>
  );
}

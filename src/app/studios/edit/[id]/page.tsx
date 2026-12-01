"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RefreshCw, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { EmptyState } from "@/components/shared/empty-state";
import {
  StudioCard,
  StudioCardSkeleton,
} from "@/components/studios/studio-card";
import { api, errorMessage } from "@/lib/api";
import { AMENITIES } from "@/lib/constants";
import { CATEGORIES, type PageMeta, type Studio } from "@/types";

const SORTS = [
  ["newest", "Newest"],
  ["price_asc", "Price: low to high"],
  ["price_desc", "Price: high to low"],
  ["rating", "Top rated"],
] as const;

const selectCls = "h-10 w-full rounded-md border bg-background px-3 text-sm";

type Setter = (u: Record<string, string | undefined>) => void;

function DebouncedInput({
  value,
  onCommit,
  ...rest
}: Omit<React.ComponentProps<typeof Input>, "value" | "onChange"> & {
  value: string;
  onCommit: (v: string) => void;
}) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  useEffect(() => {
    if (v === value) return;
    const t = setTimeout(() => onCommit(v), 450);
    return () => clearTimeout(t);
  }, [v, value, onCommit]);
  return <Input {...rest} value={v} onChange={(e) => setV(e.target.value)} />;
}

function FiltersPanel({
  sp,
  setParams,
  clear,
}: {
  sp: URLSearchParams;
  setParams: Setter;
  clear: () => void;
}) {
  const selected = sp.get("amenities")?.split(",").filter(Boolean) ?? [];
  const toggle = (a: string, on: boolean) => {
    const next = on ? [...selected, a] : selected.filter((x) => x !== a);
    setParams({ amenities: next.join(",") || undefined });
  };
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <Label>Search</Label>
        <DebouncedInput
          aria-label="Search studios"
          placeholder="Name or keyword"
          value={sp.get("q") ?? ""}
          onCommit={(v) => setParams({ q: v || undefined })}
        />
      </div>
      <div className="space-y-1.5">
        <Label>Location</Label>
        <DebouncedInput
          aria-label="Location"
          placeholder="City or area"
          value={sp.get("location") ?? ""}
          onCommit={(v) => setParams({ location: v || undefined })}
        />
      </div>
      <div className="space-y-1.5">
        <Label>Category</Label>
        <select
          aria-label="Category"
          className={selectCls}
          value={sp.get("category") ?? ""}
          onChange={(e) => setParams({ category: e.target.value || undefined })}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <Label>Hourly price ($)</Label>
        <div className="flex gap-2">
          <DebouncedInput
            type="number"
            min="0"
            aria-label="Minimum price"
            placeholder="Min"
            value={sp.get("minPrice") ?? ""}
            onCommit={(v) => setParams({ minPrice: v || undefined })}
          />
          <DebouncedInput
            type="number"
            min="0"
            aria-label="Maximum price"
            placeholder="Max"
            value={sp.get("maxPrice") ?? ""}
            onCommit={(v) => setParams({ maxPrice: v || undefined })}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Minimum capacity</Label>
        <DebouncedInput
          type="number"
          min="1"
          aria-label="Minimum capacity"
          placeholder="People"
          value={sp.get("capacity") ?? ""}
          onCommit={(v) => setParams({ capacity: v || undefined })}
        />
      </div>
      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-medium">Amenities</legend>
        {AMENITIES.map((a) => (
          <label
            key={a}
            className="flex cursor-pointer items-center gap-2 text-sm"
          >
            <Checkbox
              checked={selected.includes(a)}
              onCheckedChange={(c) => toggle(a, !!c)}
            />{" "}
            {a}
          </label>
        ))}
      </fieldset>
      <Button variant="outline" className="w-full" onClick={clear}>
        Clear all filters
      </Button>
    </div>
  );
}

function Explore() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [studios, setStudios] = useState<Studio[] | null>(null);
  const [meta, setMeta] = useState<PageMeta | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const query = sp.toString();

  useEffect(() => {
    let active = true;
    setStudios(null);
    setError(null);
    api
      .list<Studio[]>(`/studios?${query}`)
      .then((r) => {
        if (!active) return;
        setStudios(r.data);
        setMeta(r.meta ?? null);
      })
      .catch((e) => active && setError(errorMessage(e)));
    return () => {
      active = false;
    };
  }, [query, attempt]);

  const setParams: Setter = (updates) => {
    const n = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(updates)) v ? n.set(k, v) : n.delete(k);
    if (!("page" in updates)) n.delete("page");
    router.replace(`${pathname}?${n.toString()}`, { scroll: false });
  };
  const clear = () => router.replace(pathname, { scroll: false });

  const chips: {
    key: string;
    label: string;
    clear: Record<string, undefined>;
  }[] = [];
  const add = (k: string, label: string) =>
    sp.get(k) &&
    chips.push({
      key: k,
      label: `${label}: ${sp.get(k)}`,
      clear: { [k]: undefined },
    });
  add("q", "Search");
  add("category", "Category");
  add("location", "Location");
  add("minPrice", "Min $");
  add("maxPrice", "Max $");
  add("capacity", "Capacity ≥");
  add("amenities", "Amenities");

  const page = meta?.page ?? 1;

  return (
    <section className="container-page py-12">
      <h1 className="section-title">Explore studios</h1>
      <p className="mt-2 text-muted-foreground">
        Filter by what you need and book by the hour.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border bg-card p-5">
            <FiltersPanel sp={sp} setParams={setParams} clear={clear} />
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="size-4" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-[320px] overflow-y-auto p-5"
                >
                  <SheetHeader className="p-0">
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription className="sr-only">
                      Filter studios
                    </SheetDescription>
                  </SheetHeader>
                  <FiltersPanel sp={sp} setParams={setParams} clear={clear} />
                </SheetContent>
              </Sheet>
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {meta
                  ? `${meta.total} studio${meta.total === 1 ? "" : "s"} found`
                  : "Searching…"}
              </p>
            </div>
            <select
              aria-label="Sort studios"
              className={`${selectCls} w-auto`}
              value={sp.get("sort") ?? "newest"}
              onChange={(e) =>
                setParams({
                  sort:
                    e.target.value === "newest" ? undefined : e.target.value,
                })
              }
            >
              {SORTS.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {chips.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setParams(c.clear)}
                  className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                >
                  {c.label} <X className="size-3" aria-label="Remove filter" />
                </button>
              ))}
            </div>
          )}

          {error ? (
            <EmptyState
              icon={RefreshCw}
              title="We could not load studios"
              description={error}
              actionLabel="Try again"
              onAction={() => setAttempt((n) => n + 1)}
            />
          ) : studios === null ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <StudioCardSkeleton key={i} />
              ))}
            </div>
          ) : studios.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No studios match your search"
              description="Try removing a filter or searching a wider area."
              actionLabel="Clear all filters"
              onAction={clear}
            />
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {studios.map((s) => (
                  <StudioCard key={s._id} studio={s} />
                ))}
              </div>
              {meta && meta.pages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <Button
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => setParams({ page: String(page - 1) })}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {page} of {meta.pages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={page >= meta.pages}
                    onClick={() => setParams({ page: String(page + 1) })}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function StudiosPage() {
  return (
    <Suspense>
      <Explore />
    </Suspense>
  );
}

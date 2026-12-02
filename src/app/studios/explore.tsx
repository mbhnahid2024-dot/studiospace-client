"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { SafeImage } from "@/components/safe-image";

const CATEGORIES = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Art Workshop",
];

interface StudioItem {
  _id: string;
  name?: string;
  title?: string;
  category?: string;
  images?: string[];
  image?: string;
  pricePerHour?: number;
  hourlyRate?: number;
  location?:
    | {
        city?: string;
        address?: string;
      }
    | string;
  city?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStudioItem(value: unknown): value is StudioItem {
  if (!isRecord(value)) return false;

  return typeof value._id === "string" || typeof value.id === "string";
}

export const toArray = (response: unknown): StudioItem[] => {
  if (Array.isArray(response)) {
    return response.filter(isStudioItem).map((item) => ({
      ...item,
      _id: item._id || (item as StudioItem & { id?: string }).id || "",
    }));
  }

  if (!isRecord(response)) return [];

  const nestedData = response.data;

  const data =
    response.studios ??
    (isRecord(nestedData) ? (nestedData.studios ?? nestedData) : nestedData) ??
    response.items ??
    response.results ??
    [];

  if (!Array.isArray(data)) return [];

  return data.filter(isStudioItem).map((item) => ({
    ...item,
    _id: item._id || (item as StudioItem & { id?: string }).id || "",
  }));
};

export default function Explore() {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get("category") ?? "";

  const [studios, setStudios] = useState<StudioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudios() {
      try {
        setLoading(true);
        setError("");

        const query = category
          ? `?category=${encodeURIComponent(category)}`
          : "";

        const response = await fetch(`/api/studios${query}`, {
          method: "GET",
          credentials: "include",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load studios. Error ${response.status}`);
        }

        const result: unknown = await response.json();

        setStudios(toArray(result));
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadStudios();

    return () => controller.abort();
  }, [category]);

  function setCat(selectedCategory: string) {
    router.push(
      selectedCategory
        ? `/studios?category=${encodeURIComponent(selectedCategory)}`
        : "/studios",
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">Explore Studios</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {["", ...CATEGORIES].map((item) => (
          <button
            key={item || "all"}
            type="button"
            onClick={() => setCat(item)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              category === item ? "bg-black text-white" : "hover:bg-neutral-100"
            }`}
          >
            {item || "All"}
          </button>
        ))}
      </div>

      {loading && <p className="mt-10 text-neutral-500">Loading studios...</p>}

      {!loading && error && <p className="mt-10 text-red-600">{error}</p>}

      {!loading && !error && studios.length === 0 && (
        <p className="mt-10 text-neutral-500">
          No studios found in this category yet.
        </p>
      )}

      {!loading && !error && studios.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {studios.map((studio) => {
            const title = studio.title ?? studio.name ?? "Untitled Studio";

            const price = studio.hourlyRate ?? studio.pricePerHour;

            const location =
              typeof studio.location === "string"
                ? studio.location
                : (studio.location?.city ??
                  studio.location?.address ??
                  studio.city ??
                  "Location not specified");

            const image = studio.images?.[0] ?? studio.image ?? "";

            return (
              <Link
                key={studio._id}
                href={`/studios/${studio._id}`}
                className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={image}
                    alt={title}
                    className="transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4">
                  <span className="text-xs font-medium uppercase tracking-wide text-indigo-600">
                    {studio.category}
                  </span>

                  <h3 className="mt-1 text-lg font-semibold">{title}</h3>

                  <p className="text-sm text-neutral-500">{location}</p>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-semibold">
                      {price !== undefined && price !== null
                        ? `$${price}/hr`
                        : ""}
                    </span>

                    <span className="text-sm font-medium text-indigo-600">
                      View details →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}

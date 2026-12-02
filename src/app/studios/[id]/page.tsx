"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/safe-image";

interface StudioDetailsProps {
  params: Promise<{ id: string }>;
}

export default function StudioDetails({ params }: StudioDetailsProps) {
  const { id } = use(params);

  const [studio, setStudio] = useState<any>(null);
  const [active, setActive] = useState(0);
  const [state, setState] = useState<"loading" | "ok" | "missing">("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudio() {
      try {
        setState("loading");

        const response = await fetch(`/api/studios/${id}`, {
          credentials: "include",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Studio not found");
        }

        const result = await response.json();

        const studioData =
          result.studio ?? result.data?.studio ?? result.data ?? result;

        setStudio(studioData);
        setState("ok");
      } catch (error) {
        if (!controller.signal.aborted) {
          setState("missing");
        }
      }
    }

    loadStudio();

    return () => controller.abort();
  }, [id]);

  if (state === "loading") {
    return <p className="p-10">Loading studio...</p>;
  }

  if (state === "missing" || !studio) {
    return (
      <main className="p-10">
        <p>Studio not found.</p>
        <Link href="/studios" className="mt-4 inline-block text-indigo-600">
          Back to studios
        </Link>
      </main>
    );
  }

  const images: string[] =
    studio.images?.length > 0
      ? studio.images
      : studio.image
        ? [studio.image]
        : [];

  const title = studio.title ?? studio.name ?? "Studio";

  const price = studio.hourlyRate ?? studio.pricePerHour;

  const location =
    typeof studio.location === "string"
      ? studio.location
      : (studio.location?.city ??
        studio.location?.address ??
        "Location not specified");

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/studios" className="text-sm text-indigo-600">
        ← Back to studios
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-2">
        <div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border">
            {images.length > 0 ? (
              <SafeImage src={images[active] ?? ""} alt={title} />
            ) : (
              <div className="flex h-full items-center justify-center bg-neutral-100 text-neutral-500">
                No image available
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {images.map((src, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`h-16 w-20 overflow-hidden rounded-lg border-2 ${
                    index === active
                      ? "border-indigo-600"
                      : "border-transparent"
                  }`}
                >
                  <SafeImage src={src} alt={`${title} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-indigo-600">
            {studio.category}
          </span>

          <h1 className="mt-1 text-3xl font-bold">{title}</h1>

          <p className="mt-1 text-neutral-500">{location}</p>

          {price !== undefined && price !== null && (
            <p className="mt-4 text-2xl font-semibold">
              ${price}
              <span className="text-base font-normal text-neutral-500">
                {" "}
                / hour
              </span>
            </p>
          )}

          <p className="mt-6 whitespace-pre-line text-neutral-700">
            {studio.description}
          </p>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              className="rounded-xl bg-black px-6 py-3 font-medium text-white hover:bg-neutral-800"
            >
              Book now
            </button>

            <Link
              href={`/studios/edit/${studio._id ?? id}`}
              className="rounded-xl border px-6 py-3 font-medium hover:bg-neutral-100"
            >
              Edit
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

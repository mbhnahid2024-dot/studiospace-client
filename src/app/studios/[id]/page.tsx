"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/safe-image";

interface Studio {
  _id?: string;
  id?: string;
  name?: string;
  title?: string;
  category?: string;
  description?: string;
  hourlyRate?: number;
  pricePerHour?: number;
  image?: string;
  images?: string[];
  location?:
    | string
    | {
        city?: string;
        address?: string;
      };
}

interface StudioDetailsProps {
  params: Promise<{ id: string }>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStudio(value: unknown): value is Studio {
  if (!isRecord(value)) return false;

  return "_id" in value || "id" in value || "name" in value || "title" in value;
}

function extractStudio(result: unknown): Studio | undefined {
  if (!isRecord(result)) return undefined;

  // Response format: { studio: {...} }
  if (isStudio(result.studio)) {
    return result.studio;
  }

  const data = result.data;

  // Response format: { data: {...} }
  if (isStudio(data)) {
    return data;
  }

  // Response format: { data: { studio: {...} } }
  if (isRecord(data) && isStudio(data.studio)) {
    return data.studio;
  }

  // Response format: {...studio properties...}
  if (isStudio(result)) {
    return result;
  }

  return undefined;
}

export default function StudioDetailsPage({ params }: StudioDetailsProps) {
  const { id } = use(params);

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchStudio = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/studios/${id}`);

        if (!response.ok) {
          throw new Error("Failed to load studio details.");
        }

        const result: unknown = await response.json();
        const studioData = extractStudio(result);

        if (!studioData) {
          throw new Error("Studio not found.");
        }

        setStudio(studioData);
        setActiveImage(0);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Something went wrong.";

        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudio();
  }, [id]);

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-neutral-500">
          Loading studio details...
        </p>
      </main>
    );
  }

  if (error || !studio) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">
          Studio not found
        </h1>

        <p className="mt-3 text-neutral-600">
          {error || "This studio may have been removed."}
        </p>

        <Link
          href="/studios"
          className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-white hover:bg-neutral-800"
        >
          Browse Studios
        </Link>
      </main>
    );
  }

  const studioName = studio.title || studio.name || "Studio";

  const price = studio.hourlyRate ?? studio.pricePerHour ?? 0;

  const images =
    studio.images && studio.images.length > 0
      ? studio.images
      : studio.image
        ? [studio.image]
        : [];

  const currentImage = images[activeImage];

  const location =
    typeof studio.location === "string"
      ? studio.location
      : studio.location?.address ||
        studio.location?.city ||
        "Location not specified";

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link
        href="/studios"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black"
      >
        ← Back to studios
      </Link>

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-neutral-500">
            {studio.category || "Studio"}
          </p>

          <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
            {studioName}
          </h1>

          <p className="mt-3 text-neutral-600">📍 {location}</p>
        </div>

        <div className="rounded-xl border border-neutral-200 p-4 sm:min-w-44">
          <p className="text-sm text-neutral-500">Price per hour</p>

          <p className="mt-1 text-2xl font-bold text-neutral-900">
            ৳{price.toLocaleString("en-BD")}
          </p>
        </div>
      </div>

      <section className="mb-10">
        {currentImage ? (
          <div className="overflow-hidden rounded-2xl bg-neutral-100">
            <SafeImage
              src={currentImage}
              alt={studioName}
              className="h-[300px] w-full object-cover sm:h-[480px]"
            />
          </div>
        ) : (
          <div className="flex h-[300px] items-center justify-center rounded-2xl bg-neutral-100 text-neutral-500 sm:h-[480px]">
            No studio image available
          </div>
        )}

        {images.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`shrink-0 overflow-hidden rounded-lg border-2 ${
                  activeImage === index ? "border-black" : "border-transparent"
                }`}
              >
                <SafeImage
                  src={image}
                  alt={`${studioName} image ${index + 1}`}
                  className="h-20 w-28 object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-8 md:grid-cols-[1fr_320px]">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900">
            About this studio
          </h2>

          <p className="mt-4 whitespace-pre-line leading-7 text-neutral-600">
            {studio.description || "No description available."}
          </p>
        </div>

        <aside className="h-fit rounded-2xl border border-neutral-200 p-6">
          <p className="text-sm text-neutral-500">Hourly price</p>

          <p className="mt-2 text-3xl font-bold text-neutral-900">
            ৳{price.toLocaleString("en-BD")}
            <span className="text-base font-normal text-neutral-500">
              {" "}
              / hour
            </span>
          </p>

          <Link
            href={`/studios/edit/${studio._id ?? studio.id ?? id}`}
            className="mt-6 block w-full rounded-lg bg-black px-5 py-3 text-center font-medium text-white transition hover:bg-neutral-800"
          >
            Edit Studio
          </Link>

          <p className="mt-3 text-center text-xs text-neutral-500">
            Editing is subject to studio ownership permissions.
          </p>
        </aside>
      </section>
    </main>
  );
}

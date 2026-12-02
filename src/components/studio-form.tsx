"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SafeImage } from "@/components/safe-image";

const CATEGORIES = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Art Workshop",
];

type StudioData = {
  _id?: string;
  name?: string;
  title?: string;
  category?: string;
  description?: string;
  pricePerHour?: number | string;
  location?: string | { city?: string };
  city?: string;
  images?: string[];
  image?: string;
};

type Props = {
  mode?: "create" | "edit";
  initialData?: StudioData;
};

type FormData = {
  name: string;
  category: string;
  description: string;
  pricePerHour: number | string;
  city: string;
};

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export default function StudioForm({ mode = "create", initialData }: Props) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormData>({
    name: initialData?.name ?? initialData?.title ?? "",
    category: initialData?.category ?? CATEGORIES[0],
    description: initialData?.description ?? "",
    pricePerHour: initialData?.pricePerHour ?? "",
    city:
      typeof initialData?.location === "string"
        ? initialData.location
        : (initialData?.location?.city ?? initialData?.city ?? ""),
  });

  const [images, setImages] = useState<string[]>(
    initialData?.images?.length
      ? initialData.images
      : initialData?.image
        ? [initialData.image]
        : [],
  );

  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof FormData, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
  };

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return;

    setUploading(true);
    setError("");

    try {
      const urls: string[] = [];

      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);

        const res = await fetch("/api/uploads", {
          method: "POST",
          body: fd,
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error(`Upload failed (${res.status})`);
        }

        const json: { url: string } = await res.json();
        urls.push(json.url);
      }

      setImages((prev) => [...prev, ...urls]);
    } catch (error: unknown) {
      setError(getErrorMessage(error, "Upload failed"));
    } finally {
      setUploading(false);

      if (fileRef.current) {
        fileRef.current.value = "";
      }
    }
  }

  function addUrl() {
    const u = urlInput.trim();

    if (!u) return;

    if (u.includes("google.com/imgres")) {
      setError(
        "That is a Google results link. Right-click the image and choose 'Copy image address'.",
      );
      return;
    }

    if (!/^https?:\/\//.test(u)) {
      setError("Image link must start with http:// or https://");
      return;
    }

    setError("");
    setImages((p) => [...p, u]);
    setUrlInput("");
  }

  const removeImage = (i: number) =>
    setImages((p) => p.filter((_, idx) => idx !== i));

  const makeCover = (i: number) =>
    setImages((p) => [p[i], ...p.filter((_, idx) => idx !== i)]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      return setError("Studio name is required");
    }

    if (images.length === 0) {
      return setError("Add at least one image");
    }

    setSaving(true);

    try {
      const payload = {
        name: form.name.trim(),
        category: form.category,
        description: form.description.trim(),
        pricePerHour: Number(form.pricePerHour) || 0,
        location: { city: form.city.trim() },
        images,
      };

      const isEdit = mode === "edit" && Boolean(initialData?._id);

      const res = await fetch(
        isEdit ? `/api/studios/${initialData!._id}` : "/api/studios",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        },
      );

      if (!res.ok) {
        const j: { message?: string } = await res.json().catch(() => ({}));

        throw new Error(j.message || `Save failed (${res.status})`);
      }

      const json: {
        studio?: { _id?: string };
        data?: { _id?: string };
        _id?: string;
      } = await res.json();

      const saved = json.studio ?? json.data ?? json;
      const savedId = saved._id ?? initialData?._id;

      if (!savedId) {
        throw new Error("Studio saved, but its ID was not returned.");
      }

      router.push(`/studios/${savedId}`);
      router.refresh();
    } catch (error: unknown) {
      setError(getErrorMessage(error, "Something went wrong"));
    } finally {
      setSaving(false);
    }
  }

  const input =
    "w-full rounded-xl border border-neutral-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-1 block text-sm font-medium">Studio name</label>
        <input
          className={input}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Category</label>
          <select
            className={input}
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Price per hour ($)
          </label>
          <input
            type="number"
            min="0"
            className={input}
            value={form.pricePerHour}
            onChange={(e) => set("pricePerHour", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">City</label>
        <input
          className={input}
          value={form.city}
          onChange={(e) => set("city", e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Description</label>
        <textarea
          rows={5}
          className={input}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Photos (first one is the cover)
        </label>

        {images.length > 0 && (
          <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((src, i) => (
              <div
                key={src + i}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border"
              >
                <SafeImage src={src} alt={`Photo ${i + 1}`} />

                {i === 0 && (
                  <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white">
                    Cover
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/60 p-1.5 opacity-0 transition group-hover:opacity-100">
                  {i !== 0 ? (
                    <button
                      type="button"
                      onClick={() => makeCover(i)}
                      className="text-xs text-white"
                    >
                      Make cover
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="text-xs text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => uploadFiles(e.target.files)}
          />

          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-neutral-100 disabled:opacity-50"
          >
            {uploading ? "Uploading…" : "Upload images"}
          </button>

          <span className="text-sm text-neutral-400">or</span>

          <input
            className={`${input} max-w-xs`}
            placeholder="Paste direct image link"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
          />

          <button
            type="button"
            onClick={addUrl}
            className="rounded-xl border px-4 py-2 text-sm hover:bg-neutral-100"
          >
            Add
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving || uploading}
        className="w-full rounded-xl bg-black py-3 font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
      >
        {saving
          ? "Saving…"
          : mode === "edit"
            ? "Save changes"
            : "Create studio"}
      </button>
    </form>
  );
}

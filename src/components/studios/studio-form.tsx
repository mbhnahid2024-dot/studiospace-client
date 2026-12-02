"use client";

import { useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, api, errorMessage } from "@/lib/api";
import { AMENITIES } from "@/lib/constants";
import { CATEGORIES, type Category, type Studio } from "@/types";

export interface StudioPayload {
  title: string;
  category: Category;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  images: string[];
  amenities: string[];
  description: string;
}

interface Props {
  initial?: Studio;
  hostName: string;
  hostEmail: string;
  submitLabel: string;
  onSubmit: (p: StudioPayload) => Promise<void>;
}

const MAX_IMAGES = 6;
const MAX_DIMENSION = 1600; // px, longest side
const JPEG_QUALITY = 0.82;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // stay under Vercel's 4.5 MB limit

/** Resize + convert to JPEG in the browser so uploads stay small. */
async function compressImage(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_DIMENSION / Math.max(bitmap.width, bitmap.height),
    );
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY),
    );
    if (!blob) return file;

    const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
    return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
  } catch {
    // Browser could not decode it; fall back to the original file
    return file;
  }
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function StudioForm({
  initial,
  hostName,
  hostEmail,
  submitLabel,
  onSubmit,
}: Props) {
  const [f, setF] = useState({
    title: initial?.title ?? "",
    category: (initial?.category ?? "") as Category | "",
    hourlyRate: String(initial?.hourlyRate ?? ""),
    securityDeposit: String(initial?.securityDeposit ?? ""),
    maxCapacity: String(initial?.maxCapacity ?? ""),
    location: initial?.location ?? "",
    description: initial?.description ?? "",
  });
  const [images, setImages] = useState<string[]>(initial?.images ?? []);
  const [amenities, setAmenities] = useState<string[]>(
    initial?.amenities ?? [],
  );
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  function addUrl() {
    try {
      new URL(urlInput);
    } catch {
      return void toast.error("Enter a valid image URL.");
    }
    if (images.length >= MAX_IMAGES)
      return void toast.error(`You can add up to ${MAX_IMAGES} images.`);
    setImages((p) => [...p, urlInput]);
    setUrlInput("");
  }

  async function upload(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;

    const slots = MAX_IMAGES - images.length;
    if (slots <= 0)
      return void toast.error(`You can add up to ${MAX_IMAGES} images.`);

    const files = Array.from(fileList).slice(0, slots);
    if (fileList.length > slots) {
      toast.message(`Only ${slots} more image(s) can be added.`);
    }

    setUploading(true);
    try {
      const uploaded: string[] = [];

      // One request per image keeps every request under Vercel's body limit
      for (const original of files) {
        if (!original.type.startsWith("image/")) {
          toast.error(`${original.name} is not an image.`);
          continue;
        }

        const file = await compressImage(original);

        if (file.size > MAX_UPLOAD_BYTES) {
          toast.error(`${original.name} is too large even after compression.`);
          continue;
        }

        const fd = new FormData();
        fd.append("images", file); // must match upload.array("images") on the server

        // Server responds with data: [{ url, originalName, size, mimeType }]
        const result = await api.post<{ url: string }[]>("/uploads", fd);
        const url = result?.[0]?.url;

        if (!url)
          throw new Error("Upload succeeded but no image URL returned.");
        uploaded.push(url);
      }

      if (uploaded.length > 0) {
        setImages((p) => [...p, ...uploaded]);
        toast.success(
          uploaded.length === 1
            ? "Image uploaded."
            : `${uploaded.length} images uploaded.`,
        );
      }
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setUploading(false);
    }
  }

  function validate() {
    const e: Record<string, string> = {};
    if (f.title.trim().length < 3)
      e.title = "Title must be at least 3 characters.";
    if (!f.category) e.category = "Choose a category.";
    if (!(Number(f.hourlyRate) > 0))
      e.hourlyRate = "Enter an hourly rate above 0.";
    if (f.securityDeposit === "" || Number(f.securityDeposit) < 0)
      e.securityDeposit = "Enter a deposit (0 or more).";
    if (
      !(Number.isInteger(Number(f.maxCapacity)) && Number(f.maxCapacity) >= 1)
    )
      e.maxCapacity = "Capacity must be a whole number, at least 1.";
    if (f.location.trim().length < 3) e.location = "Enter the studio address.";
    if (images.length === 0) e.images = "Add at least one image.";
    if (f.description.trim().length < 20)
      e.description = "Overview must be at least 20 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate())
      return void toast.error("Please fix the highlighted fields.");
    setBusy(true);
    try {
      await onSubmit({
        title: f.title.trim(),
        category: f.category as Category,
        hourlyRate: Number(f.hourlyRate),
        securityDeposit: Number(f.securityDeposit),
        maxCapacity: Number(f.maxCapacity),
        location: f.location.trim(),
        images,
        amenities,
        description: f.description.trim(),
      });
    } catch (e) {
      if (e instanceof ApiError && e.errors)
        setErrors(Object.fromEntries(e.errors.map((x) => [x.path, x.message])));
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Title" error={errors.title}>
          <Input
            value={f.title}
            onChange={set("title")}
            placeholder="Northlight Cyclorama Studio"
          />
        </Field>
        <Field label="Category" error={errors.category}>
          <Select
            value={f.category}
            onValueChange={(v) =>
              setF((p) => ({ ...p, category: v as Category }))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Hourly rate ($)" error={errors.hourlyRate}>
          <Input
            type="number"
            min="1"
            step="0.01"
            value={f.hourlyRate}
            onChange={set("hourlyRate")}
          />
        </Field>
        <Field label="Security deposit ($)" error={errors.securityDeposit}>
          <Input
            type="number"
            min="0"
            step="0.01"
            value={f.securityDeposit}
            onChange={set("securityDeposit")}
          />
        </Field>
        <Field label="Maximum capacity" error={errors.maxCapacity}>
          <Input
            type="number"
            min="1"
            step="1"
            value={f.maxCapacity}
            onChange={set("maxCapacity")}
          />
        </Field>
        <Field label="Location / address" error={errors.location}>
          <Input
            value={f.location}
            onChange={set("location")}
            placeholder="12 Mill Road, Dhaka"
          />
        </Field>
      </div>

      <div className="space-y-3">
        <Label>Images (up to {MAX_IMAGES})</Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste an image URL"
            aria-label="Image URL"
          />
          <Button type="button" variant="outline" onClick={addUrl}>
            Add URL
          </Button>
          <Button type="button" variant="outline" asChild disabled={uploading}>
            <label className="cursor-pointer">
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ImagePlus className="size-4" />
              )}{" "}
              {uploading ? "Uploading…" : "Upload"}
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploading}
                className="sr-only"
                onChange={(e) => {
                  const input = e.currentTarget;
                  void upload(input.files).finally(() => {
                    input.value = "";
                  });
                }}
              />
            </label>
          </Button>
        </div>
        {errors.images && (
          <p role="alert" className="text-sm text-destructive">
            {errors.images}
          </p>
        )}
        {images.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {images.map((src, i) => (
              <li
                key={src + i}
                className="relative aspect-square overflow-hidden rounded-xl border bg-muted"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Studio image ${i + 1}`}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  aria-label={`Remove image ${i + 1}`}
                  onClick={() => setImages((p) => p.filter((_, x) => x !== i))}
                  className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-black/70 text-white"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <fieldset className="space-y-3">
        <legend className="mb-1 text-sm font-medium">Amenities</legend>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {AMENITIES.map((a) => (
            <label
              key={a}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <Checkbox
                checked={amenities.includes(a)}
                onCheckedChange={(c) =>
                  setAmenities((p) =>
                    c ? [...p, a] : p.filter((x) => x !== a),
                  )
                }
              />
              {a}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Detailed overview" error={errors.description}>
        <Textarea
          rows={6}
          value={f.description}
          onChange={set("description")}
          placeholder="Describe the space, the light, the equipment and house rules."
        />
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Host name (from your account)">
          <Input value={hostName} readOnly disabled />
        </Field>
        <Field label="Host email (from your account)">
          <Input value={hostEmail} readOnly disabled />
        </Field>
      </div>

      <Button type="submit" size="lg" disabled={busy || uploading}>
        {busy && <Loader2 className="size-4 animate-spin" />} {submitLabel}
      </Button>
    </form>
  );
}

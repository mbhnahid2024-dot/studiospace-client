import type { PageMeta } from "@/types";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public errors?: { path: string; message: string }[],
  ) {
    super(message);
  }
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: PageMeta;
}

async function raw<T>(
  method: string,
  path: string,
  body?: unknown,
): Promise<ApiResponse<T>> {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method,
    credentials: "include",
    cache: "no-store",
    headers:
      body === undefined || isForm
        ? undefined
        : { "Content-Type": "application/json" },
    body:
      body === undefined
        ? undefined
        : isForm
          ? (body as FormData)
          : JSON.stringify(body),
  });

  let json: {
    message?: string;
    errors?: { path: string; message: string }[];
  } | null = null;
  try {
    json = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok)
    throw new ApiError(
      res.status,
      json?.message ?? "Something went wrong. Please try again.",
      json?.errors,
    );
  return json as unknown as ApiResponse<T>;
}

export const api = {
  get: async <T>(path: string) => (await raw<T>("GET", path)).data,
  /** Returns { data, meta } for paginated lists */
  list: async <T>(path: string) => {
    const r = await raw<T>("GET", path);
    return { data: r.data, meta: r.meta };
  },
  post: async <T>(path: string, body?: unknown) =>
    (await raw<T>("POST", path, body ?? {})).data,
  patch: async <T>(path: string, body?: unknown) =>
    (await raw<T>("PATCH", path, body ?? {})).data,
  del: async <T>(path: string) => (await raw<T>("DELETE", path)).data,
};

export const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : "Something went wrong. Please try again.";

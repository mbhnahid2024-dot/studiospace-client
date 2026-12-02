"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/context/auth-context";

interface WishlistValue {
  isSaved: (studioId: string) => boolean;
  toggle: (studioId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [ids, setIds] = useState<Set<string>>(new Set());
  const userId = user?.id ?? null;

  useEffect(() => {
    if (loading || !userId) return;

    let active = true;

    api
      .get<string[]>("/wishlist/ids")
      .then((list) => {
        if (active) {
          setIds(new Set(list));
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [loading, userId]);

  const toggle = useCallback(
    async (studioId: string) => {
      if (!userId) {
        toast.info("Please log in to save studios.");
        router.push(`/login?next=${encodeURIComponent(pathname)}`);
        return;
      }

      const wasSaved = ids.has(studioId);

      const apply = (saved: boolean) =>
        setIds((prev) => {
          const next = new Set(prev);

          if (saved) next.add(studioId);
          else next.delete(studioId);

          return next;
        });

      apply(!wasSaved);

      try {
        if (wasSaved) {
          await api.del(`/wishlist/${studioId}`);
        } else {
          await api.post(`/wishlist/${studioId}`);
        }

        toast.success(
          wasSaved ? "Removed from saved studios." : "Saved to your wishlist.",
        );
      } catch (e) {
        apply(wasSaved);
        toast.error(errorMessage(e));
      }
    },
    [ids, userId, router, pathname],
  );

  const value = useMemo(
    () => ({
      isSaved: (id: string) => ids.has(id),
      toggle,
    }),
    [ids, toggle],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);

  if (!ctx) {
    throw new Error("useWishlist must be used inside <WishlistProvider>");
  }

  return ctx;
}

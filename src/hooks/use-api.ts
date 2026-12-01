"use client";

import { useEffect, useState } from "react";
import { api, errorMessage } from "@/lib/api";

export function useApi<T>(path: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!path) return;
    let active = true;
    setError(null);
    api
      .get<T>(path)
      .then((d) => active && setData(d))
      .catch((e) => active && setError(errorMessage(e)));
    return () => {
      active = false;
    };
  }, [path, tick]);

  return {
    data,
    setData,
    error,
    loading: !!path && data === null && !error,
    reload: () => {
      setData(null);
      setTick((n) => n + 1);
    },
  };
}

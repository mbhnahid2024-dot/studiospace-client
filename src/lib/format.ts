export const safeNext = (n: string | null) =>
  n && n.startsWith("/") && !n.startsWith("//") ? n : "/";

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n);

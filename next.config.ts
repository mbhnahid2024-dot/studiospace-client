import type { NextConfig } from "next";

// Server-only. Used by the rewrite below, never exposed to the browser.
const API_URL = process.env.API_URL ?? "http://localhost:8000";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // The browser only talks to Next.js. Next forwards /api/* to Express,
  // so every cookie is first-party (SameSite=Lax works, no CORS problems).
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
};

export default nextConfig;

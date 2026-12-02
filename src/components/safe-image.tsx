"use client";
import { useState } from "react";

const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='#6366f1'/><stop offset='1' stop-color='#ec4899'/>
      </linearGradient></defs>
      <rect width='100%' height='100%' fill='url(#g)'/>
      <text x='50%' y='50%' fill='white' font-size='42' font-family='sans-serif'
        text-anchor='middle' dominant-baseline='middle'>StudioSpace</text>
    </svg>`,
  );

// Google "imgres" links are result pages, not images
const isValid = (src?: string) =>
  !!src && /^(https?:\/\/|\/)/.test(src) && !src.includes("google.com/imgres");

export function SafeImage({
  src,
  alt,
  className = "",
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const finalSrc = failed || !isValid(src) ? FALLBACK : src!;
  return (
    // plain <img> avoids optimizer errors for any random remote host
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={finalSrc}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

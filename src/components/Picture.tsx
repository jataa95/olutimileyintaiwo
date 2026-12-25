import type { Painting } from "@/content/paintings";

/** The painting, always whole and never cropped. Files are pre-compressed WebP at 400px and full width. */
export function Picture({ painting: p, sizes, eager = false, className = "" }: { painting: Painting; sizes: string; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- srcset over pre-compressed files; the optimiser is never used
    <img
      className={`picture ${className}`}
      src={`/paintings/${p.slug}.webp`}
      srcSet={`/paintings/${p.slug}-400.webp 400w, /paintings/${p.slug}.webp ${p.px.w}w`}
      sizes={sizes}
      width={p.px.w}
      height={p.px.h}
      alt={p.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

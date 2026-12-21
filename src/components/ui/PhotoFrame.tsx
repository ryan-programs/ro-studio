import Image from "next/image";
import type { Photo } from "@/content/types";

type PhotoFrameProps = {
  photo: Photo;
  /** Responsive `sizes` hint for next/image. */
  sizes: string;
  priority?: boolean;
  /** Force an aspect ratio (e.g. "4 / 5") instead of the photo's own. */
  aspect?: string;
  /** Responsive aspect as Tailwind classes, e.g. "aspect-[4/3] md:aspect-[21/9]". Overrides `aspect`. */
  aspectClassName?: string;
  /** Slight zoom when an ancestor with the `group` class is hovered. */
  zoomOnHover?: boolean;
  className?: string;
};

/**
 * Every photograph on the site renders through this component.
 * Without a `src` it shows a clearly labelled development placeholder
 * framed with printer's crop marks; it never shows stock imagery.
 */
export function PhotoFrame({ photo, sizes, priority, aspect, aspectClassName, zoomOnHover, className = "" }: PhotoFrameProps) {
  const ratio = aspect ?? `${photo.width} / ${photo.height}`;
  const zoom = zoomOnHover
    ? "transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    : "";

  return (
    <div
      className={`relative overflow-hidden bg-sandstone ${aspectClassName ?? ""} ${className}`}
      style={aspectClassName ? undefined : { aspectRatio: ratio }}
    >
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${zoom}`}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      ) : (
        <div role="img" aria-label={`${photo.alt} (placeholder)`} className={`absolute inset-0 ${zoom}`}>
          <CropMarks />
          <span
            aria-hidden="true"
            className="absolute bottom-5 left-5 font-accent text-[1.0625rem] italic text-umber sm:bottom-6 sm:left-6"
          >
            {photo.placeholderLabel ?? "Photograph"}, placeholder
          </span>
        </div>
      )}
    </div>
  );
}

function CropMarks() {
  const mark = "absolute h-5 w-5 border-umber/45";
  return (
    <span aria-hidden="true">
      <span className={`${mark} top-4 left-4 border-t border-l`} />
      <span className={`${mark} top-4 right-4 border-t border-r`} />
      <span className={`${mark} bottom-4 left-4 border-b border-l`} />
      <span className={`${mark} right-4 bottom-4 border-r border-b`} />
    </span>
  );
}

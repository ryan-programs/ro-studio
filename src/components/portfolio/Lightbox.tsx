"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Photo } from "@/content/types";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

type LightboxProps = {
  title: string;
  photos: Photo[];
  /** Index of the photo to show, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

/**
 * Full-screen photo viewer on the native <dialog> element, which supplies
 * the focus trap, Escape to close, and focus return to the opening button.
 * Arrow keys, Home and End move between photos; a horizontal swipe does too.
 */
export function Lightbox({ title, photos, index, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const count = photos.length;
  const open = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Close if this view is hidden or unmounted (routes can stay mounted).
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const go = useCallback(
    (next: number) => {
      if (index === null) return;
      onIndexChange((next + count) % count);
    },
    [index, count, onIndexChange],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (index === null) return;
    if (e.key === "ArrowRight") go(index + 1);
    else if (e.key === "ArrowLeft") go(index - 1);
    else if (e.key === "Home") onIndexChange(0);
    else if (e.key === "End") onIndexChange(count - 1);
    else return;
    e.preventDefault();
  };

  const photo = index !== null ? photos[index] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title}, photo viewer`}
      onClose={() => onIndexChange(null)}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null || index === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-ivory backdrop:bg-charcoal open:grid open:grid-rows-[auto_1fr_auto]"
    >
      <div className="flex items-center justify-between gap-6 px-5 py-4 text-small sm:px-8">
        <p className="truncate">
          {title}
          {index !== null && count > 1 ? (
            <span className="ml-4 text-taupe tabular-nums" aria-live="polite">
              {index + 1} of {count}
            </span>
          ) : null}
        </p>
        <button type="button" onClick={() => onIndexChange(null)} className="link-draw -mr-2 p-2" autoFocus>
          Close
        </button>
      </div>

      <div className="relative min-h-0 px-5 sm:px-20">
        {photo ? (
          photo.src ? (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              className="object-contain px-5 sm:px-20"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <PhotoFrame photo={photo} sizes="80vw" className="max-h-full w-full max-w-[min(100%,60vh)]" />
            </div>
          )
        ) : null}

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => index !== null && go(index - 1)}
              className="absolute inset-y-0 left-0 hidden w-16 items-center justify-center text-small text-ivory/70 hover:text-ivory sm:flex"
              aria-label="Previous photo"
            >
              <span aria-hidden="true" className="block h-4 w-4 rotate-45 border-b border-l border-current" />
            </button>
            <button
              type="button"
              onClick={() => index !== null && go(index + 1)}
              className="absolute inset-y-0 right-0 hidden w-16 items-center justify-center text-small text-ivory/70 hover:text-ivory sm:flex"
              aria-label="Next photo"
            >
              <span aria-hidden="true" className="block h-4 w-4 -rotate-[135deg] border-b border-l border-current" />
            </button>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <p className="font-accent text-[1.0625rem] text-taupe italic">{photo?.alt}</p>
        {count > 1 ? (
          <div className="flex shrink-0 gap-6 text-small sm:hidden">
            <button type="button" onClick={() => index !== null && go(index - 1)} className="link-draw p-1">
              Previous
            </button>
            <button type="button" onClick={() => index !== null && go(index + 1)} className="link-draw p-1">
              Next
            </button>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}

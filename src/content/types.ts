/**
 * A photograph slot. Leave `src` empty to render a labelled placeholder;
 * add a path under /public/images (e.g. "/images/automotive/gt3-01.jpg")
 * to show the real photo. `alt` is required so no image ships without it.
 */
export type Photo = {
  src?: string;
  alt: string;
  width: number;
  height: number;
  /** Shown on the placeholder until a real photo is added. */
  placeholderLabel?: string;
  /** Where to keep the subject when the frame crops the photo (CSS object-position), e.g. "40% 50%". */
  focus?: string;
};

export type CategorySlug =
  | "portraits"
  | "automotive"
  | "food"
  | "products"
  | "pets"
  | "lifestyle"
  | "events"
  | "nature";

export type Category = {
  slug: CategorySlug;
  title: string;
  summary: string;
  cover: Photo;
};

export type NavItem = { label: string; href: string };

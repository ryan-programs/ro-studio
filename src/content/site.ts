import type { NavItem } from "./types";

/**
 * Studio-wide details. Edit here and every page updates.
 * Items marked TODO are development placeholders.
 */
export const site = {
  name: "RO STUDIO",
  descriptor: "Photography & Creative",
  tagline: "Every detail. Every moment.",
  founder: "Ryan Orozco",
  location: "Simi Valley, California",
  serviceArea: "Simi Valley and nearby areas",
  email: "rostudiophotos@gmail.com",
  // Production address, used for canonical links, the sitemap and social previews.
  // NEXT_PUBLIC_SITE_URL can override it (e.g. for a different domain).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://www.simivalleyphotos.com" : "http://localhost:3000"),
  // Add profiles here, e.g. { label: "Instagram", href: "https://www.instagram.com/yourhandle" }.
  // An empty list hides the links. TODO: Ryan's Instagram handle.
  socials: [] as { label: string; href: string }[],
  copyrightYear: 2026,
} as const;

export const primaryNav: NavItem[] = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

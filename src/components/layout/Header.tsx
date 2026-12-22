"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNav, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "./Wordmark";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname() ?? "/";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Close the menu whenever the route changes (routes can stay mounted).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  return (
    <header className="relative z-40">
      <Container className="flex items-center justify-between py-6 md:py-8">
        <Wordmark />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="link-draw text-small tracking-[0.02em] select-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="-mr-2 flex items-center gap-3 p-2 text-small select-none md:hidden"
        >
          Menu
          <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-2/3 self-end bg-current" />
          </span>
        </button>
      </Container>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onToggle={(e) => setOpen((e.currentTarget as HTMLDialogElement).open)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ivory text-charcoal backdrop:bg-charcoal/30 open:flex open:flex-col md:hidden"
      >
        <Container className="flex items-center justify-between py-6">
          <Wordmark />
          <button type="button" onClick={closeMenu} className="-mr-2 p-2 text-small" autoFocus>
            Close
          </button>
        </Container>

        <Container as="nav" aria-label="Primary" className="flex flex-1 flex-col justify-center">
          <ul className="space-y-2">
            {[{ label: "Home", href: "/" }, ...primaryNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={
                    (item.href === "/" ? pathname === "/" : isActive(pathname, item.href)) ? "page" : undefined
                  }
                  className="block py-1 font-display text-[2.75rem] leading-tight aria-[current=page]:italic"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>

        <Container className="border-t border-sandstone py-6">
          <p className="font-accent text-[1.0625rem] italic text-umber">{site.tagline}</p>
          <a href={`mailto:${site.email}`} className="link-rest mt-2 inline-block text-small">
            {site.email}
          </a>
        </Container>
      </dialog>
    </header>
  );
}

import Link from "next/link";
import { activeCategories } from "@/content/projects";
import type { CategorySlug } from "@/content/types";

type FilterBarProps = {
  /** The category being shown, or undefined for "All work". */
  active?: CategorySlug;
};

/**
 * Category filter. Each option is a real page, so filtering works without
 * JavaScript, can be bookmarked, and is crawlable. Scrolls sideways on phones.
 */
export function FilterBar({ active }: FilterBarProps) {
  const items = [{ href: "/portfolio", label: "All work", current: !active }].concat(
    activeCategories.map((c) => ({ href: `/portfolio/${c.slug}`, label: c.title, current: c.slug === active })),
  );

  return (
    <nav aria-label="Filter the portfolio by category" className="-mx-5 border-y border-sandstone sm:-mx-8 lg:mx-0">
      <ul className="flex snap-x scroll-px-5 gap-7 overflow-x-auto px-5 py-4 sm:scroll-px-8 [scrollbar-width:none] sm:px-8 lg:flex-wrap lg:px-0">
        {items.map((item) => (
          <li key={item.href} className="shrink-0 snap-start">
            <Link
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className="link-draw text-small whitespace-nowrap text-umber aria-[current=page]:text-charcoal"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

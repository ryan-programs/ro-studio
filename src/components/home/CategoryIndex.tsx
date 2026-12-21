import Link from "next/link";
import { activeCategories, projectsIn } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

/**
 * An editorial index of the eight categories. On wider screens, hovering or
 * focusing a row shows that category's cover beside the list (pure CSS, see
 * .cat-index in globals.css). On phones each row carries a small thumbnail.
 */
export function CategoryIndex() {
  return (
    <section aria-labelledby="categories-title" className="pb-24 md:pb-36">
      <Container>
        <SectionHeading
          id="categories-title"
          title="What the studio photographs"
          lede="Browse the work by subject. More categories are added as new work comes in."
          aside={<TextLink href="/portfolio">View the full portfolio</TextLink>}
        />

        <ul className="cat-index relative md:min-h-[32rem] md:pr-[calc(33.333%+2rem)]">
          {activeCategories.map((c) => {
            const count = projectsIn(c.slug).length;
            return (
              <li key={c.slug}>
                <Link
                  href={`/portfolio/${c.slug}`}
                  className="group flex items-center gap-5 border-t border-sandstone py-5 md:gap-8 md:py-7"
                >
                  <PhotoFrame
                    photo={c.cover}
                    aspect="4 / 5"
                    sizes="64px"
                    className="w-14 shrink-0 md:hidden [&_span]:hidden"
                  />
                  <span className="flex-1">
                    <span className="block font-display text-h3 transition-[letter-spacing] duration-500 group-hover:italic group-focus-visible:italic">
                      {c.title}
                    </span>
                    <span className="mt-1 block text-small text-umber lg:hidden">{c.summary}</span>
                  </span>
                  <span className="hidden w-[15rem] text-small text-umber lg:block">{c.summary}</span>
                  <span className="w-20 text-right text-small text-umber tabular-nums">
                    {count} {count === 1 ? "project" : "projects"}
                  </span>
                </Link>

                <div aria-hidden="true" className="cat-preview pointer-events-none absolute top-0 right-0 hidden w-1/3 md:block">
                  <PhotoFrame photo={c.cover} aspect="4 / 5" sizes="33vw" />
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

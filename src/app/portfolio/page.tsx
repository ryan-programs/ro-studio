import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { projects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/ui/Caption";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { FilterBar } from "@/components/portfolio/FilterBar";
import { PageIntro } from "@/components/portfolio/PageIntro";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected photography by RO STUDIO in Simi Valley, California.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {

  return (
    <>
      <PageIntro title="Portfolio" lede="Selected work by Ryan Orozco. Choose a category or browse everything.">
        <FilterBar />
      </PageIntro>

      <Container className="pb-24 md:pb-36">
        <h2 className="sr-only">All projects</h2>
        <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
          {projects.map((p) => {
            const category = categories.find((c) => c.slug === p.category);
            return (
              <li key={p.slug} className="mb-14 break-inside-avoid">
                <Link href={`/portfolio/${p.category}#${p.slug}`} className="group block">
                  <PhotoFrame
                    photo={p.cover}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    zoomOnHover
                  />
                  <h3 className="mt-4 text-h4">
                    <span className="link-draw">{p.title}</span>
                  </h3>
                  <Caption className="mt-1">
                    {[category?.title, p.location, p.year].filter(Boolean).join(", ")}
                  </Caption>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      <ContactCta />
    </>
  );
}

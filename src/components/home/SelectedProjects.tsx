import Link from "next/link";
import { categories } from "@/content/categories";
import { featuredProjects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { Caption } from "@/components/ui/Caption";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

// Placement for up to three featured projects: staggered across the grid.
const placement = [
  { cell: "md:col-span-5", aspect: "4 / 5", sizes: "(min-width: 768px) 42vw, 100vw" },
  { cell: "md:col-span-6 md:col-start-7 md:mt-56", aspect: "3 / 2", sizes: "(min-width: 768px) 50vw, 100vw" },
  { cell: "md:col-span-4 md:col-start-3 md:-mt-8", aspect: "4 / 5", sizes: "(min-width: 768px) 33vw, 100vw" },
];

export function SelectedProjects() {
  const projects = featuredProjects().slice(0, placement.length);

  return (
    <section aria-labelledby="projects-title" className="pb-24 md:pb-36">
      <Container>
        <SectionHeading
          id="projects-title"
          title="Selected projects"
          aside={<TextLink href="/portfolio">See every project</TextLink>}
        />

        <ul className="grid gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
          {projects.map((p, i) => {
            const place = placement[i];
            const category = categories.find((c) => c.slug === p.category);
            return (
              <li key={p.slug} className={place.cell}>
                <Link href={`/portfolio/${p.category}#${p.slug}`} className="group block">
                  <PhotoFrame photo={p.cover} aspect={place.aspect} sizes={place.sizes} zoomOnHover />
                  <h3 className="mt-5 text-h4">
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
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory } from "@/content/categories";
import { activeCategories, projectsIn } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/ui/Caption";
import { Rule } from "@/components/ui/Rule";
import { FilterBar } from "@/components/portfolio/FilterBar";
import { PageIntro } from "@/components/portfolio/PageIntro";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { ContactCta } from "@/components/home/ContactCta";

export function generateStaticParams() {
  return activeCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category || !activeCategories.includes(category)) return {};
  return {
    title: `${category.title} photography`,
    description: `${category.title} photography by RO STUDIO in Simi Valley. ${category.summary}`,
    alternates: { canonical: `/portfolio/${category.slug}` },
    openGraph: category.cover.src
      ? { images: [{ url: category.cover.src, width: category.cover.width, height: category.cover.height, alt: category.cover.alt }] }
      : undefined,
  };
}

export default async function CategoryPage({ params }: PageProps<"/portfolio/[category]">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category || !activeCategories.includes(category)) notFound();

  const list = projectsIn(category.slug);
  const at = activeCategories.indexOf(category);
  const prev = activeCategories[(at - 1 + activeCategories.length) % activeCategories.length];
  const next = activeCategories[(at + 1) % activeCategories.length];

  return (
    <>
      <PageIntro
        title={category.title}
        lede={category.summary}
        before={
          <Link href="/portfolio" className="link-rest mb-8 inline-block text-small text-umber">
            Portfolio
          </Link>
        }
      >
        <FilterBar active={category.slug} />
      </PageIntro>

      <Container className="pb-16 md:pb-24">
        {list.length === 0 ? (
          <p className="text-lede text-umber">New work in this category is on its way.</p>
        ) : (
          list.map((project, i) => (
            <section key={project.slug} id={project.slug} aria-labelledby={`${project.slug}-title`} className="scroll-mt-8">
              {i > 0 ? <Rule className="mb-12 md:mb-16" /> : null}
              <header className="mb-10 grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
                <div className="md:col-span-7">
                  <h2 id={`${project.slug}-title`} className="text-h2">
                    {project.title}
                  </h2>
                  <Caption className="mt-3">{[project.location, project.year].filter(Boolean).join(", ")}</Caption>
                </div>
                <div className="md:col-span-4 md:col-start-9">
                  <p className="text-body text-umber">{project.summary}</p>
                  <p className="mt-2 text-small text-umber">
                    {project.images.length} {project.images.length === 1 ? "photograph" : "photographs"}
                  </p>
                </div>
              </header>
              <div className="mb-16 md:mb-24">
                <ProjectGallery project={project} />
              </div>
            </section>
          ))
        )}

        <nav aria-label="More categories" className="grid grid-cols-2 gap-8 border-t border-sandstone pt-10">
          <Link href={`/portfolio/${prev.slug}`} className="group">
            <span className="block text-small text-umber">Previous category</span>
            <span className="mt-2 block font-display text-h3 group-hover:italic">{prev.title}</span>
          </Link>
          <Link href={`/portfolio/${next.slug}`} className="group text-right">
            <span className="block text-small text-umber">Next category</span>
            <span className="mt-2 block font-display text-h3 group-hover:italic">{next.title}</span>
          </Link>
        </nav>
      </Container>

      <ContactCta />
    </>
  );
}

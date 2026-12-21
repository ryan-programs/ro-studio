import { home } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/ui/Caption";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

/** A full-bleed photograph, then two images offset against the grid. */
export function FeaturedPhotography() {
  const { wide, pair } = home.featured;

  return (
    <section aria-labelledby="featured-title" className="pb-24 md:pb-36">
      <h2 id="featured-title" className="sr-only">
        Featured photography
      </h2>

      <figure>
        <PhotoFrame photo={wide.photo} sizes="100vw" aspectClassName="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2400/1030]" />
        <Container>
          <Caption as="figcaption" className="mt-4">
            {wide.caption}
          </Caption>
        </Container>
      </figure>

      <Container className="mt-16 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-24 md:gap-x-8">
        <figure className="col-span-8 md:col-span-4 md:col-start-2">
          <PhotoFrame photo={pair[0].photo} sizes="(min-width: 768px) 33vw, 66vw" />
          <Caption as="figcaption" className="mt-4">
            {pair[0].caption}
          </Caption>
        </figure>
        <figure className="col-span-9 col-start-4 md:col-span-5 md:col-start-7 md:mt-40">
          <PhotoFrame photo={pair[1].photo} sizes="(min-width: 768px) 42vw, 75vw" />
          <Caption as="figcaption" className="mt-4">
            {pair[1].caption}
          </Caption>
        </figure>
      </Container>
    </section>
  );
}

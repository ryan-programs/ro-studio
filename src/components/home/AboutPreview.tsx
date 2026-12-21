import { home } from "@/content/home";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/ui/Caption";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { TextLink } from "@/components/ui/TextLink";
import { Rule } from "@/components/ui/Rule";

export function AboutPreview() {
  const { title, body, portrait } = home.about;

  return (
    <section aria-labelledby="about-title" className="pb-24 md:pb-36">
      <Container>
        <Rule className="mb-12 md:mb-16" />
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-x-8">
          <figure className="w-3/4 md:col-span-4 md:w-auto">
            <PhotoFrame photo={portrait} sizes="(min-width: 768px) 33vw, 75vw" />
          </figure>
          <div className="md:col-span-6 md:col-start-6">
            <h2 id="about-title" className="text-h2">
              {title}
            </h2>
            <p className="mt-6 max-w-[34rem] text-lede text-umber">{body}</p>
            <Caption className="mt-6">
              {site.founder}, founder of {site.name}
            </Caption>
            <TextLink href="/about" className="mt-8 inline-block text-small">
              Read Ryan&rsquo;s story
            </TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

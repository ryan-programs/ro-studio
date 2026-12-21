import type { Metadata } from "next";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/ui/Caption";
import { Rule } from "@/components/ui/Rule";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${site.founder}, the photographer behind RO STUDIO in ${site.location}.`,
  alternates: { canonical: "/about" },
  openGraph: { images: [{ url: about.portrait.src, width: about.portrait.width, height: about.portrait.height, alt: about.portrait.alt }] },
};

export default function AboutPage() {
  return (
    <>
      <Container className="grid gap-12 pt-10 pb-24 md:grid-cols-12 md:gap-8 md:pt-16 md:pb-36">
        <figure className="md:col-span-5">
          <PhotoFrame photo={about.portrait} sizes="(min-width: 768px) 40vw, 100vw" priority />
          <Caption as="figcaption" className="mt-4">
            {site.founder}, founder
          </Caption>
        </figure>
        <div className="md:col-span-6 md:col-start-7 md:pt-12">
          <h1 className="text-h1">About the studio</h1>
          <p className="mt-8 font-display text-h3 leading-[1.3]">{about.intro}</p>
          <div className="mt-8 space-y-5 text-body text-umber">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Container>

      <section aria-labelledby="philosophy-title" className="pb-24 md:pb-36">
        <Container>
          <Rule className="mb-12 md:mb-16" />
          <h2 id="philosophy-title" className="text-h2">
            The approach
          </h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
            {about.philosophy.map((item) => (
              <div key={item.title}>
                <h3 className="text-h3 italic">{item.title}</h3>
                <p className="mt-4 text-body text-umber">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-title" className="bg-charcoal py-24 text-ivory md:py-32">
        <Container>
          <h2 id="process-title" className="text-h2">
            How a session works
          </h2>
          <ol className="mt-14 grid gap-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {about.process.map((step, i) => (
              <li key={step.title} className="border-t border-ivory/20 pt-6">
                <span className="font-display text-h3 text-taupe lining-nums">{i + 1}</span>
                <h3 className="mt-4 text-h4">{step.title}</h3>
                <p className="mt-3 text-small text-ivory/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}

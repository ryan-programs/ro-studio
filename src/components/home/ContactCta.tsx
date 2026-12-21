import { home } from "@/content/home";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/** A full-width sandstone band that sits just above the charcoal footer. */
export function ContactCta() {
  const { title, body } = home.contact;

  return (
    <section aria-labelledby="contact-cta-title" className="bg-sandstone">
      <Container className="grid gap-10 py-20 md:grid-cols-12 md:items-end md:gap-x-8 md:py-28">
        <h2 id="contact-cta-title" className="text-h1 md:col-span-7">
          {title}
        </h2>
        <div className="md:col-span-5 md:col-start-8">
          <p className="max-w-[30rem] text-lede">{body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Start an inquiry</Button>
            <Button href="/services" variant="outline">
              See services and pricing
            </Button>
          </div>
          <p className="mt-8 text-small">
            Or email{" "}
            <a href={`mailto:${site.email}`} className="link-rest">
              {site.email}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}

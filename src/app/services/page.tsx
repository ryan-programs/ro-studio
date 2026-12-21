import type { Metadata } from "next";
import { addOns, bookingTerms, formatPrice, prints, services, type Package } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Rule } from "@/components/ui/Rule";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { PageIntro } from "@/components/portfolio/PageIntro";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "Services and pricing",
  description:
    "Portrait, automotive, food and product, pet and event photography in Simi Valley, plus fine art prints. Session lengths, edited images and prices.",
  alternates: { canonical: "/services" },
};

const sectionLinks = [
  ...services.map((s) => ({ href: `#${s.id}`, label: s.title.replace(" photography", "") })),
  { href: "#prints", label: "Prints" },
  { href: "#add-ons", label: "Add-ons" },
  { href: "#booking", label: "Booking" },
];

const columns: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

function PackageCard({ pkg }: { pkg: Package }) {
  const quote = pkg.price.kind === "quote";
  return (
    <li className="flex flex-col bg-ivory p-6 md:p-8">
      <h3 className="text-h4">{pkg.name}</h3>
      <p className="mt-4 font-display text-[2.25rem] leading-none lining-nums">{formatPrice(pkg.price)}</p>

      {pkg.duration || pkg.images ? (
        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-sandstone pt-5 text-small">
          {pkg.duration ? (
            <>
              <dt className="text-umber">Session</dt>
              <dd>{pkg.duration}</dd>
            </>
          ) : null}
          {pkg.images ? (
            <>
              <dt className="text-umber">Edited images</dt>
              <dd>{pkg.images}</dd>
            </>
          ) : null}
        </dl>
      ) : null}

      {pkg.includes.length ? (
        <ul className="mt-5 space-y-1.5 text-small text-umber">
          {pkg.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-8">
        <Button href={`/contact?package=${pkg.id}`} variant="outline" className="w-full">
          {quote ? "Request a quote" : "Book a session"}
        </Button>
      </div>
    </li>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Services and pricing"
        lede="Sessions for people, pets, cars, food, products and events, plus fine art prints. Every package includes professionally edited images in an online gallery."
      >
        <nav aria-label="Services on this page" className="-mx-5 border-y border-sandstone sm:-mx-8 lg:mx-0">
          <ul className="flex snap-x scroll-px-5 gap-7 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:flex-wrap lg:px-0">
            {sectionLinks.map((l) => (
              <li key={l.href} className="shrink-0 snap-start">
                <a href={l.href} className="link-draw text-small whitespace-nowrap text-umber hover:text-charcoal">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <Container className="pb-24 md:pb-36">
        {services.map((service, i) => (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            className="scroll-mt-8 pb-20 md:pb-28"
          >
            {i > 0 ? <Rule className="mb-12 md:mb-16" /> : null}
            <header className="mb-10 grid gap-8 md:mb-12 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <h2 id={`${service.id}-title`} className="text-h2">
                  {service.title}
                </h2>
                <p className="mt-5 max-w-[32rem] text-lede text-umber">{service.intro}</p>
              </div>
              {service.photo ? (
                <div className="hidden md:col-span-3 md:col-start-10 md:block">
                  <PhotoFrame photo={service.photo} aspect="4 / 3" sizes="25vw" />
                </div>
              ) : null}
            </header>

            <ul
              className={`grid gap-px border border-sandstone bg-sandstone sm:grid-cols-2 ${columns[service.packages.length] ?? "lg:grid-cols-3"}`}
            >
              {service.packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </ul>

            {service.notes?.length ? (
              <div className="mt-6 space-y-1 text-small text-umber">
                {service.notes.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
            ) : null}
          </section>
        ))}

        {/* Prints */}
        <section id="prints" aria-labelledby="prints-title" className="scroll-mt-8 pb-20 md:pb-28">
          <Rule className="mb-12 md:mb-16" />
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <h2 id="prints-title" className="text-h2">
                {prints.title}
              </h2>
              <p className="mt-5 text-lede text-umber">{prints.intro}</p>
              <div className="mt-8 md:w-4/5">
                <PhotoFrame photo={prints.photo} aspect="4 / 3" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7 md:self-end">
              <dl>
                {prints.sizes.map((s) => (
                  <div key={s.size} className="flex items-baseline justify-between gap-6 border-t border-sandstone py-4">
                    <dt className="text-body">{s.size}</dt>
                    <dd className="font-display text-h4 lining-nums">{formatPrice(s.price)}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-sandstone pt-4 text-small text-umber">{prints.note}</p>
              <Button href="/contact?package=prints" variant="outline" className="mt-8">
                Ask about prints
              </Button>
            </div>
          </div>
        </section>

        {/* Add-ons and booking */}
        <div className="grid gap-16 md:grid-cols-12 md:gap-8">
          <section id="add-ons" aria-labelledby="add-ons-title" className="scroll-mt-8 md:col-span-6">
            <Rule className="mb-12 md:mb-16" />
            <h2 id="add-ons-title" className="text-h3">
              Additional services and add-ons
            </h2>
            <dl className="mt-8">
              {addOns.map((a) => (
                <div key={a.name} className="flex items-baseline justify-between gap-6 border-t border-sandstone py-3.5">
                  <dt className="text-small">{a.name}</dt>
                  <dd className="text-small whitespace-nowrap">{formatPrice(a.price)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="booking" aria-labelledby="booking-title" className="scroll-mt-8 md:col-span-5 md:col-start-8">
            <Rule className="mb-12 md:mb-16" />
            <h2 id="booking-title" className="text-h3">
              Booking information
            </h2>
            <ul className="mt-8">
              {bookingTerms.map((t) => (
                <li key={t} className="border-t border-sandstone py-3.5 text-small text-umber">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>

      <ContactCta />
    </>
  );
}

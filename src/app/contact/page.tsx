import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/ui/Caption";
import { ContactForm, ContactFormWithPackage } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start an inquiry with RO STUDIO, an independent photography studio in ${site.location}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="grid gap-16 pt-10 pb-24 md:grid-cols-12 md:gap-8 md:pt-16 md:pb-36">
      <div className="md:col-span-4">
        <h1 className="text-h1">Start an inquiry</h1>
        <p className="mt-6 text-lede text-umber">
          Tell Ryan about the photographs you have in mind. Every inquiry is read and answered personally, by email.
        </p>

        <dl className="mt-12 space-y-6 border-t border-sandstone pt-8 text-small">
          <div>
            <dt className="text-umber">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${site.email}`} className="link-rest">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-umber">Studio</dt>
            <dd className="mt-1">{site.location}</dd>
          </div>
          <div>
            <dt className="text-umber">Service area</dt>
            <dd className="mt-1">{site.serviceArea}</dd>
          </div>
        </dl>
        <Caption className="mt-10">A 25% deposit reserves your session once the details are agreed.</Caption>
      </div>

      <div className="md:col-span-7 md:col-start-6">
        <Suspense fallback={<ContactForm />}>
          <ContactFormWithPackage />
        </Suspense>
      </div>
    </Container>
  );
}

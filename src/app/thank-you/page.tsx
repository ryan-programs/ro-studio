import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { site } from "@/content/site";
import { SENT_COOKIE } from "@/lib/inquiry";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Inquiry sent",
  robots: { index: false, follow: false },
};

/** Shown only right after a successful submission; otherwise sends visitors to the form. */
async function Confirmation() {
  if (!(await cookies()).has(SENT_COOKIE)) redirect("/contact");

  return (
    <Container className="pt-16 pb-32 md:pt-24 md:pb-44">
      <div className="max-w-[40rem]">
        <h1 className="text-h1">Thank you. Your inquiry is on its way.</h1>
        <p className="mt-8 text-lede text-umber">
          Ryan will read it and reply by email. If you don&rsquo;t see a reply, check your spam folder, or write to{" "}
          <a href={`mailto:${site.email}`} className="link-rest text-charcoal">
            {site.email}
          </a>
          .
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/portfolio">View the portfolio</Button>
          <Button href="/" variant="outline">
            Back to the homepage
          </Button>
        </div>
      </div>
    </Container>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<Container className="min-h-[60vh]" />}>
      <Confirmation />
    </Suspense>
  );
}

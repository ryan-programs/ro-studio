import { site } from "@/content/site";

/**
 * Structured data that helps search engines show the studio as a local
 * photography business. Only facts from content/site.ts are used.
 */
export function StudioJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#studio`,
    name: site.name,
    description: `${site.descriptor} studio in ${site.location}.`,
    url: site.url,
    email: site.email,
    image: `${site.url}/opengraph-image.jpg`,
    founder: { "@type": "Person", name: site.founder },
    address: { "@type": "PostalAddress", addressLocality: "Simi Valley", addressRegion: "CA", addressCountry: "US" },
    areaServed: { "@type": "City", name: "Simi Valley" },
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

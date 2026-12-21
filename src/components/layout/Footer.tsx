import Link from "next/link";
import { activeCategories } from "@/content/projects";
import { primaryNav, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <Container className="pt-24 pb-10 md:pt-32">
        <div>
          <p className="font-display text-h1">
            {site.tagline.split(/(?<=\.)\s+/).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <Rule tone="dark" className="mt-20 mb-12 md:mt-28" />

        <div className="grid gap-12 text-small sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark tone="dark" />
            <p className="mt-6 max-w-[22rem] text-ivory/70">
              An independent studio led by {site.founder}, photographing across {site.serviceArea}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="mb-4 font-accent text-[1.0625rem] italic text-taupe">Studio</h2>
            <ul className="space-y-2.5">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-draw">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Portfolio categories" className="md:col-span-3">
            <h2 className="mb-4 font-accent text-[1.0625rem] italic text-taupe">Portfolio</h2>
            <ul className={`grid gap-x-6 gap-y-2.5 ${activeCategories.length > 4 ? "grid-cols-2" : ""}`}>
              {activeCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/portfolio/${c.slug}`} className="link-draw">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="mb-4 font-accent text-[1.0625rem] italic text-taupe">Get in touch</h2>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${site.email}`} className="link-draw">
                  {site.email}
                </a>
              </li>
              <li className="text-ivory/70">{site.location}</li>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="link-draw" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 text-caption text-ivory/55 sm:flex-row sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All photographs by {site.founder}.
          </p>
          <p>{site.location}</p>
        </div>
      </Container>
    </footer>
  );
}

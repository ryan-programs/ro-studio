import { home } from "@/content/home";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Caption } from "@/components/ui/Caption";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DevelopIn } from "@/components/motion/DevelopIn";

export function Hero() {
  const { intro, photo, caption } = home.hero;

  return (
    <section aria-labelledby="hero-title" className="pt-6 pb-24 md:pt-4 md:pb-36">
      <Container className="grid gap-y-10 md:grid-cols-12 md:gap-x-8">
        <div className="relative z-10 md:col-span-8 md:col-start-1 md:row-start-1 md:self-end md:pb-6">
          <h1 id="hero-title" className="text-display">
            {site.tagline.split(/(?<=\.)\s+/).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[28rem] text-lede text-umber md:mt-10">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-4 md:mt-10">
            <Button href="/portfolio">View the portfolio</Button>
            <Button href="/contact" variant="outline">
              Start an inquiry
            </Button>
          </div>
        </div>

        <figure className="md:col-span-5 md:col-start-8 md:row-start-1">
          <DevelopIn>
            <PhotoFrame photo={photo} aspect="4 / 5" sizes="(min-width: 768px) 42vw, 100vw" priority />
          </DevelopIn>
          <Caption as="figcaption" className="mt-4">
            {caption}
          </Caption>
        </figure>
      </Container>
    </section>
  );
}

import { home } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";

export function Intro() {
  const { statement, body } = home.intro;

  return (
    <section aria-labelledby="intro-title" className="pb-24 md:pb-36">
      <Container>
        <Rule className="mb-12 md:mb-16" />
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
          <h2 id="intro-title" className="sr-only">
            About the studio
          </h2>
          <p className="font-display text-h3 leading-[1.3] md:col-span-8">{statement}</p>
          <div className="space-y-5 text-body text-umber md:col-span-3 md:col-start-10 md:pt-2">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

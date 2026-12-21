import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="pt-16 pb-32 md:pt-24 md:pb-44">
      <div className="max-w-[40rem]">
        <h1 className="text-h1">This page isn&rsquo;t here.</h1>
        <p className="mt-8 text-lede text-umber">
          The link may be out of date, or the page may have moved. The portfolio and the homepage are good places to start.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/portfolio">View the portfolio</Button>
          <Button href="/" variant="outline">
            Go to the homepage
          </Button>
        </div>
      </div>
    </Container>
  );
}

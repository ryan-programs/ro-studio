import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type PageIntroProps = { title: string; lede?: ReactNode; before?: ReactNode; children?: ReactNode };

/** The opening of an inner page: large title, short introduction, optional extras below. */
export function PageIntro({ title, lede, before, children }: PageIntroProps) {
  return (
    <Container className="pt-10 pb-12 md:pt-16 md:pb-16">
      {before}
      <h1 className="text-h1">{title}</h1>
      {lede ? <p className="mt-6 max-w-[36rem] text-lede text-umber">{lede}</p> : null}
      {children ? <div className="mt-12 md:mt-16">{children}</div> : null}
    </Container>
  );
}

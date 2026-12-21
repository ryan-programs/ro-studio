import type { ReactNode } from "react";
import { Rule } from "./Rule";

type SectionHeadingProps = {
  title: ReactNode;
  /** Optional one or two sentence introduction. */
  lede?: ReactNode;
  /** Optional element aligned right of the title, e.g. a "View all" link. */
  aside?: ReactNode;
  as?: "h1" | "h2" | "h3";
  tone?: "light" | "dark";
  id?: string;
};

/**
 * Opens a section: a hairline across the column, then the title on the left
 * and an optional aside on the right. Left-aligned by design.
 */
export function SectionHeading({ title, lede, aside, as: Tag = "h2", tone = "light", id }: SectionHeadingProps) {
  return (
    <header className="mb-12 md:mb-16">
      <Rule tone={tone} className="mb-8 md:mb-10" />
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <Tag id={id} className="text-h2">
            {title}
          </Tag>
          {lede ? (
            <p className={`mt-5 max-w-[34rem] text-lede ${tone === "dark" ? "text-ivory/75" : "text-umber"}`}>{lede}</p>
          ) : null}
        </div>
        {aside ? <div className="md:col-span-4 md:justify-self-end md:pb-2">{aside}</div> : null}
      </div>
    </header>
  );
}

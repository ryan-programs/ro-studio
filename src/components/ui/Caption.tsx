import type { ReactNode } from "react";

type CaptionProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "p" | "figcaption" | "span";
};

/**
 * The editorial voice: Cormorant Garamond italic, used for photo captions,
 * credits and short asides. Never for headings or body copy.
 */
export function Caption({ children, tone = "light", className = "", as: Tag = "p" }: CaptionProps) {
  return (
    <Tag
      className={`font-accent text-[1.0625rem] leading-snug italic ${tone === "dark" ? "text-taupe" : "text-umber"} ${className}`}
    >
      {children}
    </Tag>
  );
}

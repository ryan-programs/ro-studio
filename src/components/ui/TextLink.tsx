import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type TextLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  /** "rest" is underlined until hovered; "draw" draws a line in on hover. */
  underline?: "rest" | "draw";
};

export function TextLink({ underline = "rest", className = "", ...rest }: TextLinkProps) {
  return <Link className={`${underline === "rest" ? "link-rest" : "link-draw"} ${className}`} {...rest} />;
}

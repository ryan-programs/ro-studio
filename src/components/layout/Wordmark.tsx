import Link from "next/link";
import { site } from "@/content/site";

type WordmarkProps = { tone?: "light" | "dark"; className?: string };

/** RO STUDIO wordmark with its descriptor. Links home. */
export function Wordmark({ tone = "light", className = "" }: WordmarkProps) {
  return (
    <Link href="/" className={`group inline-flex flex-col leading-none ${className}`}>
      <span className="font-sans text-[0.9375rem] font-medium tracking-[0.32em]">{site.name}</span>
      <span
        className={`mt-1.5 font-accent text-[0.9375rem] italic ${tone === "dark" ? "text-taupe" : "text-umber"}`}
      >
        {site.descriptor}
      </span>
    </Link>
  );
}

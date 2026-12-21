import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "solid" | "outline" | "solid-inverse" | "outline-inverse";

const base =
  "inline-flex items-center justify-center gap-3 border px-7 py-4 text-small font-medium tracking-[0.02em] " +
  "transition-colors duration-300 ease-[var(--ease-editorial)] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // On ivory
  solid: "border-charcoal bg-charcoal text-ivory hover:bg-transparent hover:text-charcoal",
  outline: "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
  // On charcoal
  "solid-inverse": "border-ivory bg-ivory text-charcoal hover:bg-transparent hover:text-ivory",
  "outline-inverse": "border-ivory/60 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
};

type Common = { variant?: Variant; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">;

/** Square-cornered button. Pass `href` to render a link that looks like a button. */
export function Button(props: AsLink | AsButton) {
  if (props.href !== undefined) {
    const { variant = "solid", className = "", children, href, ...rest } = props;
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant = "solid", className = "", children, type = "button", ...rest } = props;
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

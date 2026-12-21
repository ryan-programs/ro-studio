type RuleProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** A one-pixel divider. "dark" is for use on charcoal backgrounds. */
export function Rule({ tone = "light", className = "" }: RuleProps) {
  return (
    <hr
      className={`border-0 border-t ${tone === "dark" ? "border-ivory/20" : "border-sandstone"} ${className}`}
    />
  );
}

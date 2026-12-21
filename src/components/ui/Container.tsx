import type { ComponentPropsWithoutRef, ElementType } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/** The page column: a wide measure with generous, responsive gutters. */
export function Container<T extends ElementType = "div">({ as, className = "", ...rest }: ContainerProps<T>) {
  const Tag = as ?? "div";
  return <Tag className={`mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 ${className}`} {...rest} />;
}

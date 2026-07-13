import { cn } from "@/utils/utils";
import React from "react";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  tag: "h1" | "h2" | "h3" | "h4";
  variant?: "h1" | "h2" | "h3" | "h4";
}

const headingVariants = {
  h1: "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
  h2: "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
  h3: "scroll-m-20 text-2xl font-semibold tracking-tight",
  h4: "scroll-m-20 text-xl font-semibold tracking-tight",
};

export function H({ tag, variant, className, ...props }: HeadingProps) {
  const Component = tag;
  const visualVariant = variant ?? tag;

  return (
    <Component
      className={cn(headingVariants[visualVariant], className)}
      {...props}
    />
  );
}

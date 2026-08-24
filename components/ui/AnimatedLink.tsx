import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function AnimatedLink({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a className={cn("animated-link", className)} {...props}>
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </a>
  );
}

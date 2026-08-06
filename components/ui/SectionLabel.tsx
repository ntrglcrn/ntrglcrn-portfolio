import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function SectionLabel({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("section-label", className)} {...props} />;
}

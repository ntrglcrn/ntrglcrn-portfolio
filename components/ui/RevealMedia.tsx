"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, prefersReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function RevealMedia({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: motion.duration.slow,
          ease: motion.ease.inOut,
          scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
        },
      );
    }, ref);

    return () => context.revert();
  }, []);

  return (
    <div ref={ref} className={cn("reveal-media", className)} {...props}>
      {children}
    </div>
  );
}

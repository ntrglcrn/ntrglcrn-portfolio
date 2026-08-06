"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, prefersReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function RevealText({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from(ref.current, {
        autoAlpha: 0,
        y: motion.revealY,
        duration: motion.duration.slow,
        ease: motion.ease.out,
        scrollTrigger: { trigger: ref.current, start: "top 86%", once: true },
      });
    }, ref);

    return () => context.revert();
  }, []);

  return <div ref={ref} className={cn("reveal-text", className)} {...props} />;
}

export const motion = {
  duration: { fast: 0.25, normal: 0.6, slow: 0.9 },
  ease: { out: "power4.out", inOut: "power3.inOut" },
  stagger: 0.08,
  revealY: 40,
} as const;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

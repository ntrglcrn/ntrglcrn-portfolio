"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { motion, prefersReducedMotion } from "@/lib/animations";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: motion.ease.out } });
      timeline
        .from("[data-hero-eyebrow]", { autoAlpha: 0, duration: 0.3 })
        .from(
          "[data-hero-line] > span",
          { yPercent: 110, duration: 0.65, stagger: motion.stagger },
          0.1,
        )
        .from(
          "[data-hero-meta]",
          { autoAlpha: 0, y: 18, duration: 0.45, stagger: 0.06 },
          0.42,
        )
        .from("[data-hero-rule]", { scaleX: 0, duration: 0.65 }, 0.24)
        .from("[data-hero-scroll]", { autoAlpha: 0, duration: 0.3 }, 0.72);
    }, ref);

    return () => context.revert();
  }, []);

  return (
    <section ref={ref} className="hero" id="top" aria-labelledby="hero-title">
      <Container className="hero__inner">
        <p className="hero__eyebrow" data-hero-eyebrow>
          {home.hero.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title">
          {home.hero.title.map((line, index) => (
            <span key={line} className="hero__line" data-hero-line>
              <span className={index === 2 ? "serif-accent" : undefined}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div className="hero__rule" data-hero-rule />
        <div className="hero__meta">
          <p data-hero-meta>{home.hero.description}</p>
          <dl data-hero-meta>
            <div>
              <dt>{site.role}</dt>
              <dd>{site.name}</dd>
            </div>
            <div>
              <dt>{site.city}</dt>
              <dd>{site.availability}</dd>
            </div>
          </dl>
        </div>
        <a className="hero__scroll" href="#about" data-hero-scroll>
          <span>{home.hero.scrollLabel}</span>
          <span aria-hidden="true">↓</span>
        </a>
      </Container>
    </section>
  );
}

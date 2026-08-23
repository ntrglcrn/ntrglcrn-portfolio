"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { prefersReducedMotion } from "@/lib/animations";
import { MobileMenu } from "./MobileMenu";

gsap.registerPlugin(ScrollTrigger);

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!headerRef.current || !wordmarkRef.current || prefersReducedMotion()) {
      return;
    }

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(min-width: 768px)", () => {
        const header = headerRef.current;
        const wordmark = wordmarkRef.current;
        if (!header || !wordmark) return;

        gsap.to(wordmark, {
          scale: () =>
            13 / Number.parseFloat(getComputedStyle(wordmark).fontSize),
          y: () => {
            const style = getComputedStyle(wordmark);
            const scale = 13 / Number.parseFloat(style.fontSize);
            const targetTop =
              (header.offsetHeight -
                Number.parseFloat(style.lineHeight) * scale) /
              2;
            return targetTop - Number.parseFloat(style.top);
          },
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "+=240",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });
      });
    }, headerRef);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <Container className="site-header__inner">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          ref={wordmarkRef}
          className="wordmark"
          href="/"
          aria-label={site.name}
          data-morphing-wordmark
        >
          {site.monogram}
        </a>
        <nav className="desktop-nav" aria-label={site.ui.menuTitle}>
          {site.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          ref={triggerRef}
          className="menu-trigger"
          type="button"
          aria-expanded={open}
          aria-label={site.ui.openMenu}
          onClick={() => setOpen(true)}
        >
          {site.ui.openMenu}
        </button>
      </Container>
      <MobileMenu open={open} onClose={closeMenu} triggerRef={triggerRef} />
    </header>
  );
}

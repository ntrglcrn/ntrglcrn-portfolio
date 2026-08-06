"use client";

import { useCallback, useRef, useState } from "react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <a className="wordmark" href="#top" aria-label={site.name}>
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

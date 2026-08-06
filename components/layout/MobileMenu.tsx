"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, prefersReducedMotion } from "@/lib/animations";
import { site } from "@/content/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({ open, onClose, triggerRef }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    const context = gsap.context(() => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        overlayRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: motion.duration.normal },
      );
      gsap.from("[data-menu-item]", {
        autoAlpha: 0,
        y: 24,
        stagger: motion.stagger,
        duration: motion.duration.normal,
        ease: motion.ease.out,
      });
    }, overlayRef);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      context.revert();
      trigger?.focus();
    };
  }, [onClose, open, triggerRef]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={site.ui.menuTitle}
    >
      <div className="mobile-menu__top">
        <span>{site.monogram}</span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={site.ui.closeMenu}
        >
          {site.ui.closeMenu}
        </button>
      </div>
      <nav className="mobile-menu__nav" aria-label={site.ui.menuTitle}>
        {site.navigation.map((item, index) => (
          <a key={item.href} href={item.href} onClick={onClose} data-menu-item>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <p data-menu-item>{site.availability}</p>
    </div>
  );
}

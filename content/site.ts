import type { NavigationItem } from "@/types/content";

export const site = {
  name: "Alexandr Karbyshev",
  monogram: "ALEXANDR KARBYSHEV",
  role: "Product Designer · E-commerce & complex digital products",
  city: "Almaty, Kazakhstan",
  email: "alexandrkarb@gmail.com",
  telegram: "https://t.me/ntrglcrn",
  instagram: "https://instagram.com/ntrglcrnn",
  socials: [
    { label: "Telegram", href: "https://t.me/ntrglcrn" },
    { label: "Instagram", href: "https://www.instagram.com/ntrglcrnn" },
  ],
  availability: "Available for selected product collaborations",
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Navigation",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavigationItem[],
  seo: {
    title: "Alexandr Karbyshev — Senior Product Designer",
    description:
      "Product designer focused on e-commerce, complex digital products, and scalable design systems.",
  },
} as const;

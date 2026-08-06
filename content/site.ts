import type { NavigationItem } from "@/types/content";

export const site = {
  name: "Alex Morgan",
  monogram: "AM",
  role: "Product designer",
  city: "Almaty, Kazakhstan",
  email: "hello@alexmorgan.design",
  telegram: "https://t.me/alexmorgan",
  linkedin: "https://www.linkedin.com/",
  socials: [
    { label: "Telegram", href: "https://t.me/alexmorgan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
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
    title: "Alex Morgan — Product Designer",
    description:
      "Independent product designer shaping clear commerce experiences and scalable design systems.",
  },
} as const;

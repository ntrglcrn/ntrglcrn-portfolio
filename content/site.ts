import type { NavigationItem } from "@/types/content";

export const site = {
  name: "Alexandr Karbyshev",
  monogram: "ALEXANDR KARBYSHEV",
  role: "Product Designer · e-commerce и сложные продукты",
  city: "Алматы, Казахстан",
  email: "alexandrkarb@gmail.com",
  telegram: "https://t.me/ntrglcrn",
  instagram: "https://instagram.com/ntrglcrnn",
  socials: [
    { label: "Telegram", href: "https://t.me/ntrglcrn" },
    { label: "Instagram", href: "https://www.instagram.com/ntrglcrnn" },
  ],
  availability: "Открыт к новым проектам",
  ui: {
    skipToContent: "К содержимому",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    menuTitle: "Навигация",
  },
  navigation: [
    { label: "Работы", href: "#work" },
    { label: "Обо мне", href: "#about" },
    { label: "Контакты", href: "#contact" },
  ] satisfies NavigationItem[],
  seo: {
    title: "Александр Карбышев — Senior Product Designer",
    description:
      "Портфолио Александра Карбышева: e-commerce, внутренние продукты и дизайн-системы.",
  },
} as const;

import type { NavigationItem } from "@/types/content";

export const site = {
  name: "Alexandr Karbyshev",
  monogram: "ALEXANDR KARBYSHEV",
  role: "Product Designer · e-commerce и сложные цифровые продукты",
  city: "Алматы, Казахстан",
  email: "alexandrkarb@gmail.com",
  telegram: "https://t.me/ntrglcrn",
  instagram: "https://instagram.com/ntrglcrnn",
  socials: [
    { label: "Telegram", href: "https://t.me/ntrglcrn" },
    { label: "Instagram", href: "https://www.instagram.com/ntrglcrnn" },
  ],
  availability: "Открыт к избранным продуктовым коллаборациям",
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
      "Product Designer, специализирующийся на e-commerce, сложных цифровых продуктах и масштабируемых дизайн-системах.",
  },
} as const;

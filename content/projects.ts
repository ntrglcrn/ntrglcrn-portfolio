import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "luxury-commerce-redesign",
    title: "Luxury E-commerce Redesign",
    category: "Product strategy · UX/UI",
    year: "2025",
    image: "/images/project-commerce-cover.jpg",
    description:
      "A quieter, more decisive purchase journey for a multi-brand luxury retailer.",
    role: "Lead Product Designer",
    company: "Luxury retailer",
    scope: ["Product strategy", "UX/UI"],
    overview:
      "A focused redesign of the core shopping journey, balancing editorial character with clearer product discovery and purchase decisions.",
    problem:
      "Customers had to work too hard to compare products and understand what made each item worth choosing.",
    decisions: [
      "Simplified product discovery around the information customers use to decide.",
      "Reduced visual competition in the purchase journey.",
    ],
    solution:
      "A quieter storefront with clearer hierarchy, stronger product storytelling and a more direct path to purchase.",
    images: [
      {
        src: "/images/project-commerce-cover.jpg",
        alt: "Luxury commerce redesign",
        caption: "Temporary case image — replace with final project screens.",
      },
    ],
    nextProject: "commerce-design-system",
  },
  {
    slug: "commerce-design-system",
    title: "Commerce Design System",
    category: "Design systems",
    year: "2025",
    image: "/images/project-design-system-cover.jpg",
    description:
      "Shared foundations that helped product teams ship consistent storefronts faster.",
    role: "Product Designer",
    company: "Commerce platform",
    scope: ["Design systems"],
    overview:
      "Shared foundations for product teams building and maintaining multiple storefront experiences.",
    problem:
      "Repeated interface decisions created inconsistency and slowed down delivery across teams.",
    solution:
      "A practical set of shared foundations and reusable patterns for the highest-frequency commerce flows.",
    images: [
      {
        src: "/images/project-design-system-cover.jpg",
        alt: "Commerce design system",
      },
    ],
    nextProject: "product-attribute-management",
  },
  {
    slug: "product-attribute-management",
    title: "Product Attribute Management",
    category: "Enterprise product design",
    year: "2024",
    image: "/images/project-attributes-cover.jpg",
    description:
      "A focused workspace for managing thousands of product details without losing context.",
    role: "Product Designer",
    company: "Commerce platform",
    scope: ["Research", "Enterprise UX", "UI design"],
    overview:
      "A focused workspace for teams responsible for large, complex product catalogues.",
    context:
      "Merchandising teams manage thousands of attributes across products, categories and markets, often under tight publishing deadlines.",
    solution:
      "A structured editing workflow that keeps product context visible while making bulk changes safer and easier to review.",
    images: [
      {
        src: "/images/project-attributes-cover.jpg",
        alt: "Product attribute management workspace",
      },
    ],
    nextProject: "luxury-commerce-redesign",
  },
];

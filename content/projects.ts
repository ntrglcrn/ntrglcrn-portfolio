import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "viled-commerce-experience",
    title: "Viled Commerce Experience",
    category: "E-commerce product design",
    year: "Recent",
    image: "/images/project-commerce-cover.jpg",
    description:
      "Clearer product discovery and purchase journeys across Viled’s desktop and mobile storefronts.",
    // TODO: Verify exact title, dates, team composition, and ownership boundaries.
    role: "Product Designer",
    company: "Viled",
    scope: ["PLP and PDP", "Purchase journey", "Mobile commerce", "Design handoff"],
    overview:
      "Viled’s product discovery, evaluation, and purchase experience needed to work as one commerce system. I focused on the journey from product listing pages to product detail and mobile purchase flows, treating production behaviour—not isolated ideal-state screens—as the design output.",
    context:
      "The storefront had to support varied catalogue content, responsive use, commercial priorities, and an existing engineering environment. Changes needed to improve customer clarity while remaining reusable enough to support new products and future iterations.",
    problem:
      "Customers needed to compare products, understand the information that mattered, and move toward purchase without losing context. PLP, PDP, and mobile interactions could not be solved independently because uncertainty created in one step carried into the next.",
    decisions: [
      "Made the PLP useful for comparison by prioritising the few product signals that help customers decide what deserves a closer look, rather than loading every available attribute into each card.",
      "Structured the PDP as a decision sequence: product identity, choice, availability, delivery, and the primary action stay prominent; supporting information appears when it becomes useful.",
      "Kept interaction logic continuous between listing, detail, and purchase states so moving deeper into the journey did not require customers to relearn familiar controls.",
      "Treated mobile as a primary purchase context, with reachable actions, readable product information, and deliberate disclosure of secondary detail.",
      "Specified responsive states, content variation, and edge cases with engineering before handoff became a collection of one-off implementation decisions.",
    ],
    solution:
      "I reframed the storefront around product evaluation and purchase confidence. The resulting patterns connected PLP and PDP priorities, clarified product and variant information, and gave engineering explicit behaviour for mobile, responsive, and non-ideal content states.",
    // TODO: Add approved conversion, usability, task-success, or release evidence.
    result:
      "The work established a more coherent commerce foundation across discovery and purchase: clearer product evaluation, stronger continuity between PLP and PDP, and reusable product decisions that design and engineering could apply beyond one screen.",
    images: [
      {
        src: "/images/project-commerce-cover.jpg",
        alt: "Placeholder cover for the Viled commerce experience case study",
        caption: "Placeholder image — replace with approved project screens.",
      },
    ],
    nextProject: "commerce-design-system",
  },
  {
    slug: "commerce-design-system",
    title: "Commerce Design System",
    category: "Cross-platform design systems",
    year: "Recent",
    image: "/images/project-design-system-cover.jpg",
    description:
      "Shared tokens and component foundations for consistent commerce products across web, iOS, and Android.",
    // TODO: Verify exact title, dates, team composition, and ownership boundaries.
    role: "Product Designer",
    // TODO: Add the approved company or product name if it can be published.
    company: "Commerce platform",
    scope: ["Design tokens", "Figma and Tokens Studio", "Component foundations", "Cross-platform handoff"],
    overview:
      "Commerce products were being designed and implemented across web, iOS, and Android. I worked on a shared foundation that could reduce repeated decisions and keep the experience coherent without pretending every platform should look or behave identically.",
    context:
      "The system had to support active product delivery, make decisions legible in Figma and code, and respect native platform conventions. A library that looked complete in design files but was disconnected from production would only create another source of truth.",
    problem:
      "Recurring interface decisions were being solved more than once. Similar patterns could diverge between teams or platforms, increasing design and development work and making the customer experience less predictable.",
    decisions: [
      "Defined a practical token structure for shared colour, typography, spacing, radius, and other recurring visual decisions instead of encoding local exceptions as new system concepts.",
      "Used Figma and Tokens Studio to make foundational values reusable and reviewable, giving design and engineering a clearer common language.",
      "Separated shared product intent from platform expression: hierarchy, meaning, and interaction logic stayed consistent while web, iOS, and Android could use appropriate native patterns.",
      "Defined component states, content rules, and responsive or platform-specific behaviour—not only default appearance—before treating a pattern as reusable.",
      "Worked with engineers on naming, implementation constraints, and handoff so system decisions could map to production rather than end at the Figma library.",
    ],
    solution:
      "The system combined reusable tokens with component foundations for recurring commerce needs. It documented what should remain shared, where platform behaviour should differ, and how designers and engineers could carry the same decisions through their respective tools.",
    // TODO: Add approved adoption, component-coverage, delivery-time, or quality evidence.
    result:
      "Teams gained a clearer cross-platform foundation for commerce work, reducing duplicated design and development decisions while allowing native implementation where it improved usability or maintainability.",
    images: [
      {
        src: "/images/project-design-system-cover.jpg",
        alt: "Placeholder cover for the commerce design system case study",
        caption: "Placeholder image — replace with approved system documentation and implementation examples.",
      },
    ],
    nextProject: "product-attribute-management",
  },
  {
    slug: "product-attribute-management",
    title: "Product Attribute Management / Commerce CMS",
    category: "Complex commerce backoffice UX",
    year: "Recent",
    image: "/images/project-attributes-cover.jpg",
    description:
      "Scalable catalogue operations for attributes, dictionaries, category rules, and complex product structures.",
    // TODO: Verify product name, exact title, dates, users, team composition, and ownership boundaries.
    role: "Product Designer",
    // TODO: Add the approved company or product name if it can be published.
    company: "Commerce platform",
    scope: ["Information architecture", "Attribute library", "Category rules", "Complex product modelling"],
    overview:
      "Product information is commerce infrastructure: attributes, allowed values, category requirements, and product relationships determine what teams can publish and what customers see. I designed backoffice workflows for managing that structure at scale.",
    context:
      "The domain connected an attribute library, dictionaries of controlled values, category-level rules, and composite or non-composite products. The interface had to represent these relationships without requiring every operator to think like a data modeller.",
    problem:
      "Users needed to create and maintain catalogue structure, understand dependencies, and make safe changes across shared data. Treating each task as a separate form would hide how one decision affected categories, products, and downstream content.",
    decisions: [
      "Separated attribute definitions from dictionaries so teams could manage what a property means independently from the values it may accept.",
      "Made category rules an explicit layer showing which attributes apply, which are required, and how catalogue structure shapes product content.",
      "Kept common concepts consistent for composite and non-composite products, revealing relationship and inheritance complexity only where the product structure required it.",
      "Surfaced dependencies, validation, and impact at the point of change so operators could understand downstream consequences before editing shared definitions.",
      "Worked with product and engineering to translate domain language into an information model that was usable in the interface and implementable in the underlying system.",
    ],
    solution:
      "I organised the experience into understandable operational layers: reusable attributes, controlled dictionaries, category rules, and product structures. Workflows preserved context across those layers and prioritised safe editing for changes with broad catalogue impact.",
    // TODO: Add approved operator feedback, catalogue-throughput, error-rate, or adoption evidence.
    result:
      "The proposed experience gave product teams a clearer, more scalable way to manage shared definitions, category requirements, and complex product structures while keeping dependencies visible.",
    images: [
      {
        src: "/images/project-attributes-cover.jpg",
        alt: "Placeholder cover for the product attribute management case study",
        caption: "Placeholder image — replace with approved backoffice workflow screens.",
      },
    ],
    nextProject: "viled-commerce-experience",
  },
];

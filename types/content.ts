export type NavigationItem = {
  label: string;
  href: string;
};

export type CaseImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type CaseMetric = {
  value: string;
  label: string;
};

export type CaseBlock =
  | { type: "overview" | "context" | "problem" | "result"; body: string }
  | {
      type: "product-map";
      title: string;
      modules: string[];
      current: string;
      image?: CaseImage;
    }
  | {
      type: "system-architecture" | "flow-diagram";
      title: string;
      items: string[];
    }
  | { type: "process" | "key-decisions"; title: string; items: string[] }
  | { type: "full-width-media"; image: CaseImage }
  | { type: "media-grid"; images: CaseImage[] }
  | {
      type: "related-project";
      project: string;
      href: string;
      explanation: string;
      cta: string;
    };

export type NextProject = {
  title: string;
  description: string;
  href?: string;
  comingSoon?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  role?: string;
  company?: string;
  scope?: string[];
  overview?: string;
  problem?: string;
  context?: string;
  decisions?: string[];
  solution?: string;
  result?: string;
  images?: CaseImage[];
  metrics?: CaseMetric[];
  blocks?: CaseBlock[];
  nextProject?: string;
  next?: NextProject;
};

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
  nextProject?: string;
};

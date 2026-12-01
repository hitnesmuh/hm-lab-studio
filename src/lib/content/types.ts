export type ServiceSlug =
  | "ui-ux-design"
  | "website-development"
  | "web-app-development"
  | "mobile-development";

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  problem: string;
  scope: string[];
  deliverables: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  services: ServiceSlug[];
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  results: { label: string; value: string }[];
  stack: string[];
  cover?: string;
}

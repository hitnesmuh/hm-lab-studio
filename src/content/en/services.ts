import type { Service, ServiceSlug } from "@/lib/content/types";

/** Versi English src/content/services.ts. Slug sama; setiap field teks wajib ada. */
export const servicesEn: Record<ServiceSlug, Omit<Service, "slug">> = {
  "ui-ux-design": {
    name: "UI/UX Design",
    shortName: "UI/UX",
    summary: "Intuitive interfaces, built on user research.",
    seoTitle: "UI/UX Design Services in Bandung",
    seoDescription:
      "UI/UX design services from Bandung, Indonesia: user research, wireframes, prototypes, and design systems that make your product easy to use and ready to build.",
    problem:
      "Products that are hard to understand make users leave before they see the value. We design clear flows from the very start.",
    scope: ["UX research & audit", "Information architecture & wireframes", "Interactive prototypes", "Design systems"],
    deliverables: ["Handoff-ready Figma files", "Testable prototype", "Component documentation"],
  },
  "website-development": {
    name: "Website Development",
    shortName: "Website",
    summary: "Fast, SEO-friendly websites that represent your brand.",
    seoTitle: "Website Development Services",
    seoDescription:
      "Website development for company profiles and landing pages: fast, SEO-friendly, and easy to manage. From design to launch, handled by one team in Bandung.",
    problem:
      "Slow websites that are hard to update lose potential clients. We build sites that are fast, clean, and easy to manage.",
    scope: ["Company profiles & landing pages", "CMS integration", "Technical SEO", "Performance optimization"],
    deliverables: ["Launch-ready website", "Content management guide", "Lighthouse report"],
  },
  "web-app-development": {
    name: "Web App Development",
    shortName: "Web App",
    summary: "Secure, scalable dashboards and internal systems.",
    seoTitle: "Web App & Dashboard Development",
    seoDescription:
      "Web app, dashboard, and information system development that is secure and scalable, for business and government operations. Tell us what you need.",
    problem:
      "Manual processes and scattered spreadsheets slow your team down. We build systems that bring your workflows together.",
    scope: ["Dashboards & internal systems", "API integration", "Authentication & access control", "Scalable architecture"],
    deliverables: ["Production web application", "API documentation", "Code handover"],
  },
  "mobile-development": {
    name: "Mobile Development",
    shortName: "Mobile",
    summary: "Android & iOS apps, from design to release.",
    seoTitle: "Mobile App Development Services",
    seoDescription:
      "Android and iOS app development, from UI/UX design and engineering to release on the Play Store and App Store. Talk to us about your app idea.",
    problem:
      "Slow apps that crash often damage user trust. We build apps that are stable and pleasant to use.",
    scope: ["Android & iOS apps", "Mobile-first design", "Backend integration", "Store release"],
    deliverables: ["App on Play Store & App Store", "Source code", "Release guide"],
  },
};

import type { Industry } from "@/content/industries";

/** Terjemahan English halaman industri. Slug, layanan, dan studi kasus tetap dari src/content/industries.ts. */
export type IndustryEn = Pick<Industry, "name" | "seoTitle" | "seoDescription" | "intro" | "needs"> & {
  solutions: { title: string; text: string }[];
};

export const industriesEn: Record<string, IndustryEn> = {
  kesehatan: {
    name: "Healthcare & Clinics",
    seoTitle: "Healthcare Website & App Development",
    seoDescription:
      "Hospital websites, laboratory systems, LMS, and e-commerce for health products. See case studies for Diagnos, RSU Bahagia, and Neo Group by HITS Digital Studio.",
    intro:
      "We design and build digital products for laboratories, hospitals, and health brands: from informative profile websites to internal systems the team uses every day.",
    needs: [
      { title: "Service information that is easy to find", text: "Patients need to quickly find services, schedules, locations, and contacts, especially on their phones." },
      { title: "Organized internal workflows", text: "Test data, orders, and results need tidy records so the team doesn't depend on manual note-taking." },
      { title: "Selling health products online", text: "A clear catalog, cart, and order management for both customers and admins." },
    ],
    solutions: [
      { title: "Hospital & clinic profile websites", text: "A clear, responsive structure for service information." },
      { title: "Laboratory systems & internal dashboards", text: "Web apps for managing test workflows and operational data." },
      { title: "Health e-commerce & LMS", text: "Online stores and learning platforms for health brands." },
    ],
  },
  "e-commerce": {
    name: "E-Commerce & Retail",
    seoTitle: "E-Commerce Website Development",
    seoDescription:
      "Online stores, product CMS, and reseller systems for fashion, electronics, and health brands. See case studies for Kawit Fashion, BT-ACC, CLENP, and Soltech.",
    intro:
      "We build online stores and product management systems for brands that want to sell directly to customers, complete with an admin dashboard for the internal team.",
    needs: [
      { title: "A catalog that is easy to browse", text: "Customers need to find products, compare variants, and check out without confusion." },
      { title: "Product & order management", text: "The team needs to update stock, prices, and product content themselves without a developer." },
      { title: "Reseller networks", text: "Brands with resellers or dropshippers need separate sign-up and ordering flows." },
    ],
    solutions: [
      { title: "Online store UI/UX design", text: "A shopping flow from catalog to checkout designed for mobile." },
      { title: "E-commerce websites", text: "A fast online store that is ready to grow." },
      { title: "CMS & admin dashboards", text: "Products, orders, and content managed by your own team." },
    ],
  },
  "f-and-b": {
    name: "Restaurants & F&B",
    seoTitle: "Restaurant POS & Online Ordering Apps",
    seoDescription:
      "Point of sale (POS), QR menus, online ordering, and customer apps for restaurants and cafés. See the Tantri case studies by HITS Digital Studio in Bandung.",
    intro:
      "We design systems for food businesses: cashier, QR menu, online ordering, and customer apps, so operations in the kitchen and at the counter run more smoothly.",
    needs: [
      { title: "Fast checkout at the counter", text: "Cashiers need to record orders, payments, and split bills without long queues." },
      { title: "Ordering straight from the table", text: "Customers order through a QR menu and the order goes straight to the kitchen." },
      { title: "Customer relationships", text: "A customer app for repeat orders, promotions, and loyalty programs." },
    ],
    solutions: [
      { title: "Point of sale (POS)", text: "Multi-device cashier flow design for restaurants and cafés." },
      { title: "QR menu & online ordering", text: "Ordering from the table or from home, connected to operations." },
      { title: "Customer apps", text: "A mobile app for ordering and customer loyalty." },
    ],
  },
  pendidikan: {
    name: "Education & Sports",
    seoTitle: "LMS & Education Website Development",
    seoDescription:
      "LMS, school websites, online courses, and sports event systems. See case studies for OlaEdu, Diagnos, and CBI Sport Foundation by HITS Digital Studio, Bandung.",
    intro:
      "We build online learning platforms, websites for educational institutions, and systems for running sports programs, from registration to participant management.",
    needs: [
      { title: "Learning materials that are easy to access", text: "Learners need to access classes, materials, and their progress from anywhere." },
      { title: "Registration & participant management", text: "Institutions need to manage registration, schedules, and participant data in one place." },
      { title: "A convincing institution profile", text: "Prospective learners and parents look for program information before enrolling." },
    ],
    solutions: [
      { title: "LMS & online courses", text: "A platform for classes, materials, and learning progress." },
      { title: "School & foundation websites", text: "A clear institution profile and program information." },
      { title: "Event & finance systems", text: "Event registration, participants, and program financial records." },
    ],
  },
};

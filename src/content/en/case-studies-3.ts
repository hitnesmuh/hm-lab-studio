import type { CaseStudyEn } from "./case-studies";

/** Terjemahan English studi kasus 14–21. */
export const part3: Record<string, CaseStudyEn> = {
  "kasir-tantri": {
    title: "Point of Sale (Cashier)",
    industry: "F&B (Restaurants, Cafés & Food Businesses)",
    summary:
      "UI/UX design of Tantri's cashier system for F&B businesses, covering the checkout, order, payment, and outlet management flows.",
    challenge:
      "Cashiers in restaurants, cafés, and coffee shops handle a lot in one shift: taking orders at the counter and from tables, accepting payments by various methods, splitting bills, and managing tables. Owners and managers also need to monitor sales, stock, and staff schedules, often across more than one outlet. Tantri needed a cashier interface that stays easy to use in a busy outlet and consistent on phones, tablets, and computers.",
    approach:
      "Our scope was UI/UX design. We mapped the outlet's workflow into clear modules: Point of Sale, order management, back office, inventory, tables, and shifts, with separate roles for cashiers, managers, and owners. The checkout, order, and payment flows were designed to be short, including open bills, split bills, and split payments. Sensitive actions such as voiding a menu item or changing the payment method sit behind a PIN authorization step, and the interface follows Tantri's red identity.",
    solution:
      "Our design guides cashiers through recording transactions and receiving orders from the QR Menu, which are forwarded to the kitchen. The payment flow lets bills stay open, be split per item or per person, and be paid with several methods at once. Screens for owners and managers present sales and financial reports, stock and supplier management across outlets, and staff shift schedules and attendance.",
    features: [
      "Multi-Device POS — transactions stored centrally, accessed through the app and browser on phones, tablets, and computers.",
      "Integrated with QR Menu — customer orders from the table go straight to the cashier and kitchen.",
      "Open Bill, Split Bill & Split Payment — running bills, bill splitting, and payment with several methods.",
      "Sales & Financial Reports — summaries of transactions, expenses, and payment methods.",
      "Inventory & Multi-Outlet — stock, suppliers, stock takes, and distribution between outlets.",
      "Shifts & PIN Authorization — shift schedules, attendance, and PIN authorization for sensitive actions.",
    ],
    deliverables: ["UI/UX Design"],
    results: [
      { label: "Scope", value: "UI/UX Design" },
      { label: "Key features", value: "6 features" },
      { label: "User roles", value: "3 roles" },
    ],
  },
  "profil-satu-seller": {
    title: "Company Profile",
    industry: "Online Business — Reseller & Dropship",
    summary:
      "A profile website for a reseller and dropship program that invites prospective partners to join and shows the product catalog, reseller classes, and business articles.",
    challenge:
      "Jadiseller invites people to start an online business as resellers or dropshippers without having to stock goods themselves. Prospective partners need to understand how the program works, its benefits, and the products they can sell before deciding to sign up. The website also has to be the home of promotions, events, and business learning materials so prospective partners stay engaged.",
    approach:
      "The website is structured as a conversion path: a hero with a Join Now call to action, an explanation of how the program helps partners' businesses, then the latest events and promotions. A Register Now button is always available in the navigation. The design combines black and golden yellow with warm photography of people so it feels both convincing and friendly.",
    solution:
      "Visitors can learn about the program through benefit cards such as tailored solutions and business consultation, see dropship and reseller events and promotions, then browse the product catalog with search and an Order Now button. The Reseller Classes, Find a Mentor, and Articles menus help prospective partners learn before and after joining, with social sharing buttons on every article.",
    features: [
      "Join Prompts — a hero and a Register Now button in the navigation to sign up as a partner.",
      "Product Catalog — a product grid with search and an Order Now button.",
      "Events & Promotions — banners for the latest dropship and reseller program promotions.",
      "Reseller Classes & Mentors — dedicated menus for reseller classes and finding a mentor.",
      "Business Articles — an articles page with social sharing buttons.",
    ],
    deliverables: ["UI/UX Design", "Company Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "e-commerce-kawit-fashion": {
    title: "E-Commerce",
    industry: "Fashion",
    summary: "An online store website for Kawit Fashion to showcase and sell its product collections.",
    challenge:
      "Kawit Fashion needed its own online sales channel so customers could find and buy its collections at any time.",
    approach:
      "The e-commerce website was built with a focus on an easy-to-browse product catalog and a clear shopping flow for customers.",
    solution:
      "Kawit Fashion now has an online store that serves as a showcase for its collections and a direct purchase channel for customers. Store content is managed through a separate CMS.",
    deliverables: ["UI/UX Design", "E-Commerce Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Category", value: "E-Commerce" },
      { label: "Platform", value: "Web" },
    ],
  },
  "cms-kawit-fashion": {
    title: "E-Commerce CMS",
    industry: "Fashion",
    summary: "A content management system (CMS) for running Kawit Fashion's online store from one panel.",
    challenge:
      "Kawit Fashion's online store needed a way for the internal team to update the store's content without depending on developers.",
    approach:
      "The CMS was built as a web application separate from the storefront, so the team can manage store content through an admin panel.",
    solution:
      "The Kawit Fashion team can manage the online store's content from one panel, while customers keep shopping through the e-commerce website.",
    deliverables: ["UI/UX Design", "E-Commerce CMS"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Category", value: "Information System" },
      { label: "Platform", value: "Web" },
    ],
  },
  "profil-rsu-bahagia-makassar": {
    title: "Hospital Profile",
    industry: "Healthcare — Hospital",
    summary: "The profile website of RSU Bahagia Makassar, serving as the hospital's official source of information for the public.",
    challenge:
      "The public needs an easily accessible, official source of information about the hospital before deciding to visit.",
    approach:
      "The profile website was structured with concise information architecture so visitors can quickly find what they are looking for.",
    solution: "RSU Bahagia Makassar now has an official profile website that introduces the hospital to the public.",
    deliverables: ["UI/UX Design", "Hospital Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Category", value: "Company Profile" },
      { label: "Platform", value: "Web" },
    ],
  },
  "profil-tour-travel-hajj": {
    title: "Company Profile",
    industry: "Hajj & Umrah Travel",
    summary:
      "A profile website for a Hajj and Umrah travel agency showing travel packages, service information, FAQs, and contact channels.",
    challenge:
      "Prospective pilgrims need to compare Hajj and Umrah packages, understand prices and registration steps, and trust the agency's credibility before contacting the team. The agency also needs to answer recurring questions without handling each one individually.",
    approach:
      "The website flows from introduction to contact: a hero with a Get Started call to action, About Us with a video, services, sequential steps, then FAQs. The top bar holds the phone number, email, opening hours, and social media, while a Contact Us button is always visible. The design uses dark teal and light blue with photography of the Holy Land.",
    solution:
      "Prospective pilgrims can browse packages filtered by Hajj and Umrah, see prices, and choose a package. The About Us and services pages build trust, numbered steps explain the process, and the FAQ answers common registration questions. The contact page shows a map of the office location along with WhatsApp, email, and social media.",
    features: [
      "Package List — package cards with Hajj and Umrah filters, prices, and a Choose Package button.",
      "Profile & Video — an About Us section with an introduction video.",
      "Numbered Steps — a sequential explanation for prospective pilgrims.",
      "FAQ — common questions about Hajj and Umrah registration in an accordion.",
      "Full Contact Details — office map, WhatsApp, email, and social media.",
    ],
    deliverables: ["UI/UX Design", "Company Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "sistem-antrean-antree": {
    title: "Queue Management System",
    industry: "Technology — Queue Management",
    summary:
      "Antree.id's web panel for managing queues, queue number displays, per-vendor reports, and games content for waiting customers.",
    challenge:
      "Antree.id serves many vendors, each managing its own queue. Staff need to call and move queue numbers quickly, customers need to see the number being called, and managers need reports on queue volume per period for each vendor.",
    approach:
      "The panel was built with a sidebar per module, summary cards at the top, and a date range filter reused across the dashboard and reports. Queues are shown as a board with a column per status so progress is visible at a glance. The design uses Antree.id's cyan blue on a white background.",
    solution:
      "Users sign in through a login page that also supports Google and Apple accounts. Admins see the list of vendors with the number of active vendors and total queues, then open per-vendor reports with daily charts and tables. Staff manage queues in the New, Serving, Skipped, and Done columns, display queue numbers on screen, generate QR codes, and manage the list of games.",
    features: [
      "Queue Board by Status — New, Serving, Skipped, and Done columns.",
      "Queue Number Display — the number being called along with the next in line.",
      "Vendor Management — a vendor list with a summary of active vendors and total queues.",
      "Reports & Charts — per-vendor queue reports with a date range filter.",
      "QR Codes & Games — QR codes for customers and management of the games list.",
      "Flexible Login — sign in with email or a Google or Apple account.",
    ],
    deliverables: ["UI/UX Design", "Queue System Web App", "Admin Dashboard"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "6 features" },
      { label: "Queue statuses", value: "4 columns" },
    ],
  },
  "profil-antree-indonesia": {
    title: "Company Profile",
    industry: "Technology — Queue Management",
    summary:
      "Antree.id's profile website, introducing its queue system with mobile tickets and games and inviting businesses to register for a demo.",
    challenge:
      "Antree.id needs to explain to prospective business clients how its queue system works and what sets it apart: customers can wait from anywhere while playing games. This explanation has to lead to one clear action, registering for a demo.",
    approach:
      "The website opens with the headline Enjoy Queue Fun with Games and cheerful 3D character illustrations. A Register a Demo button appears in the navigation, the hero, and the closing section. Features are grouped into tabs, and the reasons to choose Antree.id are presented as illustrated points. The design uses cyan and coral with wavy shapes.",
    solution:
      "Visitors can watch an introduction video, explore features such as booking, messaging services, and reporting, then understand the flow: self check-in by scanning a QR code to get a mobile ticket, then waiting remotely while playing games. Calls to register for a demo and ask questions via WhatsApp close the page, supported by a floating WhatsApp button and a footer with office contacts.",
    features: [
      "Register a Demo — demo sign-up prompts in the navigation, hero, and closing section.",
      "Introduction Video — an embedded Antree.id video.",
      "Feature Tabs — booking, messaging services, and reporting in tabs.",
      "QR Check-In Flow — an explanation of mobile tickets and waiting while playing games.",
      "WhatsApp Contact — a floating button and prompts to ask questions via WhatsApp.",
    ],
    deliverables: ["UI/UX Design", "Company Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
};

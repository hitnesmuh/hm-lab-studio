import type { CaseStudyEn } from "./case-studies";

/** Terjemahan English studi kasus 1–7 (urutan sama dengan src/content/case-studies.ts). */
export const part1: Record<string, CaseStudyEn> = {
  "undangan-pernikahan-digital": {
    title: "Digital Wedding Invitation",
    client: "Private Client",
    industry: "Weddings & Events",
    summary:
      "A night-garden-themed wedding invitation website with a personal link for every guest, per-event RSVP, QR entry cards, and a family page for sending invitations via WhatsApp.",
    challenge:
      "Printed invitations are expensive and hard to track: the family doesn't know who has received one, who will attend, or how many people are coming to the ceremony or the reception. Ordinary digital invitations also feel generic and don't greet guests by name.",
    approach:
      "We designed the invitation as the experience of opening an envelope: guests see their name on a sealed envelope, tap Open invitation, then music starts and the rooms open one by one. Every guest has a personal address generated from the guest list in Excel, complete with the events they may attend and their headcount quota. Guest data, RSVPs, and wishes are stored in a database that only the invitation server can access.",
    solution:
      "Guests can view the ceremony and reception details, save the schedule to their calendar, open the map, confirm attendance within their quota, write wishes, and receive a QR entry card. The family uses a dedicated page to see the status of every invitation and send it via WhatsApp with a ready-made message, then export RSVP answers back to Excel.",
    features: [
      "Personal Link per Guest — the envelope greets the guest by name, with the events and headcount that match their invitation.",
      "RSVP & QR Entry Card — per-event attendance confirmation within the quota, then a QR card to show at the venue.",
      "Schedule, Map & Calendar — countdown, event calendar, map link, and a calendar file guests can save.",
      "Guest Book & Digital Gifts — wishes from guests and bank account numbers that are easy to copy.",
      "Family Page — invitation status per guest and a WhatsApp button with a ready-to-send message, with separate access for each side of the family.",
      "Excel Import & Export — the guest list is imported from Excel and RSVP answers are exported back to Excel.",
    ],
    deliverables: ["UI/UX Design", "Invitation Website", "Family Page", "Database & Guest List Scripts", "Automated Testing"],
    results: [
      { label: "Scope", value: "UI/UX + Web + Database" },
      { label: "Key features", value: "6 features" },
      { label: "Guests", value: "Personal links" },
    ],
  },
  "piggy-money-manager": {
    title: "Piggy Money Manager",
    client: "HITS Digital Studio (internal product)",
    industry: "Personal Finance",
    summary:
      "A personal finance and budgeting app that keeps working offline, can read bank notification screenshots, and keeps user data on their phone.",
    challenge:
      "Recording daily expenses is tedious, so many people stop after a few days. Financial data is also very personal: users want to know where their money goes without handing all their data to a server, and the app has to keep working when the signal drops.",
    approach:
      "We built Piggy as an offline-first app: every transaction is stored first in a local database on the phone, then synced to the server when online using idempotency keys so no transaction is duplicated. Amounts are stored as integers in cents, never as raw decimals, so balances are always exact. To speed up entry, text in screenshots of bank notifications, e-wallets, and receipts is read directly on the device.",
    solution:
      "Users can manage multiple wallets, record income and expenses, set budgets per category, and track savings goals as well as debts and loans. Transaction screenshots land in a To Review inbox as drafts that only need confirming. Copilot builds financial insights from local data without sending anything off the phone, and privacy mode masks every amount on screen.",
    features: [
      "Multiple Wallets & Transactions — balance per wallet, income, expenses, and recurring transactions.",
      "Transaction Screenshot Reading — on-device OCR for bank notifications, e-wallets, and receipts, reviewed in the To Review inbox.",
      "Budgets, Goals & Debts — budgets per category, savings goals, and debts and loans per contact.",
      "Copilot Insights — rule-based financial insights calculated on the phone, without a network connection.",
      "Reports & PDF Export — cash-flow summaries and reports that can be shared.",
      "Offline-First & Privacy — sync when online, biometric lock, secure token storage, and a hide-balance mode.",
    ],
    deliverables: ["UI/UX Design", "Mobile App (Android & iOS)", "REST API & Database", "CI/CD & Automated Testing"],
    results: [
      { label: "Scope", value: "UI/UX + Mobile + API" },
      { label: "Key features", value: "6 features" },
      { label: "Mode", value: "Offline-first" },
    ],
  },
  "sistem-penggantian-biaya-sectoor": {
    title: "Expense Reimbursement System",
    industry: "Logistics & Courier",
    summary:
      "A platform for submitting, approving, and tracking operational expense reimbursements for couriers and field staff.",
    challenge:
      "Couriers and field staff pay operational costs such as tolls, fuel, parking, and delivery-related purchases. Their claims need tidy records and proof so they can be approved and handed over quickly.",
    approach:
      "The system was designed as a web-based platform that simplifies reimbursement requests. Users record expenses and submit claims with proof directly from a mobile device or desktop, with approval flows and access separated by role.",
    solution:
      "The system improves efficiency, reduces manual administrative work, and ensures transparency in operational reimbursements, tailored to the needs of a fast-moving courier team.",
    features: [
      "Quick Request Form — record expense details and upload photo proof.",
      "Approval Flow — automatic status tracking through supervisor and finance approval stages.",
      "Document Handover Tracking — manage the handover of physical proof when needed.",
      "Role-Based Access — separate views and access for couriers, approvers, and the finance team.",
      "Dashboard & History — real-time claim status updates and access to previous requests.",
    ],
    deliverables: ["UI/UX Design", "Expense Reimbursement System for Couriers", "Cloud Hosting & Domain", "Support and Maintenance"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "cms-penggantian-biaya-sectoor": {
    title: "Cash Handover System",
    industry: "Logistics & Cash Handover Services",
    summary:
      "A web-based system for managing cash handovers from customer outlets, with denomination breakdowns, officer details, and access control.",
    challenge:
      "Sectoor's internal team needs to monitor cash handovers from many corporate customer outlets handled by couriers in the field. Every handover includes a breakdown of rupiah denominations, location, schedule, and the officer on duty, so records must be tidy and traceable. Administrators and the finance team also need one place to manage customer data and destination accounts, the list of handover locations, and user accounts with different roles.",
    approach:
      "We designed the cash handover system as a web admin panel with a grouped sidebar: Overview, Master Data, Users, Transactions, and History. A breadcrumb at the top and paginated tables with search keep navigation consistent across modules. Handover status is marked with colored badges so progress can be scanned quickly. A white–cream palette with gold accents for primary buttons and black for chart contrast keeps the interface calm for daily use.",
    solution:
      "Through this panel, administrators and finance can manage customer data, destination accounts, and handover locations with their PICs, including officer departure and arrival times. Every handover transaction is recorded with receipts per rupiah denomination and an automatically calculated total, an easy-to-track status, and officer details. The dashboard shows monthly charts of customers and locations plus the latest handover activity, while the users module manages access for the Administrator, Finance, and Courier roles.",
    features: [
      "Receipts per Denomination — record the number of notes per rupiah denomination with an automatically calculated total.",
      "Customer & Location Management — customer company data, destination accounts, and the list of handover locations with PICs.",
      "Location Scheduling — a location form with officer departure and arrival times.",
      "Handover Status Tracking — a transaction list with status badges and a detail page with officer information.",
      "Role-Based Access — user management with Administrator, Finance, and Courier roles.",
      "Summary Dashboard — monthly charts of customers and locations and the latest handover activity.",
    ],
    deliverables: ["UI/UX Design", "Admin Dashboard"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "6 features" },
      { label: "User roles", value: "3 roles" },
    ],
  },
  "e-commerce-neo-group": {
    title: "E-Commerce",
    industry: "Health & Lifestyle",
    summary:
      "An online store for Neo's health and lifestyle products that also serves as the entry point to the membership program for shoppers.",
    challenge:
      "Neo sells several product lines at once, from herbal supplements and skincare to sportswear. Shoppers need to find the right product quickly, choose a variant, complete the purchase, and track their order without confusion. At the same time, the brand has a membership program that needs to be introduced to shoppers directly within the shopping experience, not through a separate channel.",
    approach:
      "We organized the catalog by the brand's product lines (Herbal, Skin, Market, Essential) so shoppers can filter by need right away. The main navigation includes Membership and Track My Order so both are always within reach. A black announcement bar at the top serves as a channel for promotions and invitations to join the membership. Visually, we chose a premium black-and-white monochrome style with large product and model photography and rounded cards.",
    solution:
      "Shoppers can browse the catalog by product line, open product details, and choose variants such as color or size before adding to the cart. The checkout summary shows the cost breakdown including discounts. Orders can be tracked directly from the main menu, and a purchase summary is available on the account page. Membership prompts appear throughout the shopping experience, while a language picker in the header lets users set the display language.",
    features: [
      "Multi-Line Catalog — products grouped by brand line: Herbal, Skin, Market, and Essential.",
      "Product Variants — choose variants such as color and size on the detail page.",
      "Membership Prompts — an announcement bar and a Join Membership button throughout the shopping experience.",
      "Order Tracking — a Track My Order menu right in the main navigation.",
      "Checkout with Discounts — a full cost summary with a discount line.",
      "Language Picker — display language setting in the header.",
    ],
    deliverables: ["UI/UX Design", "E-Commerce Web Application"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "6 features" },
      { label: "Product lines", value: "4 lines" },
    ],
  },
  "cms-neo-group": {
    title: "CMS",
    industry: "Health & Lifestyle",
    summary:
      "A back office for managing Neo Group's products, orders, dealer network, marketing programs, and e-commerce content in one panel.",
    challenge:
      "Neo Group's e-commerce operations cover not only products and orders but also a network of dealers and sub-dealers at different levels. The admin team needs to monitor transactions, process orders with various payment and shipping statuses, manage the catalog, and decide on member level promotions. Marketing programs such as vouchers, missions, and membership also need to be managed from the same place, with access separated between Admin and Super Admin.",
    approach:
      "We designed the CMS with a monochrome visual language consistent with Neo's storefront. The sidebar is grouped by work area: Overview, Orders, Product, Team, Marketing, Customer, and Settings, supported by breadcrumbs and paginated tables. Key actions are distinguished by color, with Promote in black and Reject in red, so decisions don't get mixed up. Actions awaiting approval appear as a black banner on the dashboard so they are visible as soon as an admin logs in.",
    solution:
      "From one panel, admins can monitor the balance, number of transactions, monthly charts, latest transactions, and dealer rankings. Orders are managed through a status list with detail pages, while products are added with photos, brand, category, description, price, and active status. Admins can also approve or reject sub-dealer promotions to dealer based on tier, manage vouchers, missions, membership, testimonials, and campaign banners, and create new admin accounts.",
    features: [
      "Performance Dashboard — balance, number of transactions, monthly charts, latest transactions, and dealer rankings.",
      "Order Management — an order list with payment and shipping statuses and detail pages.",
      "Product Management — a grid catalog, adding products with photos, brand, category, and product activation.",
      "Dealer Level Promotion — Promote or Reject approval of sub-dealers to dealer based on tier.",
      "Marketing & Content — discount vouchers, missions, membership, testimonials, and campaign banners.",
      "Role-Based Access — Admin and Super Admin accounts.",
    ],
    deliverables: ["UI/UX Design", "Admin Dashboard"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "6 features" },
      { label: "Menu groups", value: "7 groups" },
    ],
  },
  "multi-level-marketing-neo-group": {
    title: "Multi-Level Marketing",
    industry: "Health Product Network Sales",
    summary:
      "An app for Neo Group dealers to track commissions, sales, team performance, and missions, and to share referral links.",
    challenge:
      "Neo Group dealers sell through a network and earn a commission on every transaction. They need to know their total commission, sales, and visitors over a given period, see the commission breakdown per transaction, and monitor their team members' performance. Dealers also need a practical way to share referral links and follow sales mission targets, all from the phone they carry every day.",
    approach:
      "We designed the app mobile-first: a black header, rounded white cards, and commission figures shown large so they can be read at a glance. A period segmented control (Today, Yesterday, 7 Days, This Month, Custom) is reused across several screens so the filter pattern is quickly recognized. A green accent marks positive values and completed progress. The referral link sits on the home screen with copy and QR buttons.",
    solution:
      "After logging in, dealers immediately see their total commission, sales, deals, visitors, and a performance chart for the selected period. The referral link can be copied or shown as a QR code to share. The commission history details every transaction with the product, quantity, and commission percentage. The team page shows the team's total commission and member performance charts, the missions page shows monthly targets with progress bars, and the profile holds personal details and the dealer ID.",
    features: [
      "Commission Dashboard — total commission, sales, deals, and visitors with a period filter.",
      "Referral Link & QR — copy the link or show a QR code to share.",
      "Commission History — commission breakdown per transaction with product and commission percentage.",
      "Team Performance — total commission and performance charts for team members.",
      "Sales Missions — monthly targets with progress bars.",
      "Dealer Profile — personal details and dealer ID.",
    ],
    deliverables: ["UI/UX Design", "Dealer Web App (mobile view)"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "6 features" },
      { label: "Platform", value: "Mobile-first web" },
    ],
  },
};

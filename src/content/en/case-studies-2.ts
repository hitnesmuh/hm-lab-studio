import type { CaseStudyEn } from "./case-studies";

/** Terjemahan English studi kasus 8–13. */
export const part2: Record<string, CaseStudyEn> = {
  "dashboard-dinas-pmstp-sumedang": {
    title: "Investment & Licensing Office Dashboard",
    client: "Sumedang Regency",
    industry: "Local Government — Investment & Licensing",
    summary:
      "A data dashboard for tracking business ID (NIB) issuance, investment realization per sector, and licensing in Sumedang Regency against targets.",
    challenge:
      "Sumedang Regency's Investment and One-Stop Integrated Services Office (Dinas PMSTP) tracks several indicators at once: issuance of Business Identification Numbers (NIB), investment realization, and various types of permits. The data needs to be compared with targets, viewed by district and village, and broken down by sector and period. To be useful in reports and meetings, the data must also be exportable in commonly used formats.",
    approach:
      "We split the dashboard into tabs by topic: NIB, Investment, Self-Service Licensing, and Building Approvals, so each indicator has its own space. Every tab opens with a navy hero banner carrying the regional campaign hashtag. Pastel KPI cards with icons distinguish targets, achievements, and percentages. A navy and indigo palette with orange accents on a light lavender background keeps the charts high-contrast and easy to read.",
    solution:
      "Users can see NIB targets, achievements, and percentages with progress bars, then explore the distribution by district through charts and tables, including a list of the top 20 villages. In the Investment tab, targets and realization are shown alongside charts per sector and a chart of key sectors with value tooltips. A date picker filters data by date range, while charts can be downloaded as PNG or JPG or printed, and tables can be exported to Excel, CSV, or the clipboard.",
    features: [
      "Target vs Achievement — KPI cards with percentages and progress bars.",
      "Regional Distribution — charts and tables of NIB data per district and the top 20 villages.",
      "Investment per Sector — bar charts and a key-sector chart with value tooltips.",
      "Date Range Filter — a date picker for filtering the data period.",
      "Data Export — download charts (PNG, JPG, print) and tables (Excel, CSV, clipboard).",
      "Topic Tabs — NIB, Investment, Self-Service Licensing, and Building Approvals.",
    ],
    deliverables: ["UI/UX Design", "Data Dashboard"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "6 features" },
      { label: "Dashboard topics", value: "4 tabs" },
    ],
  },
  "lms-diagnos": {
    title: "Learning Management System",
    industry: "Healthcare — Diagnostic Laboratory",
    summary:
      "Diagnos's online course platform with a course catalog, video lessons, a structured curriculum, and digital certificates for participants.",
    challenge:
      "Diagnos offers laboratory-related courses that need to be delivered online. Prospective participants must be able to find relevant courses, understand the content and structure before enrolling, and then learn step by step. After completing a course, participants also need proof of completion they can keep. The whole experience needs to feel like part of Diagnos's existing digital ecosystem.",
    approach:
      "We followed the Diagnos design system: dark teal for the header and footer, clean white cards, and a dark footer with app download badges, so the platform feels at one with the main site. The catalog is presented as a grid of image cards with category filters. The course detail page uses a two-column layout: learning content in the main area and an information and enrollment panel on the side. The curriculum is arranged as an accordion to keep the list of lessons compact.",
    solution:
      "Participants can browse the course catalog by category, open a detail page with video, course description, and enrollment information, then see the list of topics with the duration and access status of each lesson. After finishing a course, participants can preview their digital certificate and download it. A consistent header, footer, and app download links keep the experience in line with other Diagnos sites.",
    features: [
      "Course Catalog — a course grid with category filters.",
      "Video Lessons — a video player on the course detail page.",
      "Structured Curriculum — a topic list with duration and access status per lesson.",
      "Digital Certificate — certificate preview and download option.",
    ],
    deliverables: ["UI/UX Design", "Learning Web App (LMS)"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "4 features" },
      { label: "Credential", value: "Digital certificate" },
    ],
  },
  "e-commerce-diagnos": {
    title: "E-Commerce",
    industry: "Healthcare — Diagnostic Laboratory",
    summary:
      "An online catalog of Diagnos's diagnostic products and service packages, with promotional prices, search, and service details.",
    challenge:
      "Diagnos offers a wide range of laboratory products and test packages that the general public needs to understand before choosing. Customers need an easy way to search for services, compare prices including current promotions, and read what each package includes. They also need a fast way to ask the Diagnos team directly if they are unsure.",
    approach:
      "We used Diagnos's teal green palette on white and pale green backgrounds, paired with warm photography of medical staff and patients. Navigation is a rounded bar with dropdowns, while a top bar holds WhatsApp and the call center so contact is always within reach. Product cards follow a simple hierarchy of image, name, price, and action button, so customers can scan many options quickly.",
    solution:
      "Customers can browse products and test packages in a card grid, search for services from the header or the product list, and immediately see the normal price struck through next to the promotional price. The detail page offers a photo gallery, a full description, a list of service features, the price, and recommendations for other products. If they need help, customers can contact Diagnos via WhatsApp or the call center from the top bar.",
    features: [
      "Diagnostic Service Catalog — products and test packages in a card grid.",
      "Promotional Prices — struck-through and discounted prices.",
      "Product Search — search fields in the header and the product list.",
      "Full Product Details — photo gallery, description, list of service features, and other product recommendations.",
      "Quick Contact — WhatsApp and call center in the top bar.",
    ],
    deliverables: ["UI/UX Design", "E-Commerce Web Application"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "5 features" },
      { label: "Contact channels", value: "WhatsApp & phone" },
    ],
  },
  "laboratorium-klinis-diagnos": {
    title: "Clinical Laboratory Website",
    industry: "Healthcare — Clinical & Diagnostic Laboratory",
    summary:
      "The profile website of Diagnos Laboratory, introducing its laboratory services, promotions, credibility, branch locations, and investor information.",
    challenge:
      "Diagnos Laboratory serves several groups of visitors at once. The general public wants to learn about the types of laboratory services, test promotions, and the nearest branch. Prospective patients also need to trust the laboratory's credibility before visiting, while investors look for share information and ownership structure. All of these needs have to be met on one website without getting visitors lost.",
    approach:
      "We applied the Diagnos design system with teal green as the brand color, photos of medical staff framed in half circles, and rounded white cards. The home page unfolds in stages: diagnostic services in a carousel, the latest promotions and events, a promotion for the companion app, a message from the board of directors, then accreditations and awards. Share information and the location directory are placed in their own sections. A floating WhatsApp button is the main call to contact Diagnos.",
    solution:
      "Visitors can explore the types of laboratory services through a carousel linking to details, see the latest test package promotions, and get to know DNAandMe, Diagnos's companion app also built by HITS Digital Studio. Credibility is shown through the directors' message and a row of accreditation certificates and awards. Investors can view the share price chart and ownership structure, while a paginated branch list helps visitors find a location. Whenever needed, the floating WhatsApp button makes it easy to reach the Diagnos team.",
    features: [
      "Laboratory Service Catalog — a carousel of laboratory types linking to details.",
      "Promotions & Events — test package promotion banners on the home page.",
      "Investor Information — share price chart and ownership structure.",
      "Credibility — accreditations, awards, and a message from the directors.",
      "Location Directory — a paginated list of branches.",
      "Instant Contact — a floating WhatsApp button.",
    ],
    deliverables: ["UI/UX Design", "Company Profile Website", "DNAandMe App"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "6 features" },
      { label: "Coverage", value: "Website + app" },
    ],
  },
  "aplikasi-pelanggan-tantri": {
    title: "Customer App",
    industry: "F&B (Restaurants & Cafés)",
    summary:
      "A mobile app for customers of Tantri merchants to discover restaurants and cafés, view menus, order, and collect loyalty points.",
    challenge:
      "Customers of restaurants and cafés that use Tantri need one app to discover merchants, view menus and availability, and track ongoing orders. Merchants also run a points-based loyalty program, so customers need a quick way to collect points at the cashier, know their balance and expiry date, and redeem them for rewards.",
    approach:
      "We made the membership QR the primary action: a QR button floats in the center of the bottom navigation, between Home, Search, Order, and Profile. This way, customers can show their QR to the cashier with a single tap. Tantri's signature red dominates the header with a food illustration pattern, while rounded white cards and food photography are the focus of every screen. Search was designed across merchants so customers don't have to open outlets one by one.",
    solution:
      "Customers can explore F&B merchants in the Food Bazar with ratings and locations, open merchant details with opening hours, and search menus across merchants with stock, availability hours, price, and calories. When paying, customers show their membership QR to the cashier to collect Mercoin, track their balance and expiry per merchant, and redeem it for rewards. Favorite merchants and menu items can be saved, and ongoing orders are visible in the Ongoing tab.",
    features: [
      "Food Bazar — explore F&B merchants using Tantri with ratings and locations.",
      "Membership QR — show the QR to the cashier to collect Mercoin.",
      "Mercoin & Rewards — points balance per merchant with expiry and reward redemption.",
      "Menu Search — find menu items across merchants with stock, availability hours, price, and calories.",
      "Favorites — save favorite merchants and menu items.",
      "Order Tracking — a list of ongoing orders.",
    ],
    deliverables: ["UI/UX Design for the Customer Mobile App"],
    results: [
      { label: "Scope", value: "UI/UX Design" },
      { label: "Key features", value: "6 features" },
      { label: "Platform", value: "Mobile app" },
    ],
  },
  "menu-qr-pemesanan-online-tantri": {
    title: "QR Menu & Online Ordering",
    industry: "F&B (Restaurants & Cafés)",
    summary:
      "An ordering web app opened by scanning a QR code to view an outlet's menu, order for dine-in or delivery, and track order status.",
    challenge:
      "Restaurant and café customers want to view the menu and order directly from their phone, whether seated at a table or ordering for delivery. They need to find menu items quickly among many options, set quantities, confirm details such as the table number or delivery address, and then know the status of their order. Afterwards, customers also need an easy way to split the bill and leave a review.",
    approach:
      "We designed a mobile-first flow because the page is opened on a phone after the customer scans the QR code. The flow is kept short: menu, confirmation, then order status. Search and category chips help customers filter the menu, with a switchable grid or list view. Tantri's signature red is used for primary buttons and the active category on a clean white background, so the next action is always clear.",
    solution:
      "Customers can open the outlet page to see opening hours, make a reservation, and read reviews, then search the menu by category and set quantities. On the confirmation screen, customers choose dine-in with a table number or delivery to a saved address. The order information shows payment status and order details, with buttons to contact the seller and split the bill. Customers can also give a rating and send a delivery report note.",
    features: [
      "Digital Menu via QR — the outlet's full menu with categories and search.",
      "Order from the Table or for Delivery — dine-in with a table number or delivery to a saved address.",
      "Split Bill — split the bill directly from the order information page.",
      "Reservations — a reservation button on the outlet page.",
      "Reviews & Reports — experience ratings and a delivery report form.",
      "Order Status — full order information and a contact-the-seller button.",
    ],
    deliverables: ["UI/UX Design for the Ordering Web App (mobile-first)"],
    results: [
      { label: "Scope", value: "UI/UX Design" },
      { label: "Key features", value: "6 features" },
      { label: "Platform", value: "Mobile-first web" },
    ],
  },
};

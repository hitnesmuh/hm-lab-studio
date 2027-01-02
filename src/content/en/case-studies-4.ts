import type { CaseStudyEn } from "./case-studies";

/** Terjemahan English studi kasus 22–32. */
export const part4: Record<string, CaseStudyEn> = {
  "sports-school-cbi": {
    title: "Sports School Profile",
    client: "CBI Sport Foundation",
    industry: "Sports Education",
    summary:
      "The profile website of CBI Sport School, showing partner schools, the management team, athlete profiles, activities, and a call to enroll.",
    challenge:
      "CBI Sport School needs to introduce its program to parents and prospective students while showing credibility through its partner schools, management team, and the athletes it trains. Information about activities and media also needs to be available in one place.",
    approach:
      "The website has Home, About Us, Media, Athletes, Activities, and Contact in its navigation. A hero with an Enroll Now button is the main call to action. The design uses dark green with bright organic shapes and photos of children playing sports, so it feels energetic and family-friendly.",
    solution:
      "Visitors can see the list of partner schools in a carousel, meet the management team, and open athlete profile pages with their sport and personal details. The Media and Activities menus hold documentation, while a Sign In button is available in the navigation.",
    features: [
      "Enrollment Prompt — an Enroll Now button in the hero.",
      "Partner Schools — a carousel of schools that work with the program.",
      "Management Profiles — a list of the CBI Sport School management team.",
      "Athlete Profiles — athlete detail pages with their sport and personal details.",
      "Media & Activities — dedicated menus for school documentation and activities.",
    ],
    deliverables: ["UI/UX Design", "School Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "maxfit-indonesia-cbi": {
    title: "Maxfit Indonesia Profile",
    client: "CBI Sport Foundation",
    industry: "Fitness & Sports",
    summary:
      "The profile website of Maxfit Indonesia, showing its sports classes, how to sign up, personal training, activity documentation, and contact details.",
    challenge:
      "Maxfit Indonesia offers a range of sports classes, from swimming to badminton, as well as personal training. Prospective participants need to quickly find the right class, understand how to sign up, and trust the activities already running.",
    approach:
      "The navigation follows prospective participants' questions: How to Sign Up, Classes, Trainers, Information, and Contact, with a Sign Up Now button on the right. The design uses a dark background and red accents with strong athlete photography. Sign-up steps and reasons to choose Maxfit are presented as numbered points.",
    solution:
      "Visitors can explore class cards per sport, read the three steps to get started, and see the reasons to choose Maxfit. Activity documentation is shown in videos, while the contact page holds a location map, WhatsApp, email, and social media. A floating WhatsApp button makes direct questions easy.",
    features: [
      "Class Catalog — class cards per sport such as swimming and badminton.",
      "How to Sign Up — numbered steps to start joining classes.",
      "Personal Training — a dedicated section for personal training services.",
      "Activity Documentation — videos of Maxfit activities and championships.",
      "Full Contact Details — location map, WhatsApp, email, and social media.",
    ],
    deliverables: ["UI/UX Design", "Company Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "profil-yayasan-cbi-sport": {
    title: "Foundation Profile",
    client: "CBI Sport Foundation",
    industry: "Foundation — Sports & Healthy Living",
    summary:
      "The profile website of the Cendekia Bugar Insani Foundation, bringing together its service units, activity documentation, and insight articles.",
    challenge:
      "The Cendekia Bugar Insani Foundation oversees several units: a sports school, an academy, an event organizer, and a fitness center. Visitors need to understand the foundation's role and find the unit that fits their needs from a single entry point.",
    approach:
      "The website is structured as an umbrella for all units: Profile and Services navigation with dropdowns, a hero explaining the foundation's role, then service cards per unit with a View Services button. The design uses maroon red with a warm overlay on photos of sports activities.",
    solution:
      "Visitors can learn about the foundation's role in developing talent and healthy living, then move on to CBI Sport School, CBI Sport Academy, CBI Sport Event Organizer, or Maxfit Indonesia. Activity documentation is shown through videos, the Insight page holds articles, and the phone number is always visible in the navigation.",
    features: [
      "Service Unit Directory — cards for the four units under the foundation.",
      "Dropdown Navigation — Profile and Services menus containing subpages.",
      "Activity Documentation — videos of the foundation's activities.",
      "Insight — an articles page about sports and healthy living.",
      "Contact in the Navigation — a phone number that is always visible.",
    ],
    deliverables: ["UI/UX Design", "Foundation Profile Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Service units", value: "4 units" },
    ],
  },
  "sistem-event-olahraga-cbi": {
    title: "Sports Event System",
    client: "CBI Sport Foundation",
    industry: "Sports — Event Management",
    summary:
      "A sports event registration web app for the Cendekia Bugar Insani Foundation, with a step-by-step form for contingents, officials, and participants through to payment.",
    challenge:
      "The foundation's sports events are joined by contingents that bring officials and many participants in different competition categories. Registration needs to collect complete data on every person, including participants' photos and physical details, and then finish with payment without overwhelming the registrant.",
    approach:
      "Registration is split into a step-by-step form: Contingent, Officials, Participants, then Payment, with a step indicator on the left. Participant data is entered per person in Data 1, Data 2, and further blocks. The event page uses action sports photos with a red overlay and a prominent Register Now button.",
    solution:
      "Visitors can see the list of events and open a specific event page, then register a contingent with its officials and participants, including the competition type, category, photo, date of birth, height, and weight. At the end, registrants see a cost summary, choose a payment method such as bank transfer, and tap Pay Now.",
    features: [
      "Step-by-Step Form — Contingent, Officials, Participants, and Payment steps.",
      "Repeatable Participant Data — a data block per participant with category, photo, and physical details.",
      "Event Pages — an event list and detail pages with a Register Now button.",
      "Cost Summary — a breakdown of registration costs before paying.",
      "Payment Method Choice — choose a method such as bank transfer.",
    ],
    deliverables: ["UI/UX Design", "Event Registration Web App"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "5 features" },
      { label: "Registration steps", value: "4 steps" },
    ],
  },
  "sistem-keuangan-cbi": {
    title: "Finance System",
    client: "CBI Sport Foundation",
    industry: "Sports — Event Management",
    summary:
      "CBI's Super Admin panel for tracking revenue and the registration of event contingents, officials, and participants, and for managing data and users.",
    challenge:
      "Every sports event the foundation runs generates a large amount of registration and revenue data. Managers need to see the total number of contingents, officials, and participants, track revenue, and pull summaries without counting manually from many sources.",
    approach:
      "The panel was built with a sidebar per module: Dashboard, Event, Summary Report, Master Data, and User Management. The dashboard opens with total cards followed by a revenue chart and a contingent chart, while other modules use paginated tables with search. The design follows CBI's red identity.",
    solution:
      "The super admin signs in through a dedicated login page, then sees the total registered contingents, officials, and participants along with a revenue chart. Registration data can be explored per event, including lists of contingents and officials, while the Summary Report summarizes registrations with their fee amounts. Master data such as events and academies, as well as user accounts, are managed from the same panel.",
    features: [
      "Revenue Dashboard — total registrant cards and a revenue chart.",
      "Registration Data per Event — tables of contingents and officials per event.",
      "Summary Report — a summary of registrations with fee amounts.",
      "Master Data — management of event and academy data.",
      "User Management — management of panel user accounts.",
    ],
    deliverables: ["UI/UX Design", "Admin Dashboard"],
    results: [
      { label: "Scope", value: "UI/UX + Web App" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Web" },
    ],
  },
  "e-commerce-bt-acc": {
    title: "E-Commerce",
    industry: "Electronics — Phone Batteries & Accessories",
    summary:
      "BT-ACC's catalog website for phone batteries and accessories, with brand filters, best sellers, product details, and purchase links to marketplaces.",
    challenge:
      "BT-ACC sells batteries and accessories for many phone brands. Shoppers need to quickly find products that fit their device, understand the specifications, and know where to buy or request an official quote.",
    approach:
      "The navigation is split into Batteries, Catalog, Our Company, Contact Us, Blog, and FAQs, with search and a language picker in the header. The catalog uses checkbox brand filters. The design uses red and white with product photos in the spotlight.",
    solution:
      "Visitors can filter the catalog by phone brand, see best-selling products, and open detail pages with the classification, description, and purchase links to marketplaces and WhatsApp. The contact page shows a location map, and a floating WhatsApp button makes requesting a quote easy.",
    features: [
      "Brand Filter — a catalog that can be filtered by phone brand.",
      "Best Sellers — a Best Seller section in the catalog.",
      "Product Details — classification, description, and an official quote note.",
      "Marketplace Links — buy through marketplaces and WhatsApp from the product page.",
      "Search & Language Picker — a search field and language choice in the header.",
    ],
    deliverables: ["UI/UX Design", "E-Commerce Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "e-commerce-clenp-indonesia": {
    title: "E-Commerce",
    industry: "Home Security — Smart Locks",
    summary:
      "CLENP's smart lock catalog website, showing product series, unlock methods, specifications, and a path for distributors.",
    challenge:
      "CLENP smart locks come in several series with different unlock methods. Prospective buyers and distributor partners need to understand the differences between series quickly and find the model that fits their needs.",
    approach:
      "The navigation includes Catalog, Distributor, Our Company, Article, Contact Us, and FAQs, plus search and a language picker. Product features are translated into icons, such as fingerprint, password, IC card, and face ID, so they are easy to scan. The design uses white and blue with clean interior photos.",
    solution:
      "Visitors can filter the catalog by product series, see best-selling products, and open detail pages with the model number, colors, and unlock method icons. The hero highlights one series with its feature icons, the Distributor and Article pages round out the information, and a floating WhatsApp button is available for questions.",
    features: [
      "Product Series Filter — a catalog that can be filtered by smart lock series.",
      "Unlock Method Icons — fingerprint, password, IC card, key, and more.",
      "Specification Details — model number, colors, and unlock methods per product.",
      "Best Sellers — a Best Seller section in the catalog.",
      "Search & Language Picker — a search field and language choice in the header.",
    ],
    deliverables: ["UI/UX Design", "E-Commerce Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "e-commerce-soltech-indonesia": {
    title: "E-Commerce",
    industry: "Information Technology — IT Services & Devices",
    summary:
      "Soltech Indonesia's website, combining an IT device store, server service packages, and a profile of its professional IT services.",
    challenge:
      "Soltech sells devices such as attendance machines and also offers IT services as packages. Visitors need to be able to buy products, compare service packages, and request a consultation from one website without a confusing flow.",
    approach:
      "The hero offers two paths: Shop Now for shopping and Live Discussion for consultation, with a Free Consultation button in the navigation. The Profile, Service, and Insight menus use dropdowns. The design uses a bold red with rounded white cards.",
    solution:
      "Visitors can browse products with ratings and add-to-cart buttons, and open product details with a gallery, description and specification tabs, and share buttons. Server service packages are shown with prices and an Order Now button, IT services are listed by field, and client testimonials add confidence.",
    features: [
      "Product Catalog — product cards with ratings and an add-to-cart button.",
      "Product Details — photo gallery, description and specification tabs, and share buttons.",
      "Server Service Packages — package comparison with prices and an Order Now button.",
      "IT Service List — services such as IT support and network administration.",
      "Free Consultation — Free Consultation and Live Discussion buttons.",
      "Testimonials — customer quotes on the home page.",
    ],
    deliverables: ["UI/UX Design", "E-Commerce Website"],
    results: [
      { label: "Scope", value: "UI/UX + Website" },
      { label: "Key features", value: "6 features" },
      { label: "Platform", value: "Responsive web" },
    ],
  },
  "pedulilingkungan-sensync": {
    title: "PeduliLingkungan App",
    industry: "Environment — Water Quality Monitoring",
    summary:
      "Sensync's mobile app for monitoring water quality parameters from sensor devices, device maintenance status, calibration services, and contracts.",
    challenge:
      "Sensync customers install sensor devices that record parameters such as pH, TSS, COD, NH3N, and flow rate. They need to monitor values against quality standards, pull historical data, and know when a device was last maintained or calibrated without having to contact the team first.",
    approach:
      "The app has a bottom navigation with Home, Shop, Contact, and Notifications. Parameter values are shown large in cards, each with its quality standard limit. Alerts for devices that need repair are marked in red with a Contact Us link. The design uses a clean light blue.",
    solution:
      "Users can see a dashboard of pH, TSS, COD, NH3N, and flow rate values, open historical charts with filters, and download the data. The device information page shows the last maintenance and calibration dates along with the device location. The home screen holds the contract validity period, reward points, and news, while the Shop menu and calibration services are available in the app.",
    features: [
      "Parameter Dashboard — pH, TSS, COD, NH3N, and flow rate values with their quality standards.",
      "Charts & Data Download — historical parameter charts with filters and downloads.",
      "Device Maintenance Status — last maintenance and calibration dates and repair alerts.",
      "Contract & Reward Points — contract validity period and points on the home screen.",
      "Calibration Services & Shop — calibration service information and a shop menu.",
    ],
    deliverables: ["UI/UX Design", "Mobile App"],
    results: [
      { label: "Scope", value: "UI/UX + Mobile App" },
      { label: "Key features", value: "5 features" },
      { label: "Parameters monitored", value: "5 parameters" },
    ],
  },
  "panggilaku-panji-teknologi": {
    title: "PanggilAku App",
    industry: "ISO Audit & Certification Services",
    summary:
      "The PanggilAku mobile app for finding and booking ISO auditors by standard, rate, rating, location, and schedule.",
    challenge:
      "Companies that need an ISO audit often struggle to find an auditor with the right standard competency, compare rates, and match schedules. On the other side, auditors need a way to track their bookings and earnings.",
    approach:
      "The app opens with the short message Meet your needs auditors in a matter of minutes and two options, Register or Login. Booking is split into a numbered stepper with Previous and Next buttons. The design uses a purple gradient with pill-shaped ISO standard badges on every auditor card.",
    solution:
      "Users can browse a list of auditors with ISO standard badges, rate per manday, rating, and city, then book through step-by-step stages: choosing the service and certification standard, picking a date on the availability calendar, and selecting a payment method. The bookings page shows total earnings and the number of active, completed, and cancelled bookings.",
    features: [
      "Auditor Directory — auditor cards with ISO standard badges, rate per manday, rating, and location.",
      "Step-by-Step Booking — a stepper from service choice to payment method.",
      "Certification Standard Choice — choose standards such as ISO 9001 and ISO 14001.",
      "Availability Calendar — markers for available and unavailable dates.",
      "Booking & Earnings Summary — active, completed, and cancelled booking tabs with total earnings.",
    ],
    deliverables: ["UI/UX Design", "Mobile App"],
    results: [
      { label: "Scope", value: "UI/UX + Mobile App" },
      { label: "Key features", value: "5 features" },
      { label: "Platform", value: "Mobile app" },
    ],
  },
  "olaedu-pejuang-edukasi": {
    title: "OlaEdu App",
    industry: "Education — Online Courses",
    summary:
      "The OlaEdu mobile app for finding and buying online courses and bootcamps, then continuing to learn with tracked progress.",
    challenge:
      "OlaEdu offers online courses and bootcamps in fields such as design, front-end, and back-end. Prospective learners need to find relevant courses among many options, see prices and reviews before buying, and easily return to the material they are studying.",
    approach:
      "The app opens with the call Nourish your inner skills and a prominent Join button. The home screen greets the user, offers search, and category chips to filter courses. Content is arranged in horizontal rows with See all. The design uses a light blue and mint green gradient with rounded cards.",
    solution:
      "Users can search for courses and filter them by category or type, such as online course and bootcamp, see struck-through and promotional prices with ratings in the Shop tab, then enroll through the Enroll Now banner. The Let's keep moving section shows progress on the material in progress, and course recommendations help users choose what to learn next.",
    features: [
      "Course & Bootcamp Catalog — online course and bootcamp rows with See all.",
      "Search & Category Filter — category chips such as Design, Front-End, and Back-End.",
      "Promotional Prices & Ratings — struck-through prices, promotional prices, and ratings on every course.",
      "Learning Progress — a Let's keep moving section with a progress bar per course.",
      "Course Recommendations — a list of recommended courses on the home screen.",
    ],
    deliverables: ["UI/UX Design", "Mobile App"],
    results: [
      { label: "Scope", value: "UI/UX + Mobile App" },
      { label: "Key features", value: "5 features" },
      { label: "Program types", value: "Courses + bootcamps" },
    ],
  },
};

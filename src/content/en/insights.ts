import type { ServiceSlug } from "@/lib/content/types";
import type { Insight } from "@/content/insights";
import { addOns, rush, tiers } from "@/content/pricing";
import { formatPrice, formatWeeks } from "@/lib/estimate";
import { addOnTextEn, tierTextEn } from "./pricing";

/**
 * Terjemahan English artikel Insights (tahap 2 multi-bahasa). Slug, tanggal, layanan, dan studi kasus
 * tetap dari src/content/insights.ts; harga & durasi tetap dihitung dari src/content/pricing.ts.
 */
export type InsightEn = Pick<Insight, "title" | "description" | "intro" | "category" | "sections"> &
  Partial<Pick<Insight, "seoTitle">> & { ctaLabel?: string };

const tierLines = (slug: ServiceSlug) =>
  tiers[slug].map((t) => {
    const e = tierTextEn[slug][t.id];
    return `${e.label} (${e.hint}): ${formatPrice(t.price, "en")}, ${formatWeeks(t.weeks, "en")}`;
  });

const addOnLine = (id: string) => {
  const a = addOns.find((x) => x.id === id)!;
  const label = addOnTextEn[id];
  return "percent" in a.price ? `${label}: +${a.price.percent}% of the related service cost` : `${label}: +${formatPrice(a.price, "en")}`;
};

export const insightsEn: Record<string, InsightEn> = {
  "biaya-membuat-website-dan-aplikasi": {
    title: "How Much Does a Website or App Cost?",
    seoTitle: "Website & App Development Cost",
    description:
      "Cost and timeline ranges for websites, web apps, mobile apps, and UI/UX design, plus the factors that push the cost up or down. Calculate your estimate.",
    intro:
      "\"How much will it cost?\" is almost always the first question, and the honest answer is: it depends on the scope. To give you a picture before we talk, here are the cost ranges we use in our estimate calculator, along with the things that move the numbers.",
    category: "Project Planning",
    sections: [
      {
        heading: "Website development cost ranges",
        blocks: [
          { type: "ul", items: tierLines("website-development") },
          { type: "p", text: "A landing page suits a campaign or a single product. A company profile is the most common choice for businesses and institutions, including a CMS so you can update content yourself. The complex category covers sites with many pages, a blog, or integrations with other systems." },
        ],
      },
      {
        heading: "Web app and dashboard cost ranges",
        blocks: [
          { type: "ul", items: tierLines("web-app-development") },
          { type: "p", text: "Web apps cost more because they involve a database, business rules, role-based access, and testing for each data scenario. Starting with an MVP, the core features you need most, is the safest way to keep the budget under control." },
        ],
      },
      {
        heading: "Mobile app cost ranges",
        blocks: [
          { type: "ul", items: tierLines("mobile-development") },
          { type: "p", text: "Mobile apps need a backend, testing across devices, and a release process on the Play Store and App Store. Features such as notifications, offline mode, payments, or real-time data move a project into a higher category." },
        ],
      },
      {
        heading: "UI/UX design cost ranges",
        blocks: [
          { type: "ul", items: tierLines("ui-ux-design") },
          { type: "p", text: "UI/UX design can be taken on its own if you already have a development team, or combined with development. When combined, the costs are added together and the timeline grows by about two weeks per service for coordination." },
        ],
      },
      {
        heading: "What makes the cost go up or down",
        blocks: [
          { type: "ul", items: [
            "Number of pages, screens, and user roles: the more there are, the bigger the design and testing effort.",
            "Integrations: payment gateways, third-party APIs, or existing internal systems.",
            "Design customization: a completely new design takes longer than using an existing design system.",
            "Content readiness: text, photos, and data that aren't ready are a common reason for delays.",
            "Timeline: a project can be sped up by adding people to the team, but the cost goes up too.",
          ] },
          { type: "p", text: "Some of the most requested extras, with their estimated costs:" },
          { type: "ul", items: [...["copywriting", "multi-bahasa", "pembayaran", "integrasi", "maintenance"].map(addOnLine), `Rush timeline: cost +${rush.costPercent}%, about ${Math.round((1 - rush.weeksFactor) * 100)}% shorter`] },
        ],
      },
      {
        heading: "How to lower the cost without lowering quality",
        blocks: [
          { type: "ol", items: [
            "Set one main goal for the first release, and postpone the \"nice to have\" features.",
            "Prepare a clear brief: who the users are, what problem is being solved, and examples you like.",
            "Prepare content early, especially text and photos of your products or services.",
            "Build in stages: start with an MVP, measure the results, then grow it based on usage data.",
          ] },
        ],
      },
      {
        heading: "These numbers are estimates, not final prices",
        blocks: [
          { type: "p", text: "The ranges above help you prepare a budget. We put together the final price after a short discovery session, based on the scope we agree on together, so you only pay for what the project needs. Try the estimate calculator to price your combination of services, then send the result as your brief." },
        ],
      },
    ],
    ctaLabel: "Calculate a Cost Estimate",
  },
  "website-vs-web-app": {
    title: "Website or Web App: Which Does Your Business Need?",
    seoTitle: "Website vs Web App: Which Do You Need?",
    description:
      "How websites and web apps differ in purpose, features, and how they are built, plus how to decide which one best fits your business needs.",
    intro:
      "Many projects start with \"we need a website\", when what's really needed is a system for managing data and the team's work. Understanding the difference from the start makes the scope, cost, and schedule more realistic.",
    category: "Project Planning",
    sections: [
      {
        heading: "Website: sharing information and attracting prospects",
        blocks: [
          { type: "p", text: "A website focuses on content. Its goal is to introduce the business, explain services or products, build trust, and lead visitors to contact you or buy." },
          { type: "ul", items: ["Company profiles and campaign landing pages", "Product catalogs and online stores", "Information portals for institutions or schools", "Blogs and article pages for SEO"] },
          { type: "p", text: "Success is usually measured by visitors: whether the site is easy to find on Google, fast on mobile, and clear about the next step for prospects." },
        ],
      },
      {
        heading: "Web app: a work tool used again and again",
        blocks: [
          { type: "p", text: "A web app focuses on data and workflows. Users sign in, enter or process data, then see the results. The users are often an internal team, partners, or registered customers." },
          { type: "ul", items: ["Dashboards and internal reporting systems", "Request and approval systems, such as expense reimbursement", "Point of sale, inventory, and order management", "Learning platforms (LMS) and membership systems"] },
          { type: "p", text: "Success is measured by efficiency: work that used to be manual gets faster, data is recorded neatly, and decisions can be made from accurate reports." },
        ],
      },
      {
        heading: "Differences that affect the project",
        blocks: [
          { type: "ul", items: [
            "Users: a website is for the general public; a web app is for signed-in users with different access levels.",
            "Content vs data: a website is managed through a CMS; a web app needs a database, business rules, and data validation.",
            "Design: a website emphasizes visuals and message; a web app emphasizes efficient workflows and fewer input errors.",
            "Testing: a web app has to be tested per user role and per data scenario, so the QA stage is usually longer.",
            "Maintenance: a web app usually keeps evolving with the business process, so a post-launch support plan matters more.",
          ] },
        ],
      },
      {
        heading: "How to decide which one you need",
        blocks: [
          { type: "p", text: "Answer these three questions honestly:" },
          { type: "ol", items: [
            "Who are the main users: prospects who don't know you yet, or people who already have an account and specific tasks?",
            "What do they do: read and get in touch, or enter, change, and approve data?",
            "What problem are you solving: not being known and hard to find, or internal work that is slow and error-prone?",
          ] },
          { type: "p", text: "If your answers lean toward the first option, a website is the right starting point. If they lean toward the second, you need a web app. Many businesses end up needing both: a public website for marketing and a web app for operations, which can be built in stages." },
        ],
      },
      {
        heading: "Start from the need, not the term",
        blocks: [
          { type: "p", text: "You don't have to pick the term yourself. Tell us about your problem and business goals; in the discovery stage we help map out whether the solution is a website, a web app, a mobile app, or a combination, with feature priorities for the first release." },
        ],
      },
    ],
  },
  "tahapan-membuat-aplikasi": {
    title: "The Stages of Building an App: From Idea to Launch",
    seoTitle: "The Stages of Building an App, Idea to Launch",
    description:
      "The four stages of building an app or website: discovery, UI/UX design, development, and launch and support. What happens and what your role is at each stage.",
    intro:
      "Digital projects rarely fail for lack of ideas. More often it's because the stages aren't clear: the design changes while development is already under way, or an important feature only comes to light after launch. Here is the workflow we use on every project.",
    category: "How We Work",
    sections: [
      {
        heading: "1. Discovery: agreeing on goals before drawing anything",
        blocks: [
          { type: "p", text: "This stage answers the basic questions: what problem is being solved, who the users are, what the time and budget limits are, and what systems already exist. The outcome is a written scope and a clear proposal." },
          { type: "ul", items: ["Your role: explain the business goals, the current process, and who makes the decisions.", "Outcome: a prioritized feature list, an estimated schedule, and a cost proposal."] },
        ],
      },
      {
        heading: "2. UI/UX design: testing the idea before building it",
        blocks: [
          { type: "p", text: "User flows and wireframes come first, then are developed into visual designs and an interactive prototype. The prototype can be clicked like a real app, so you and prospective users can try the flow before a single line of code is written." },
          { type: "ul", items: ["Your role: give feedback in each revision round and prepare assets such as the logo, photos, and content.", "Outcome: final designs and specifications ready to hand over to the development team."] },
          { type: "p", text: "Changing the design at this stage is far cheaper than changing a feature that has already been built." },
        ],
      },
      {
        heading: "3. Development: building to measurable standards",
        blocks: [
          { type: "p", text: "The design is turned into code: the interface, business logic, database, and integrations with other services. The work is split into milestones so you can follow progress regularly." },
          { type: "ul", items: ["Your role: review the results at each milestone and provide access to any systems or third-party services needed.", "Outcome: an app tested for functionality, display across screen sizes, performance, security, and accessibility."] },
        ],
      },
      {
        heading: "4. Launch & support: going live is not the end of the project",
        blocks: [
          { type: "p", text: "The app is deployed to the production server, the domain and email are configured, and it is monitored once real users start using it. The bug-fix warranty period and ongoing maintenance options are agreed at the start of the project." },
          { type: "ul", items: ["Your role: run user acceptance testing (UAT) and collect feedback from the first users.", "Outcome: a product running in production and a list of improvements for the next stage."] },
        ],
      },
      {
        heading: "How long does it take?",
        blocks: [
          { type: "p", text: "The duration depends on the scope, feature complexity, integrations, and how quickly feedback comes in. As a general picture from our projects:" },
          { type: "ul", items: ["A landing page or compact company profile: about 2–4 weeks.", "A multi-page website with custom UI/UX and a CMS: about 4–8 weeks.", "An app or system with more complex flows: set after discovery, split into milestones."] },
        ],
      },
    ],
  },
  "cara-menyiapkan-brief-proyek-website": {
    title: "How to Prepare a Website & App Project Brief",
    seoTitle: "How to Prepare a Website & App Project Brief",
    description:
      "A project brief checklist for websites and apps: goals, users, features, content, references, and deadlines, so cost and schedule estimates are more accurate.",
    intro:
      "A cost and schedule estimate is only as accurate as the information behind it. A brief doesn't have to be long or technical; what matters is that it answers the right questions. Use this checklist before contacting any vendor.",
    category: "Project Planning",
    sections: [
      {
        heading: "1. Business goals",
        blocks: [
          { type: "p", text: "Write one or two sentences about what you want to achieve, not the features you want. For example: \"prospective patients can find doctors' schedules and contact us from their phone\" is more useful than \"we need a website with a schedule menu\"." },
        ],
      },
      {
        heading: "2. Who the users are",
        blocks: [
          { type: "ul", items: ["The general public, registered customers, or an internal team?", "The device used most often: phone or computer?", "Are there different roles, for example admins, staff, and managers who approve?"] },
        ],
      },
      {
        heading: "3. Features, split into must-have and later",
        blocks: [
          { type: "p", text: "Separate the features that must be there at the first release from the features that can come later. This split is the most effective way to keep the budget and schedule under control." },
        ],
      },
      {
        heading: "4. Existing systems and content",
        blocks: [
          { type: "ul", items: ["Your current website, domain, and hosting", "Other systems that need to connect, such as payments, an ERP, or internal spreadsheets", "Content that is already prepared: logo, brand guidelines, product photos, and text", "Who will manage the content after launch"] },
        ],
      },
      {
        heading: "5. References and constraints",
        blocks: [
          { type: "ul", items: ["Two or three websites or apps you like, and why", "Deadlines that can't move, such as a product launch or the start of the school year", "A budget range, so the proposed solution is realistic from the start"] },
          { type: "p", text: "Sharing a budget range doesn't mean you have to spend all of it. It helps us propose the most valuable scope within that limit." },
        ],
      },
      {
        heading: "A short brief example",
        blocks: [
          { type: "p", text: "A good brief can fit in a few paragraphs. Here is an example for a clinic:" },
          { type: "ul", items: [
            "Goal: patients can see services and doctors' schedules, then book an appointment from their phone without calling.",
            "Users: general patients (mostly on phones) and two admin staff who manage the schedule.",
            "Must-have at launch: services page, doctors' schedules, appointment form, and notifications to admins.",
            "Can come later: patient accounts and visit history.",
            "Already available: logo, building photos, and domain; schedules are still kept in a spreadsheet.",
            "Deadline: before the new branch opens, in about three months.",
          ] },
          { type: "p", text: "From a brief like this, we can already estimate the type of solution, the stages, and the follow-up questions to answer in the discovery session." },
        ],
      },
      {
        heading: "Common mistakes when writing a brief",
        blocks: [
          { type: "ul", items: [
            "Writing a very long feature list with no priorities, so everything looks equally important.",
            "Copying competitors' features without checking that your users actually need them.",
            "Not saying who will manage the system after launch.",
            "Forgetting content: the design can be finished, but the website is delayed because text and photos aren't ready.",
          ] },
        ],
      },
      {
        heading: "Not complete yet? That's fine",
        blocks: [
          { type: "p", text: "A brief doesn't have to be perfect. Send what you already know through the contact form or WhatsApp; we'll fill in the rest together in the discovery stage. We reply within one business day, with no commitment." },
        ],
      },
    ],
  },
  "pentingnya-ui-ux-sebelum-development": {
    title: "Why Is UI/UX Design Done Before Development?",
    seoTitle: "Why UI/UX Design Comes Before Coding",
    description:
      "Why UI/UX design should be finished before development starts: cheaper revisions, a clearer scope, and an app that is easier for real users to use.",
    intro:
      "The temptation to start coding right away is strong, especially when the deadline is close. But on almost every project, the time spent on UI/UX design up front saves far more time later on.",
    category: "UI/UX",
    sections: [
      {
        heading: "UI and UX are not the same thing",
        blocks: [
          { type: "p", text: "UX (user experience) is about the flow: what steps users go through, what information they need, and where they might get confused. UI (user interface) is about the look: layout, color, typography, and components. The two are designed together, but UX always comes first." },
        ],
      },
      {
        heading: "Revisions in design are far cheaper",
        blocks: [
          { type: "p", text: "Moving a button or reordering steps in a prototype takes only a few minutes. Changing the same thing after it has been built can mean changing the interface, logic, database, and tests all at once." },
        ],
      },
      {
        heading: "The scope becomes clear to everyone",
        blocks: [
          { type: "p", text: "A complete design works as a visual specification. You, the development team, and other stakeholders see the same thing, so \"that's not what I meant\" debates drop sharply." },
          { type: "ul", items: ["Every screen and its states are documented: empty, loading, success, and error", "Components are designed consistently, so development is faster", "Development estimates become more accurate"] },
        ],
      },
      {
        heading: "It can be tested with real users",
        blocks: [
          { type: "p", text: "An interactive prototype can be tried by prospective users before the app is built. Problems such as confusing labels or overly long steps come to light early, while they are still easy to fix." },
        ],
      },
      {
        heading: "What does the UI/UX stage deliver?",
        blocks: [
          { type: "p", text: "At the end of the design stage, you get more than pictures of screens. The usual deliverables are:" },
          { type: "ul", items: [
            "User flow maps for each main task",
            "Wireframes showing the structure and information priority on every screen",
            "Final visual designs for mobile and desktop",
            "An interactive prototype that can be tried and shared with stakeholders",
            "Components and a style guide (colors, typography, buttons, forms) as a reference for development",
          ] },
          { type: "p", text: "These become the shared reference for the development team, including when new features are added later on." },
        ],
      },
      {
        heading: "Signs your project needs a more thorough design stage",
        blocks: [
          { type: "ul", items: [
            "There are many kinds of users, such as customers, staff, and admins with different needs",
            "There are long flows such as registration, payment, or multi-level approvals",
            "The old app is often criticized as hard to use or prone to input errors",
            "Decisions involve many people who need to see the product before approving the budget",
          ] },
        ],
      },
      {
        heading: "Design only is an option too",
        blocks: [
          { type: "p", text: "If you already have a development team, the UI/UX Design service can be taken on its own. Most projects in our portfolio are UI/UX Design work: research, wireframes, and interface designs ready to hand over to your developers." },
        ],
      },
    ],
  },
};

// Default content for every section of the site. The admin panel (/admin)
// stores edited copies in MongoDB; these values are used until a section is
// saved there, and as the shape the admin editor and validator follow.

// Read via globalThis: this file exports its own `process` (the project steps).
function siteUrl() {
  const env = globalThis.process?.env ?? {};
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "https://criptbuilders.co.ke";
}

export const site = {
  name: "CriptBuilders",
  // Used for the canonical URL, link-preview images, sitemap and schema.
  // Until criptbuilders.co.ke is connected, this falls back to the live
  // Vercel URL so WhatsApp and social previews still show an image.
  // Set NEXT_PUBLIC_SITE_URL in Vercel, or the web address in the admin, to override.
  url: siteUrl(),
  description:
    "CriptBuilders designs and builds websites, landing pages, business systems and apps for Kenyan businesses, schools, SACCOs and startups.",
  year: 2026,
  contact: {
    // TODO: replace with your real details before launch.
    // WhatsApp number in international format, digits only (no +, no spaces).
    whatsapp: "254700000000",
    phone: "+254 700 000 000",
    email: "hello@criptbuilders.co.ke",
    location: "Nairobi, Kenya",
    hours: "Mon to Sat, 8am to 6pm",
  },
};

export type Faq = { q: string; a: string };

export type LocalPrice = { currency: string; countries: string; amount: number };

export type ProjectType = {
  id: string;
  label: string;
  scope: string[];
  timeline: string;
  fromPrice: number; // in KES, converted for visitors elsewhere
  // Fixed prices for other places, used instead of converting fromPrice.
  // countries: country codes such as "US, CA" (empty = everywhere that uses
  // this currency). The most specific match wins.
  localPrices: LocalPrice[];
  // Service page (/services/[id]) copy.
  page: {
    title: string; // <title> and search result headline
    headline: string; // H1 on the service page
    intro: string;
    fixes: string[]; // the problems it solves, in the client's words
    features: { title: string; body: string }[];
    forWho: string[];
    faqs: Faq[];
  };
};

// Shown on the hero project board, the price board, the quote form and
// each service page.
// TODO: set your own starting prices and timelines.
export const projectTypes: ProjectType[] = [
  {
    id: "business-website",
    label: "Business website",
    scope: [
      "Up to 6 pages: home, about, services, gallery, contact",
      "Looks right on phones first",
      "WhatsApp, call and email buttons",
      "Google Business Profile and basic SEO setup",
    ],
    timeline: "2 to 3 weeks",
    fromPrice: 35000,
    localPrices: [],
    page: {
      title: "Business website design in Kenya",
      headline: "A business website that gets you calls and WhatsApp messages",
      intro:
        "Most customers check you online before they call. We build a fast, phone-first website that explains what you do, shows your work, and makes it one tap to reach you.",
      fixes: [
        "Customers can't find you on Google, or find an old Facebook page instead",
        "Your current site is slow, broken on phones, or you can't update it",
        "People keep asking for prices, location and opening hours you could show once",
        "You look smaller online than you are in person",
      ],
      features: [
        {
          title: "Pages that answer the real questions",
          body: "Home, about, services, gallery and contact, written around what your customers ask before they buy.",
        },
        {
          title: "Phone first",
          body: "Designed for the small screen and mobile data first, then made to look right on laptops.",
        },
        {
          title: "One tap to reach you",
          body: "WhatsApp, call and email buttons on every page, plus a short enquiry form.",
        },
        {
          title: "Found on Google",
          body: "Page titles, descriptions, a sitemap and your Google Business Profile set up so local searches find you.",
        },
        {
          title: "Edit it yourself",
          body: "Change text, photos and prices from a simple admin panel. We show you how.",
        },
        {
          title: "Domain, email and hosting",
          body: "We register your .co.ke or .com in your name and host it, or use hosting you already have.",
        },
      ],
      forWho: ["Shops and service businesses", "Clinics, salons and hotels", "Schools and churches", "Consultants and professionals"],
      faqs: [
        {
          q: "What do I need to give you?",
          a: "Your logo if you have one, photos of your work or premises, and a list of what you sell or do. We help write the text.",
        },
        {
          q: "Can I add more pages later?",
          a: "Yes. The site is built so new pages, a blog or an online shop can be added without starting over.",
        },
        {
          q: "Will it show up on Google?",
          a: "We set up the basics search engines need and connect your Google Business Profile. Ranking for competitive searches takes time and regular content; we can advise on that.",
        },
      ],
    },
  },
  {
    id: "landing-page",
    label: "Landing page",
    scope: [
      "One focused page for a product, event or campaign",
      "Enquiry form that sends leads to WhatsApp or email",
      "Visitor tracking with Google Analytics",
      "Fast loading on mobile data",
    ],
    timeline: "5 to 7 days",
    fromPrice: 15000,
    localPrices: [],
    page: {
      title: "Landing page design in Kenya",
      headline: "One page, one offer, more enquiries from your ads",
      intro:
        "Sending ad traffic to your home page wastes money. A landing page keeps visitors on one offer and gives them one easy next step: message you, book, or buy.",
      fixes: [
        "You pay for Facebook, TikTok or Google ads but few people get in touch",
        "You're launching a product, course or event and need a page fast",
        "You can't tell which ads bring in customers",
      ],
      features: [
        {
          title: "Written to convert",
          body: "A clear headline, the benefits, proof, prices and answers to objections, in that order.",
        },
        {
          title: "Leads straight to your phone",
          body: "The form sends each enquiry to WhatsApp or email, so you can reply while they're still interested.",
        },
        {
          title: "Tracking that works",
          body: "Google Analytics and ad pixels set up so you can see which campaign brought each lead.",
        },
        {
          title: "Loads fast on mobile data",
          body: "Light pages and compressed images, because most ad clicks come from phones.",
        },
      ],
      forWho: ["Businesses running paid ads", "Course and event organisers", "Product launches", "Startups testing an idea"],
      faqs: [
        {
          q: "Can it take payments?",
          a: "Yes. We can add M-Pesa, card, PayPal or bank payments for tickets, deposits or simple products.",
        },
        {
          q: "Do you run the ads too?",
          a: "We build the page and the tracking. If you need someone to run ads, we can work alongside them.",
        },
      ],
    },
  },
  {
    id: "online-shop",
    label: "Online shop",
    scope: [
      "Product catalogue with categories and search",
      "Checkout with M-Pesa, cards, PayPal and more",
      "Orders dashboard and stock levels",
      "Delivery fees by location",
    ],
    timeline: "4 to 6 weeks",
    fromPrice: 80000,
    localPrices: [],
    page: {
      title: "E-commerce website with M-Pesa and card payments",
      headline: "An online shop that takes every way your customers pay",
      intro:
        "Stop taking orders across DMs, screenshots and phone calls. Customers browse, add to cart and pay by M-Pesa, card or PayPal, and every order lands in one dashboard.",
      fixes: [
        "Orders get lost in WhatsApp and Instagram DMs",
        "You confirm payments by checking M-Pesa messages and bank alerts one by one",
        "Customers keep asking what's in stock and what delivery costs",
      ],
      features: [
        {
          title: "Catalogue and search",
          body: "Products with photos, sizes and variants, organised into categories customers can search.",
        },
        {
          title: "Checkout for every customer",
          body: "M-Pesa STK push, Airtel Money, Visa and Mastercard, PayPal and bank transfer, with each order marked paid automatically.",
        },
        {
          title: "Orders dashboard",
          body: "See new, paid, packed and delivered orders at a glance, and notify customers as they move.",
        },
        {
          title: "Stock levels",
          body: "Stock reduces with each sale, and items that sell out are hidden or marked.",
        },
        {
          title: "Delivery by location",
          body: "Set delivery fees by town or zone, or let customers pick up from your shop.",
        },
      ],
      forWho: ["Fashion, beauty and electronics shops", "Wholesalers and distributors", "Instagram and TikTok sellers", "Farm and food businesses"],
      faqs: [
        {
          q: "What do I need to take payments?",
          a: "For M-Pesa, a Paybill or Till in your business name. For cards and PayPal, a merchant account with a provider such as Stripe, Paystack, Flutterwave or PayPal. We help you apply and connect each one.",
        },
        {
          q: "Can customers abroad buy from me?",
          a: "Yes. Card and PayPal payments work for international customers, and prices can show in their own currency.",
        },
      ],
    },
  },
  {
    id: "school-system",
    label: "School system",
    scope: [
      "Admissions and student records",
      "Fee billing and balances, paid by M-Pesa, card or bank",
      "Exam results and report forms",
      "Parent portal and SMS notices",
    ],
    timeline: "6 to 10 weeks",
    fromPrice: 150000,
    localPrices: [],
    page: {
      title: "School management system in Kenya",
      headline: "A school system for fees, results and parents, with online payments built in",
      intro:
        "Fee balances in a spreadsheet, report forms typed one by one, parents calling to ask what they owe. We build a school system that keeps records, fees and results in one place.",
      fixes: [
        "The bursar reconciles fee payments by hand",
        "Report forms take days to compile at the end of each term",
        "Parents call the office to ask about balances and results",
        "Student records live in files, books and different spreadsheets",
      ],
      features: [
        {
          title: "Admissions and records",
          body: "Admit students, assign classes and streams, and keep every record in one searchable place.",
        },
        {
          title: "Fees and online payments",
          body: "Bill by term, record bursaries, and let parents pay by M-Pesa, card or bank transfer with balances updated automatically.",
        },
        {
          title: "Exams and report forms",
          body: "Teachers enter marks once and the system ranks, grades and prints report forms.",
        },
        {
          title: "Parent portal and SMS",
          body: "Parents check balances and results online, and get SMS for fees, results and notices.",
        },
        {
          title: "Roles for every office",
          body: "Separate logins for the principal, bursar, teachers and parents, each seeing only what they need.",
        },
      ],
      forWho: ["Private primary and secondary schools", "Colleges and training institutes", "Academies and tuition centres"],
      faqs: [
        {
          q: "Can you move our existing student data?",
          a: "Yes. We import students, classes and fee balances from your spreadsheets so you start with complete records.",
        },
        {
          q: "Does it follow the CBC grading?",
          a: "We set up grading and report forms to match the curriculum and format your school uses.",
        },
        {
          q: "Will our staff manage to use it?",
          a: "We train each office on the parts they use and stay on to help through the first term.",
        },
      ],
    },
  },
  {
    id: "pos-inventory",
    label: "POS and inventory",
    scope: [
      "Point of sale with receipts, cash, card and M-Pesa",
      "Stock in, stock out and low-stock alerts",
      "Multiple branches and staff accounts",
      "Daily sales and profit reports",
    ],
    timeline: "4 to 8 weeks",
    fromPrice: 120000,
    localPrices: [],
    page: {
      title: "POS and inventory system in Kenya",
      headline: "A POS and stock system that shows what you sold and what you made",
      intro:
        "Know your sales, stock and profit at the end of every day, at every branch, without counting by hand. We build a point of sale and inventory system around how your shop actually works.",
      fixes: [
        "You only find out stock is missing during a manual count",
        "You can't see sales from a branch unless you're there",
        "Cash, card and M-Pesa takings don't match what was sold",
        "You don't know which products actually make you money",
      ],
      features: [
        {
          title: "Fast checkout",
          body: "Sell with a barcode scanner or by search, take cash, card or M-Pesa, and print or send receipts.",
        },
        {
          title: "Stock control",
          body: "Record deliveries, transfers and returns, with alerts before items run out.",
        },
        {
          title: "Branches and staff",
          body: "Each cashier has their own login, and you see every branch from one account.",
        },
        {
          title: "Reports that matter",
          body: "Daily sales, profit by product, top sellers and slow movers, ready when you close.",
        },
      ],
      forWho: ["Supermarkets and minimarts", "Hardware and agrovet shops", "Pharmacies and cosmetics shops", "Restaurants and bars"],
      faqs: [
        {
          q: "Does it work if the internet goes off?",
          a: "We can build it to keep selling offline and sync when the connection is back. Tell us if you need this and it goes into your quote.",
        },
        {
          q: "Can it send sales to eTIMS?",
          a: "We can integrate with KRA eTIMS where your business needs it. We'll confirm the requirements with you during planning.",
        },
      ],
    },
  },
  {
    id: "sacco-system",
    label: "SACCO or member system",
    scope: [
      "Member registration and records",
      "Contributions, loans and repayments",
      "Member statements and SMS alerts",
      "Works for chamas, churches and NGOs too",
    ],
    timeline: "8 to 12 weeks",
    fromPrice: 200000,
    localPrices: [],
    page: {
      title: "SACCO and chama management system in Kenya",
      headline: "A member system for contributions, loans and statements",
      intro:
        "Members want to see their savings and loan balances without calling the office. We build systems that record every contribution and repayment and send members their statements.",
      fixes: [
        "Contributions are tracked in exercise books or spreadsheets",
        "Calculating loan interest and penalties takes hours each month",
        "Members don't trust balances they can't see",
        "Producing reports for the AGM or the regulator is a scramble",
      ],
      features: [
        {
          title: "Member records",
          body: "Registration, next of kin, documents and status for every member.",
        },
        {
          title: "Contributions paid any way",
          body: "Members pay by M-Pesa, bank transfer or card and their account is credited automatically.",
        },
        {
          title: "Loans",
          body: "Applications, guarantors, approval, interest schedules, repayments and arrears.",
        },
        {
          title: "Statements and SMS",
          body: "Members get SMS confirmations and can view their statement on their phone.",
        },
        {
          title: "Reports",
          body: "Totals, loan book, defaulters and the reports your committee needs.",
        },
      ],
      forWho: ["SACCOs", "Chamas and investment groups", "Churches", "NGOs and associations"],
      faqs: [
        {
          q: "Can it handle our own loan rules?",
          a: "Yes. Interest, limits, guarantor rules and penalties are set to match your by-laws.",
        },
        {
          q: "Is member data kept safe?",
          a: "Access is by role and password, data is backed up daily, and we follow the Kenya Data Protection Act in how it is stored and handled.",
        },
      ],
    },
  },
  {
    id: "app",
    label: "Web or mobile app",
    scope: [
      "Discovery session to define the first version",
      "Android, iOS or web app from one codebase",
      "Admin dashboard to manage users and content",
      "Published to Play Store or App Store",
    ],
    timeline: "6 to 12 weeks",
    fromPrice: 250000,
    localPrices: [],
    page: {
      title: "Mobile and web app development in Kenya",
      headline: "From idea to an app people can download and use",
      intro:
        "We help you decide what the first version must do, then design and build it for Android, iOS and the web, with an admin dashboard for your team.",
      fixes: [
        "You have an idea but don't know what to build first",
        "A previous developer left you with an unfinished app",
        "Your team runs the business on spreadsheets and WhatsApp groups",
      ],
      features: [
        {
          title: "Discovery first",
          body: "A working session to agree the users, the main features and what can wait for version two.",
        },
        {
          title: "One codebase, every platform",
          body: "Android, iOS and web from a single codebase, so it costs less to build and maintain.",
        },
        {
          title: "Admin dashboard",
          body: "Manage users, content, orders or bookings without touching code.",
        },
        {
          title: "Payments and notifications",
          body: "M-Pesa, cards, PayPal, SMS and push notifications where your app needs them.",
        },
        {
          title: "Published for you",
          body: "We prepare the store listings and publish to the Play Store and App Store.",
        },
      ],
      forWho: ["Startups building an MVP", "Businesses moving off spreadsheets", "Delivery, booking and marketplace ideas"],
      faqs: [
        {
          q: "Who owns the app and the code?",
          a: "You do. The code, store accounts and servers are handed over in your name.",
        },
        {
          q: "Can you sign an NDA?",
          a: "Yes. We're happy to sign an NDA before you share the details of your idea.",
        },
      ],
    },
  },
];

export type Service = {
  title: string;
  summary: string;
  items: string[];
  pages: string[]; // ids of related service pages
};

export const services: Service[] = [
  {
    title: "Websites and landing pages",
    summary:
      "A website that tells people what you do, shows your work, and gets them to call or WhatsApp you.",
    items: [
      "Company and organisation websites",
      "Landing pages for products and campaigns",
      "School, church and NGO websites",
      "Redesigns of old or slow sites",
    ],
    pages: ["business-website", "landing-page"],
  },
  {
    title: "Business systems",
    summary:
      "Software that runs the work behind the counter: fees, stock, members, bookings and reports.",
    items: [
      "School management systems",
      "POS and inventory systems",
      "SACCO and chama systems",
      "Booking, HR and custom dashboards",
    ],
    pages: ["school-system", "pos-inventory", "sacco-system"],
  },
  {
    title: "Online shops",
    summary: "Sell online and get paid by M-Pesa, card or PayPal, with orders in one place.",
    items: ["Product catalogues", "M-Pesa, card and PayPal checkout", "Order tracking"],
    pages: ["online-shop"],
  },
  {
    title: "Web and mobile apps",
    summary: "From idea to a working first version your customers can use.",
    items: ["Android and iOS apps", "Web apps and portals", "MVPs for startups"],
    pages: ["app"],
  },
  {
    title: "Integrations",
    summary: "Connect your system to the payment and messaging tools your customers already use.",
    items: ["M-Pesa and Airtel Money", "Stripe, Paystack, Flutterwave and PayPal", "Bulk SMS", "WhatsApp and email alerts"],
    pages: [],
  },
  {
    title: "Hosting and support",
    summary: "We keep it online, backed up and up to date after launch.",
    items: ["Domains and hosting", "Backups and security updates", "Fixes and new features"],
    pages: [],
  },
];

export const audiences = [
  {
    name: "Shops and SMEs",
    builds: "Business websites, online shops, POS and stock systems",
  },
  {
    name: "Schools",
    builds: "School websites, fees and results systems, parent portals",
  },
  {
    name: "SACCOs and chamas",
    builds: "Member, contributions and loans systems with SMS statements",
  },
  {
    name: "NGOs and churches",
    builds: "Websites, donation pages, member and programme records",
  },
  {
    name: "Startups",
    builds: "Landing pages, MVPs, web and mobile apps",
  },
];

// What every client can count on. These are promises, so keep them true.
// TODO: adjust the support period and any terms to match how you work.
export const commitments = [
  {
    title: "A written quote first",
    body: "Scope, timeline and price agreed in writing before any work starts. No surprise invoices.",
  },
  {
    title: "You own everything",
    body: "Your domain is registered in your name, and the code, logins and accounts are handed over at launch.",
  },
  {
    title: "Pay in milestones",
    body: "A deposit to start, then payments as agreed stages are delivered. Pay by M-Pesa, card, PayPal or bank transfer.",
  },
  {
    title: "See it as it's built",
    body: "A live preview link from early on, so you review real pages, not just pictures of them.",
  },
  {
    title: "Training for your team",
    body: "We walk your staff through the parts they use and leave a short guide behind.",
  },
  {
    title: "Support after launch",
    body: "30 days of free fixes after launch, then optional monthly support for hosting, backups and changes.",
  },
];

export type PortfolioItem = {
  title: string;
  category: string; // used for the filter buttons, e.g. "Website"
  description: string;
  image: string; // uploaded in the admin, or an image address
  link: string; // live demo or site, leave empty if none
};

// Samples, demos and designs for the Portfolio section on the home page.
// The section and its menu link appear once there is at least one item.
export const portfolio: PortfolioItem[] = [];

export type Project = {
  slug: string;
  name: string;
  client: string;
  kind: string; // should match a projectTypes label
  serviceId: string; // projectTypes id, used for the related service page
  year: number;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  built: string[];
  link: string; // live site URL, leave empty if none
  // Screenshots in /public/work, e.g. { src: "/work/school-1.png", alt: "Fees dashboard" }
  images: { src: string; alt: string; width: number; height: number }[];
  // Set to false once this entry describes a real project.
  // Example entries are hidden from search engines and the sitemap.
  example: boolean;
};

// TODO: replace these example slots with your real projects.
// The "Recent work" section and its menu link only appear once at least
// one entry has example: false.
export const projects: Project[] = [
  {
    slug: "example-school-system",
    name: "Project name",
    client: "School or client name",
    kind: "School system",
    serviceId: "school-system",
    year: 2026,
    summary:
      "One or two sentences on the problem the client had and what changed after your system went live.",
    challenge:
      "What was going wrong before you were hired. For example: how fees were tracked, how long report forms took, what parents complained about.",
    approach:
      "What you built and the key decisions you made. Which offices use which parts, how M-Pesa payments flow in, what you imported from the old records.",
    outcome:
      "What is different now, in the client's terms. Only use numbers the client has confirmed, such as hours saved per term or share of fees paid by M-Pesa.",
    built: ["Fees and M-Pesa", "Results and report forms", "Parent SMS"],
    link: "",
    images: [],
    example: true,
  },
  {
    slug: "example-business-website",
    name: "Project name",
    client: "Business name",
    kind: "Business website",
    serviceId: "business-website",
    year: 2026,
    summary:
      "What the business does, what the site needed to do, and what it does for them now.",
    challenge:
      "Why they needed a new site: no site at all, an old one that broke on phones, or one nobody could update.",
    approach:
      "The pages you planned, how you wrote the copy with them, and how enquiries now reach them.",
    outcome:
      "What happened after launch: enquiries on WhatsApp, appearing on Google Maps, a quote from the client.",
    built: ["6-page website", "WhatsApp enquiries", "Google Business Profile"],
    link: "",
    images: [],
    example: true,
  },
  {
    slug: "example-pos-inventory",
    name: "Project name",
    client: "Shop or company name",
    kind: "POS and inventory",
    serviceId: "pos-inventory",
    year: 2026,
    summary:
      "How many branches or staff use it, and what they used to do before it existed.",
    challenge:
      "How stock and sales were tracked before, and what it cost the owner: losses, time spent counting, blind spots across branches.",
    approach:
      "How the till, stock and reports work together, and how you rolled it out to the staff.",
    outcome:
      "What the owner can see now that they couldn't before, and how the daily close has changed.",
    built: ["POS with receipts", "Stock alerts", "Daily sales reports"],
    link: "",
    images: [],
    example: true,
  },
];

export const process = [
  {
    title: "Talk",
    body: "Tell us what you need on WhatsApp, a call or a short meeting. We ask about your work, not about code.",
  },
  {
    title: "Quote and plan",
    body: "You get a written quote with the scope, timeline and price, agreed before any work starts.",
  },
  {
    title: "Design and build",
    body: "We design, then build. You review a working preview as it comes together and ask for changes.",
  },
  {
    title: "Launch and train",
    body: "We put it live, connect your domain and payments, and show your team how to use it.",
  },
  {
    title: "Support",
    body: "We stay on for hosting, backups, fixes and new features as your business grows.",
  },
];

export const stack = [
  "Next.js",
  "React",
  "Node.js",
  "Laravel",
  "PHP",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "M-Pesa Daraja API",
  "Stripe",
  "Paystack",
  "PayPal",
  "WordPress",
];

export const faqs: Faq[] = [
  {
    q: "How much does a website cost?",
    a: "A landing page starts from {{price:landing-page}} and a business website from {{price:business-website}}. Systems cost more because they do more. Send us what you need and we'll give you a written quote.",
  },
  {
    q: "How long will my project take?",
    a: "A landing page takes about a week and a business website two to three weeks. Systems and apps take six weeks or more. Your quote includes a timeline.",
  },
  {
    q: "How do I pay?",
    a: "Whichever suits you: M-Pesa, Airtel Money, Visa or Mastercard, PayPal, or a local or international bank transfer. Payment is split into milestones agreed in your quote.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. If you want to edit text, photos or products yourself, we build it with an easy admin panel and show you how to use it.",
  },
  {
    q: "Do you handle the domain and hosting?",
    a: "Yes. We can register your .co.ke or .com domain, host the site and keep it backed up, or set it up on hosting you already have.",
  },
  {
    q: "Do you work with clients outside Nairobi?",
    a: "Yes. Most of the work happens over WhatsApp, calls and video meetings, so we work with clients anywhere in Kenya and beyond.",
  },
];


// Budget ranges in the quote form, in KES. They are shown converted to the
// visitor's currency. Use 0 for "no limit" on either side.
export const budgets = [
  { min: 0, max: 30000 },
  { min: 30000, max: 80000 },
  { min: 80000, max: 200000 },
  { min: 200000, max: 0 },
];

export const payments = {
  title: "Ways to pay",
  intro: "Pay in milestones, in whichever way suits you.",
  methods: [
    { name: "M-Pesa", detail: "Paybill or Till" },
    { name: "Airtel Money", detail: "Mobile money" },
    { name: "Visa and Mastercard", detail: "Debit and credit cards" },
    { name: "PayPal", detail: "For clients abroad" },
    { name: "Bank transfer", detail: "Local or international (SWIFT)" },
    { name: "Wise", detail: "Low-fee international transfers" },
  ],
};

export const currency = {
  // Currencies offered in the currency picker. The visitor's local currency
  // is detected from their location and added even if it isn't listed.
  offered: ["KES", "USD", "EUR", "GBP", "UGX", "TZS", "RWF", "NGN", "ZAR", "GHS", "AED", "INR", "CAD", "AUD"],
  // Used when a visitor's location can't be matched to a currency.
  fallback: "USD",
  note: "Prices are set in KES and converted at today's exchange rate. Your written quote confirms the final amount and currency.",
};

export const nav = {
  links: [
    { href: "/#services", label: "Services" },
    { href: "/#portfolio", label: "Portfolio" },
    { href: "/#work", label: "Work" },
    { href: "/#prices", label: "Prices" },
    { href: "/#process", label: "Process" },
    { href: "/#faq", label: "FAQ" },
    { href: "/#contact", label: "Contact" },
  ],
  headerCta: "WhatsApp us",
  floatLabel: "WhatsApp",
  greeting: "Hi CriptBuilders, I'd like to talk about a project.",
  footerServicesTitle: "What we build",
  footerSiteTitle: "Site",
  footerContactTitle: "Contact",
  footerPayTitle: "We accept",
  footerQuote: "Get an estimate",
  backToTop: "Back to top",
  // Social profiles, shown in the footer once added, e.g. Instagram.
  socials: [] as { label: string; href: string }[],
  copyright: "All rights reserved.",
};

// Copy for the home page sections. Lists such as services and FAQs live in
// their own sections.
export const home = {
  hero: {
    headline: "Your website or system, built properly and priced upfront",
    intro:
      "Websites, school and SACCO systems, POS and apps for Kenyan businesses. Written quote before we start, you own everything at launch, and M-Pesa, card and online payments built in where you need them.",
    pickerLabel: "What do you want built?",
    primaryCta: "Get a quote",
    secondaryCta: "See all prices",
    timelineLabel: "Timeline",
    priceLabel: "Starts from",
    askCta: "Ask about this on WhatsApp",
    includesLink: "What a {label} includes",
  },
  stackLabel: "Tools we build with",
  services: {
    eyebrow: "What we do",
    title: "What we build",
    intro: "The website your customers see, and the system your team works in behind it.",
    pageLink: "Explore {label}",
    askLink: "Ask about this",
  },
  audiences: { eyebrow: "Who it's for", title: "Who we build for" },
  portfolio: {
    eyebrow: "Samples",
    title: "Portfolio",
    intro: "Samples of websites, systems and designs we've made. Open the live ones and try them.",
    allLabel: "All",
    viewLabel: "View live",
  },
  work: {
    eyebrow: "Case studies",
    title: "Recent work",
    intro: "A few of the websites and systems we have built, and what changed for the client.",
    exampleBadge: "Example entry",
    readMore: "Read the case study",
  },
  commitments: {
    eyebrow: "Our promise",
    title: "What you can count on",
    intro: "Hiring a developer shouldn't feel like a gamble. This is how every project works with us.",
  },
  prices: {
    eyebrow: "Pricing",
    title: "Starting prices",
    intro:
      "Every project gets a written quote before work starts. These are where prices begin; yours depends on what you need.",
    fromLabel: "from",
  },
  process: { eyebrow: "How we work", title: "How a project runs" },
  faq: { eyebrow: "FAQ", title: "Questions clients ask" },
  contact: {
    eyebrow: "Free estimate",
    title: "Estimate your project",
    intro: "Answer five quick questions. You'll see where the price starts, and WhatsApp opens with your answers ready to send. Or reach us directly.",
  },
  form: {
    stepOf: "Step {label} of 5",
    back: "Back",
    next: "Next",
    projectTitle: "What do you want built?",
    otherOption: "Something else",
    stageTitle: "Where are you with it?",
    stages: [
      "Just an idea",
      "I know what I need, nothing built yet",
      "I have designs or a written plan",
      "I have a site or system that needs redoing",
      "It's live and needs new features",
    ],
    featuresTitle: "What should it do?",
    featuresHint: "Pick any that apply, or skip.",
    features: [
      "M-Pesa or card payments",
      "Admin panel to edit content",
      "Customer or member accounts",
      "SMS or WhatsApp alerts",
      "Reports and dashboards",
      "Online booking",
      "Stock or inventory",
      "Mobile app",
    ],
    budgetTitle: "What budget do you have in mind?",
    unsureBudget: "Not sure yet",
    budgetBelow: "Below",
    budgetTo: "to",
    budgetAbove: "Above",
    contactTitle: "Where should we reply?",
    nameLabel: "Your name",
    nameError: "Add your name so we know who we're talking to.",
    detailsLabel: "Anything else?",
    detailsOptional: "(optional)",
    detailsPlaceholder: "e.g. We're a school with 600 students and want parents to pay fees online.",
    estimateLabel: "Starts from",
    timelineLabel: "Timeline",
    estimateNote: "Your written quote confirms the final price once we've talked.",
    submit: "Send on WhatsApp",
    submitNote: "Opens WhatsApp with your answers ready to send.",
  },
  finalCta: {
    title: "Have an idea? Let's build it.",
    body: "Send us a message on WhatsApp. We'll ask a few questions and reply with a written quote.",
    whatsapp: "WhatsApp us",
    quote: "Get an estimate",
  },
};

// Headings on each service page. {label} is replaced with the service name.
export const servicePage = {
  askCta: "Ask on WhatsApp",
  quoteCta: "Request a quote",
  priceLabel: "Starts from",
  timelineLabel: "Timeline",
  quoteNote: "Your written quote fixes the final scope and price before any work starts.",
  fixesTitle: "Sound familiar?",
  featuresTitle: "What you get",
  forWhoPrefix: "Built for",
  howTitle: "How we'll work together",
  relatedTitle: "{label} projects we've built",
  faqTitle: "Common questions",
  ctaTitle: "Let's talk about your {label}",
  ctaBody: "Tell us what you need on WhatsApp. We'll reply with questions or a written quote.",
  othersTitle: "Other things we build",
  othersFrom: "from",
};

export const workPage = {
  exampleNotice:
    "This is an example entry showing how a case study is laid out. Replace it with a real project in the admin panel.",
  clientLabel: "Client",
  yearLabel: "Year",
  linkLabel: "Live site",
  builtTitle: "Built with this project",
  serviceLink: "More about our {label} service",
  challengeTitle: "The problem",
  approachTitle: "What we built",
  outcomeTitle: "What changed",
  ctaTitle: "Want something like this?",
  ctaBody: "Tell us about your {label} and we'll send a written quote.",
  nextLabel: "Next project",
};

export const notFound = {
  headline: "This page came off the string",
  intro: "The link may be old or mistyped. Here is where you can go instead.",
  cta: "Back to the home page",
};

// Every editable section. Keys are the section ids used in MongoDB and the
// admin URLs (/admin/<key>).
export const defaults = {
  site,
  nav,
  home,
  projectTypes,
  services,
  audiences,
  commitments,
  portfolio,
  projects,
  process,
  stack,
  faqs,
  payments,
  budgets,
  currency,
  servicePage,
  workPage,
  notFound,
};

export type Content = typeof defaults;
export type SectionKey = keyof Content;

export const sectionInfo: Record<SectionKey, { title: string; hint: string }> = {
  site: { title: "Business details", hint: "Name, description, web address and contact details." },
  nav: { title: "Header and footer", hint: "Menu links, buttons and footer headings." },
  home: { title: "Home page copy", hint: "Headlines and intros for each home page section, and the quote form." },
  projectTypes: { title: "Services and prices", hint: "Each service, its starting price in KES, fixed prices for other countries or currencies, timeline and service page." },
  services: { title: "What we build", hint: "The service groups listed on the home page." },
  audiences: { title: "Who we build for", hint: "The audiences band on the home page." },
  commitments: { title: "Commitments", hint: "What every client can count on." },
  portfolio: {
    title: "Portfolio",
    hint: "Samples shown in the Portfolio section on the home page. Upload a screenshot for each. The section and its menu link appear once there's at least one item.",
  },
  projects: {
    title: "Work and case studies",
    hint: "Projects on the home page and their case study pages. The Work section and menu link appear once a project isn't marked as an example.",
  },
  process: { title: "Process", hint: "The steps of a project." },
  stack: { title: "Tools", hint: "Technologies listed under the process." },
  faqs: { title: "Home page FAQs", hint: "Write {{price:landing-page}} for a service's starting price, or {{price:15000}} for a KES amount, shown in the visitor's currency." },
  payments: { title: "Payment methods", hint: "Ways clients can pay, shown under the prices." },
  budgets: { title: "Quote form budgets", hint: "Budget ranges in KES. 0 means no limit." },
  currency: { title: "Currency", hint: "Currencies offered, the fallback, and the conversion note." },
  servicePage: { title: "Service page headings", hint: "Shared headings on every service page. {label} is the service name." },
  workPage: { title: "Case study headings", hint: "Shared headings on every case study page. {label} is the service name." },
  notFound: { title: "Page not found", hint: "The 404 page." },
};

// Shapes for new list items where the defaults have none to copy from.
// Paths use * for any list position.
export const itemTemplates: Record<string, unknown> = {
  portfolio: { title: "", category: "Website", description: "", image: "", link: "" },
  "projects.*.images": { src: "", alt: "", width: 1200, height: 800 },
  "projectTypes.*.localPrices": { currency: "USD", countries: "", amount: 0 },
  "services.*.pages": "",
  "nav.socials": { label: "", href: "" },
};

export function formatKes(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

// Turns {{price:15000}} tokens into KES text for places that can't convert
// (metadata, structured data).
export function kesText(text: string, types: ProjectType[]) {
  return text.replace(/\{\{price:([\w-]+)\}\}/g, (token, ref: string) => {
    const kes = /^\d+$/.test(ref) ? Number(ref) : types.find((t) => t.id === ref)?.fromPrice;
    return kes === undefined ? token : formatKes(kes);
  });
}

export function fill(template: string, label: string) {
  return template.replace(/\{label\}/g, label);
}

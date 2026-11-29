// Everything a visitor reads lives here. Edit this file to change contact
// details, prices, projects and copy without touching any component.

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
  // Set NEXT_PUBLIC_SITE_URL in Vercel to override.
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

export type ProjectType = {
  id: string;
  label: string;
  scope: string[];
  timeline: string;
  fromPrice: number;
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
          a: "Yes. We can add M-Pesa or card payment for tickets, deposits or simple products.",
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
      "Cart and checkout with M-Pesa payments",
      "Orders dashboard and stock levels",
      "Delivery fees by location",
    ],
    timeline: "4 to 6 weeks",
    fromPrice: 80000,
    page: {
      title: "E-commerce website with M-Pesa in Kenya",
      headline: "An online shop that takes M-Pesa and keeps your orders in one place",
      intro:
        "Stop taking orders across DMs, screenshots and phone calls. Customers browse, add to cart and pay on M-Pesa, and every order lands in one dashboard.",
      fixes: [
        "Orders get lost in WhatsApp and Instagram DMs",
        "You confirm M-Pesa payments by checking messages one by one",
        "Customers keep asking what's in stock and what delivery costs",
      ],
      features: [
        {
          title: "Catalogue and search",
          body: "Products with photos, sizes and variants, organised into categories customers can search.",
        },
        {
          title: "M-Pesa checkout",
          body: "Customers pay with an STK push on their phone and the order is marked paid automatically.",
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
          q: "Do I need a Paybill or Till number?",
          a: "Yes, a Paybill or Buy Goods Till in your business name. We help you apply for M-Pesa API access and connect it.",
        },
        {
          q: "Can it also take card payments?",
          a: "Yes. We can add card payments through a local payment provider alongside M-Pesa.",
        },
      ],
    },
  },
  {
    id: "school-system",
    label: "School system",
    scope: [
      "Admissions and student records",
      "Fee billing, balances and M-Pesa payments",
      "Exam results and report forms",
      "Parent portal and SMS notices",
    ],
    timeline: "6 to 10 weeks",
    fromPrice: 150000,
    page: {
      title: "School management system in Kenya",
      headline: "A school system for fees, results and parents, with M-Pesa built in",
      intro:
        "Fee balances in a spreadsheet, report forms typed one by one, parents calling to ask what they owe. We build a school system that keeps records, fees and results in one place.",
      fixes: [
        "The bursar reconciles M-Pesa fee payments by hand",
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
          title: "Fees and M-Pesa",
          body: "Bill by term, record bursaries, and let parents pay by M-Pesa with balances updated automatically.",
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
      "Point of sale with receipts and M-Pesa",
      "Stock in, stock out and low-stock alerts",
      "Multiple branches and staff accounts",
      "Daily sales and profit reports",
    ],
    timeline: "4 to 8 weeks",
    fromPrice: 120000,
    page: {
      title: "POS and inventory system in Kenya",
      headline: "A POS and stock system that shows what you sold and what you made",
      intro:
        "Know your sales, stock and profit at the end of every day, at every branch, without counting by hand. We build a point of sale and inventory system around how your shop actually works.",
      fixes: [
        "You only find out stock is missing during a manual count",
        "You can't see sales from a branch unless you're there",
        "Cash and M-Pesa takings don't match what was sold",
        "You don't know which products actually make you money",
      ],
      features: [
        {
          title: "Fast checkout",
          body: "Sell with a barcode scanner or by search, take cash or M-Pesa, and print or send receipts.",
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
          title: "Contributions by M-Pesa",
          body: "Members pay to your Paybill and their account is credited automatically.",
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
          body: "M-Pesa, cards, SMS and push notifications where your app needs them.",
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

export function getProjectType(id: string) {
  return projectTypes.find((p) => p.id === id);
}

export type Service = {
  title: string;
  summary: string;
  items: string[];
  pages?: string[]; // ids of related service pages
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
    summary: "Sell online and get paid on M-Pesa, with orders in one place.",
    items: ["Product catalogues", "M-Pesa checkout", "Order tracking"],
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
    summary: "Connect your system to the tools Kenyans already use.",
    items: ["M-Pesa Daraja payments", "Bulk SMS", "WhatsApp and email alerts"],
  },
  {
    title: "Hosting and support",
    summary: "We keep it online, backed up and up to date after launch.",
    items: ["Domains and hosting", "Backups and security updates", "Fixes and new features"],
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

// "Who builds your project" section on the home page.
// TODO: add a photo at /public/founder.jpg and set photo: "/founder.jpg".
export const founder = {
  name: "Hillary",
  role: "Founder and lead engineer",
  photo: undefined as string | undefined,
  paragraphs: [
    "I'm Hillary, the engineer behind CriptBuilders. By day I lead a payroll engineering team on an HR platform used by more than 20,000 employees in 11 countries, from Kenya to the UK and the Gulf. That work is all about getting money, tax and compliance exactly right.",
    "CriptBuilders brings the same care to Kenyan businesses, schools and SACCOs. You deal with me directly, you see a working preview from early on, and you own the code and accounts when we launch.",
  ],
  facts: ["Electrical and Electronics Engineering", "Nairobi"],
};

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
    body: "A deposit to start, then payments as agreed stages are delivered. M-Pesa or bank transfer.",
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
  link?: string;
  // Screenshots in /public/work, e.g. { src: "/work/school-1.png", alt: "Fees dashboard" }
  images?: { src: string; alt: string; width: number; height: number }[];
  // Set to false once this entry describes a real project.
  // Example entries are hidden from search engines and the sitemap.
  example: boolean;
};

// TODO: replace these example slots with your real projects.
// The "Recent work" section and its nav link only appear once at least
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
    example: true,
  },
];

export const realProjects = projects.filter((p) => !p.example);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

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
  "M-Pesa Daraja API",
  "WordPress",
];

export const faqs: Faq[] = [
  {
    q: "How much does a website cost?",
    a: "A landing page starts from KES 15,000 and a business website from KES 35,000. Systems cost more because they do more. Send us what you need and we'll give you a written quote.",
  },
  {
    q: "How long will my project take?",
    a: "A landing page takes about a week and a business website two to three weeks. Systems and apps take six weeks or more. Your quote includes a timeline.",
  },
  {
    q: "How do I pay?",
    a: "By M-Pesa or bank transfer. Payment is split into milestones that are agreed in your quote.",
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

export const budgets = [
  "Below KES 30,000",
  "KES 30,000 to 80,000",
  "KES 80,000 to 200,000",
  "Above KES 200,000",
  "Not sure yet",
];

export function formatKes(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

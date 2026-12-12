// Skills and their categories, shown on project pages and the About page.
// To add a skill: add a line to `skills` below, then use its slug in a
// project file (content/projects/*.md) under `skills:`.
// The category slug also picks the icon (see src/lib/icons.ts).

export interface Category {
  slug: string;
  title: string;
  description?: string;
}

export interface Skill {
  slug: string;
  title: string;
  description?: string;
  /** Slug of one of the categories above */
  category: string;
}

export const categories: Category[] = [
  { slug: "analytics-marketing", title: "Analytics & Marketing", description: "Turning data into decisions—because knowing your audience is half the battle. It’s the spark that lights up smart strategies." },
  { slug: "back-end-development", title: "Back-End Development", description: "Building the engine room—scalable, robust, and ready to power the front-end magic. Because a smooth user journey starts with a rock-solid backend." },
  { slug: "collaboration-tools", title: "Collaboration Tools", description: "Keeping teams in sync—because great work happens when we chat, plan, and laugh together. It’s the glue that holds the dream team." },
  { slug: "deployment-devops", title: "Deployment & DevOps", description: "Launching projects like a pro—smooth, efficient, and always on point. Because great ideas deserve a flawless debut." },
  { slug: "front-end-development", title: "Front-End Development", description: "Crafting web interfaces that feel like a warm hug—structured, accessible, and ready to shine on any screen. It’s where faith meets function, making tech a joyride for everyone." },
  { slug: "mobile-development", title: "Mobile Development", description: "Creating mobile apps that feel like a breeze—intuitive, snappy, and built to perform. It’s tech that fits in your pocket and lifts your day." },
  { slug: "product-management", title: "Product Management", description: "Steering projects with purpose—agile, focused, and always user-first. It’s the art of turning vision into value, one sprint at a time." },
  { slug: "uiux-design-tools", title: "UI/UX Design Tools", description: "Designing with heart and pixels—tools that turn ideas into interfaces that click. It’s where beauty meets usability, every time." },
  { slug: "uiux-research-process", title: "UI/UX Research & Process", description: "Digging into what users really need—because great design starts with listening. It’s the map before the journey, ensuring every step feels right." },
  { slug: "uiux-testing-standards", title: "UI/UX Testing & Standards", description: "Testing for excellence—because inclusive, friction-free experiences aren’t optional. It’s the polish that makes the product shine." },
];

export const skills: Skill[] = [
  {
    slug: "active-net",
    title: "Active Net",
    description: "Handled events with Active Net—registrations, data, done.",
    category: "analytics-marketing",
  },
  {
    slug: "constant-contact",
    title: "Constant Contact",
    description: "Emailed with Constant Contact—campaigns that click.",
    category: "analytics-marketing",
  },
  {
    slug: "google-analytics",
    title: "Google Analytics",
    description: "Analyzed with GA—traffic and behavior, decoded.",
    category: "analytics-marketing",
  },
  {
    slug: "mailchimp",
    title: "Mailchimp",
    description: "Automated with Mailchimp—emails that land, lists that grow.",
    category: "analytics-marketing",
  },
  {
    slug: "seo",
    title: "SEO",
    description: "Optimized for SEO—because being found beats being lost.",
    category: "analytics-marketing",
  },
  {
    slug: "express",
    title: "Express",
    description: "Built APIs with Express—RESTful, robust, and ready to roll.",
    category: "back-end-development",
  },
  {
    slug: "json-server",
    title: "JSON-Server",
    description: "Mocked APIs with JSON-Server—because prototyping shouldn't wait for the real deal.",
    category: "back-end-development",
  },
  {
    slug: "jwt-authentication",
    title: "JWT Authentication",
    description: "Locked down logins with JWT—secure, simple, and user-friendly.",
    category: "back-end-development",
  },
  {
    slug: "mongodb",
    title: "MongoDB",
    description: "Wrangled data with MongoDB—flexible, fast, and drama-free.",
    category: "back-end-development",
  },
  {
    slug: "nodejs",
    title: "Node.js",
    description: "Built backend muscle with Node.js—scalable, fast, and ready to flex.",
    category: "back-end-development",
  },
  {
    slug: "sql",
    title: "SQL",
    description: "Structured data like a boss with SQL—because order matters.",
    category: "back-end-development",
  },
  {
    slug: "sanity",
    title: "Sanity",
    description: "Managed content with Sanity—headless, flexible, and sanity-saving.",
    category: "back-end-development",
  },
  {
    slug: "sequelize",
    title: "Sequelize",
    description: "Handled databases with Sequelize—ORM magic for less SQL sweat.",
    category: "back-end-development",
  },
  {
    slug: "supabase",
    title: "Supabase",
    description: "Plugged in Supabase for real-time data and auth—because backend shouldn't be a headache.",
    category: "back-end-development",
  },
  {
    slug: "google-workspace",
    title: "Google Workspace",
    description: "Collabed with Workspace—docs, sheets, and slides, oh my!",
    category: "collaboration-tools",
  },
  {
    slug: "microsoft-365",
    title: "Microsoft 365",
    description: "Worked with 365—productivity with a side of teamwork.",
    category: "collaboration-tools",
  },
  {
    slug: "slack",
    title: "Slack",
    description: "Chatted on Slack—because teamwork needs a chat room.",
    category: "collaboration-tools",
  },
  {
    slug: "trello",
    title: "Trello",
    description: "Organized with Trello—boards that keep chaos at bay.",
    category: "collaboration-tools",
  },
  {
    slug: "git",
    title: "Git",
    description: "Kept code in check with Git—because teamwork makes the dream work.",
    category: "deployment-devops",
  },
  {
    slug: "github",
    title: "GitHub",
    description: "Managed repos and collabed on GitHub—because code's better together.",
    category: "deployment-devops",
  },
  {
    slug: "netlify",
    title: "Netlify",
    description: "Deployed sites with Netlify—CI/CD magic for the win.",
    category: "deployment-devops",
  },
  {
    slug: "vercel",
    title: "Vercel",
    description: "Shipped Next.js apps with Vercel—serverless, edge-ready, and fast.",
    category: "deployment-devops",
  },
  {
    slug: "axios",
    title: "Axios",
    description: "Fetched data like a pro with Axios—keeping apps chatty with APIs, no drama.",
    category: "front-end-development",
  },
  {
    slug: "bootstrap",
    title: "Bootstrap",
    description: "Whipped up sleek, mobile-ready designs with Bootstrap—because life's too short for wonky layouts.",
    category: "front-end-development",
  },
  {
    slug: "css",
    title: "CSS",
    description: "Turned bland boxes into eye-candy with CSS magic—making sure your site looks sharp on any screen, from phone to billboard.",
    category: "front-end-development",
  },
  {
    slug: "google-maps-api",
    title: "Google Maps API",
    description: "Dropped pins and mapped journeys with Google Maps API—because getting lost is so last century.",
    category: "front-end-development",
  },
  {
    slug: "html",
    title: "HTML",
    description: "Crafted web pages that are as solid as a rock and welcoming as a front porch—because everyone deserves a smooth digital ride.",
    category: "front-end-development",
  },
  {
    slug: "handlebars",
    title: "Handlebars",
    description: "Made front-end views dynamic and snappy with Handlebars—because static is boring.",
    category: "front-end-development",
  },
  {
    slug: "javascript",
    title: "JavaScript",
    description: "Brought websites to life with JavaScript—adding the spark that makes users go 'Whoa, cool!'",
    category: "front-end-development",
  },
  {
    slug: "jest",
    title: "Jest",
    description: "Tested with Jest—code that works, not wishes.",
    category: "front-end-development",
  },
  {
    slug: "nextjs",
    title: "Next.js",
    description: "Made websites lightning-fast and search-engine-friendly with Next.js—because waiting is so last decade.",
    category: "front-end-development",
  },
  {
    slug: "open-weather-api",
    title: "Open Weather API",
    description: "Plugged in live weather data with Open Weather API—because 'Is it raining?' deserves a quick answer.",
    category: "front-end-development",
  },
  {
    slug: "react",
    title: "React",
    description: "Built UIs like Lego sets with React—snapping together components that just work, no matter the project.",
    category: "front-end-development",
  },
  {
    slug: "tailwind-css",
    title: "Tailwind CSS",
    description: "Styled interfaces with Tailwind CSS—utility-first, because less code, more style.",
    category: "front-end-development",
  },
  {
    slug: "typescript",
    title: "TypeScript",
    description: "Kept code clean and error-free with TypeScript—because debugging is a puzzle, not a nightmare.",
    category: "front-end-development",
  },
  {
    slug: "webflow",
    title: "WebFlow",
    description: "Spun up portfolio sites in a flash with WebFlow—because ideas shouldn't wait for code.",
    category: "front-end-development",
  },
  {
    slug: "expo",
    title: "Expo",
    description: "Shipped React Native apps with Expo—because deployment shouldn't be a saga.",
    category: "mobile-development",
  },
  {
    slug: "ionic",
    title: "Ionic",
    description: "Built apps with Ionic—mobile-first, responsive, and snappy.",
    category: "mobile-development",
  },
  {
    slug: "react-native",
    title: "React Native",
    description: "Crafted mobile apps with React Native—cross-platform, performant, and user-first.",
    category: "mobile-development",
  },
  {
    slug: "agile",
    title: "Agile",
    description: "Ran Agile—because sprints beat marathons.",
    category: "product-management",
  },
  {
    slug: "feature-prioritization",
    title: "Feature Prioritization",
    description: "Picked features—user-first, business-smart.",
    category: "product-management",
  },
  {
    slug: "kanban",
    title: "Kanban",
    description: "Tracked with Kanban—visual workflow for the win.",
    category: "product-management",
  },
  {
    slug: "market-research",
    title: "Market Research",
    description: "Researched markets—trends and demands, decoded.",
    category: "product-management",
  },
  {
    slug: "okrs",
    title: "OKRs",
    description: "Set OKRs—goals that stick, not slip.",
    category: "product-management",
  },
  {
    slug: "product-lifecycle-management",
    title: "Product Lifecycle Management",
    description: "Managed lifecycles—ideate, launch, iterate, repeat.",
    category: "product-management",
  },
  {
    slug: "product-roadmap",
    title: "Product Roadmap",
    description: "Mapped roadmaps—strategic paths to product wins.",
    category: "product-management",
  },
  {
    slug: "scrum",
    title: "Scrum",
    description: "Ran Scrum—sprints, retros, and all the good stuff.",
    category: "product-management",
  },
  {
    slug: "strategy",
    title: "Strategy",
    description: "Plotted strategy—vision with a roadmap to match.",
    category: "product-management",
  },
  {
    slug: "survey-monkey",
    title: "Survey Monkey",
    description: "Surveyed with Monkey—feedback that fuels progress.",
    category: "product-management",
  },
  {
    slug: "user-stories",
    title: "User Stories",
    description: "Wrote user stories—requirements with a human touch.",
    category: "product-management",
  },
  {
    slug: "adobe-illustrator",
    title: "Adobe Illustrator",
    description: "Drew vectors and icons with Illustrator—because pixels are passé.",
    category: "uiux-design-tools",
  },
  {
    slug: "adobe-indesign",
    title: "Adobe InDesign",
    description: "Laid out designs with InDesign—print or digital, always on point.",
    category: "uiux-design-tools",
  },
  {
    slug: "adobe-photoshop",
    title: "Adobe Photoshop",
    description: "Edited images with Photoshop—pixel-perfect for any screen.",
    category: "uiux-design-tools",
  },
  {
    slug: "adobe-xd",
    title: "Adobe XD",
    description: "Prototyped UIs with XD—flows that feel right from the start.",
    category: "uiux-design-tools",
  },
  {
    slug: "figma",
    title: "Figma",
    description: "Designed in Figma—collaborative, high-fidelity, and always in sync.",
    category: "uiux-design-tools",
  },
  {
    slug: "journey-mapping",
    title: "Journey Mapping",
    description: "Mapped user journeys—because smooth sailing beats a rocky road.",
    category: "uiux-research-process",
  },
  {
    slug: "prototyping",
    title: "Prototyping",
    description: "Prototyped like a boss—test early, refine often.",
    category: "uiux-research-process",
  },
  {
    slug: "ux-writing",
    title: "UX Writing",
    description: "Wrote UX copy—clear, friendly, and on point.",
    category: "uiux-research-process",
  },
  {
    slug: "user-flows",
    title: "User Flows",
    description: "Charted user flows—intuitive paths for happy users.",
    category: "uiux-research-process",
  },
  {
    slug: "user-interviews",
    title: "User Interviews",
    description: "Chatted with users—because their pain points are my gain.",
    category: "uiux-research-process",
  },
  {
    slug: "user-personas",
    title: "User Personas",
    description: "Crafted personas—because knowing your user is half the battle.",
    category: "uiux-research-process",
  },
  {
    slug: "user-research",
    title: "User Research",
    description: "Dug into user needs—research that drives design.",
    category: "uiux-research-process",
  },
  {
    slug: "user-surveys",
    title: "User Surveys",
    description: "Surveyed users—data that speaks louder than guesses.",
    category: "uiux-research-process",
  },
  {
    slug: "wireframing",
    title: "Wireframing",
    description: "Sketched wireframes—blueprints for brilliance.",
    category: "uiux-research-process",
  },
  {
    slug: "ab-testing",
    title: "A/B Testing",
    description: "Tested A/B—because data beats hunches every time.",
    category: "uiux-testing-standards",
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    description: "Built for all—accessibility isn't optional, it's essential.",
    category: "uiux-testing-standards",
  },
  {
    slug: "design-systems",
    title: "Design Systems",
    description: "Crafted design systems—consistency is key, chaos is not.",
    category: "uiux-testing-standards",
  },
  {
    slug: "usability-testing",
    title: "Usability Testing",
    description: "Tested usability—smooth experiences, happy users.",
    category: "uiux-testing-standards",
  },
];

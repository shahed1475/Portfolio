export const profile = {
  name: "Abdullah Al Fahad",
  handle: "shahed1475",
  role: "Software engineer · AI automation & full-stack",
  avatar: "/avatar.png",
  email: "shahedalfahad19@gmail.com",
  phone: "+8801879574874",
  phoneDisplay: "+880 1879 574874",
  linkedin: "https://www.linkedin.com/in/abdullah-al-fahad-sarkar-4b1a5b424/",
};

/**
 * Only projects that are deployed and open to the public are listed here.
 * Each entry's `live` URL was checked and loads a working site. Projects that
 * exist only as source code or private repositories are deliberately left out.
 */
export type CaseStudy = {
  index: string;
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  stack: string[];
  live: string;
  flowLabel?: string;
  flow?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    index: "01",
    title: "Nightloom",
    kicker: "A team of agents for your channel",
    summary:
      "Name a niche and a team of agents researches it, scripts it and prepares each video for YouTube, TikTok, Instagram and Facebook. A person approves every one.",
    points: [
      "Seven agents research the niche, plan formats, draft scripts and package each video, passing work to each other over the open A2A protocol.",
      "A reviewer checks every draft, and each stored fact carries its source and a label such as verified, partly verified or conflicting.",
      "Nothing leaves without a person: no agent can post, upload or schedule, and the site says plainly which steps work today and which come next.",
    ],
    stack: ["Cloudflare Workers", "LLM agents", "A2A protocol"],
    live: "https://nightloom.abdullah-al-fahad.workers.dev/",
    flowLabel: "Pipeline",
    flow: ["Research", "Strategy", "Script", "Review", "Your approval"],
  },
  {
    index: "02",
    title: "Inno-AI",
    kicker: "Ingredient compliance platform",
    summary:
      "Checks food ingredient lists against EU and US additive rules, scans labels, suggests substitutions and answers questions through a regulatory assistant.",
    points: [
      "Checks ingredient names and E-numbers one product at a time, or up to 50 products at once from a pasted list or a CSV.",
      "Scans a label photo to extract the ingredient list, and suggests alternatives for restricted or banned ingredients.",
      "Runs on Cloudflare Workers, D1 and Workers AI. Statistics store counts only, and ingredient text is saved only if you choose to share a report.",
    ],
    stack: ["TypeScript", "Cloudflare Workers", "D1", "Workers AI"],
    live: "https://inno-ai.abdullah-al-fahad.workers.dev/",
    flowLabel: "Pipeline",
    flow: ["Scan label", "Extract ingredients", "Check EU and US rules", "Suggest substitutes"],
  },
  {
    index: "03",
    title: "AI Bot Tracker",
    kicker: "See which AI bots read your website",
    summary:
      "Shows which AI crawlers visit a site and why: training, search indexing, or fetching a page because someone just asked an assistant about it.",
    points: [
      "Recognises 40 known AI crawlers, including GPTBot, ClaudeBot and PerplexityBot, and sorts their visits by purpose.",
      "Checks each visitor's IP against the ranges OpenAI, Perplexity, Google and others publish, and flags spoofed user agents as unverified.",
      "Runs as a small Cloudflare Worker in front of a site, or as Node, Flask, Django and PHP middleware. It records only bot visits, never query strings or cookies.",
    ],
    stack: ["Cloudflare Workers", "Node.js", "Python", "PHP"],
    live: "https://ai-bot-tracker.abdullah-al-fahad.workers.dev/",
    flowLabel: "Pipeline",
    flow: ["Visit", "Verify IP", "Classify", "Log", "Dashboard"],
  },
  {
    index: "04",
    title: "Lintel",
    kicker: "Website security scanner",
    summary:
      "Paste a web address and get a graded report on security headers, cookies and redirects, with fixes you can copy.",
    points: [
      "Twenty weighted checks across six areas, so a score means the same thing from one scan to the next.",
      "Ready-made fixes for Cloudflare, nginx and Express, and a private score history per site so you can rescan after a fix.",
      "Built so it cannot be turned against you: every address is checked before the request and again at each redirect, and page content is never stored.",
    ],
    stack: ["Cloudflare Workers", "HTTP security headers"],
    live: "https://edge-security-scanner.abdullah-al-fahad.workers.dev/",
    flowLabel: "Pipeline",
    flow: ["Scan", "Read the report", "Apply the fix", "Rescan"],
  },
  {
    index: "05",
    title: "Jobbot",
    kicker: "A job search that shows its evidence",
    summary:
      "Finds postings, checks visa rules against official sources and drafts a tailored CV for each country. A person reviews and sends every application.",
    points: [
      "Reads twelve sources every day, removes duplicates and scores each job against your profile.",
      "Every visa verdict names its source. When nothing can be checked, the answer is unknown rather than a guess.",
      "Builds a country-styled CV from your own profile only, and a checker blocks any line it cannot trace. It never submits an application.",
    ],
    stack: ["Python", "SQLite", "Playwright", "MCP"],
    live: "https://jobbot-site.pages.dev/",
    flowLabel: "Pipeline",
    flow: ["Find", "Check", "Tailor", "You review and send"],
  },
  {
    index: "06",
    title: "HOM",
    kicker: "Lead research and outreach workspace",
    summary:
      "Finds businesses in your market, researches their decision makers and drafts personal outreach that you approve, in one private workspace.",
    points: [
      "Starts from a market: it finds the businesses, then researches who decides at each one.",
      "Drafts personal outreach for each contact. Nothing goes out until you approve it.",
      "The live site is the frontend demo. The Python backend runs on a server.",
    ],
    stack: ["React", "Vite", "Python", "Cloudflare Pages"],
    live: "https://autolead-manager.pages.dev/",
    flowLabel: "Pipeline",
    flow: ["Find businesses", "Research decision makers", "Draft outreach", "Your approval"],
  },
  {
    index: "07",
    title: "Sprint CRM AI",
    kicker: "AI-powered CRM",
    summary:
      "A CRM with AI lead discovery, automated email campaigns and analytics, so a sales team can find leads and follow up from one place.",
    points: [
      "Lead discovery finds prospects for a campaign instead of leaving the list to be built by hand.",
      "Automated email campaigns send follow-ups on a schedule.",
      "Analytics show how campaigns and leads are performing.",
    ],
    stack: ["React", "Supabase", "Cloudflare Pages"],
    live: "https://sprintcrm-ai.pages.dev/",
    flowLabel: "Pipeline",
    flow: ["Discover leads", "Run campaign", "Track results"],
  },
  {
    index: "08",
    title: "PopupGenix Website",
    kicker: "Marketing site for my software company",
    summary:
      "The public website of PopupGenix, covering web development, mobile apps and digital marketing for businesses.",
    points: [
      "Presents the company's services and portfolio in one responsive site.",
      "Built with React, TypeScript and Tailwind, with Supabase behind it.",
      "Deployed on Cloudflare Pages and updated by pushing to the repository.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "Supabase"],
    live: "https://popupgenix-website.pages.dev/",
  },
];

export const tools = [
  "Python", "TypeScript", "FastAPI", "Playwright", "Supabase", "Docker",
  "Next.js", "React", "PostgreSQL", "Ollama", "ffmpeg", "SQLite",
];

export const principles = [
  {
    title: "Guardrails before features",
    text: "Nightloom cannot post, upload or schedule on its own, and Lintel refuses private addresses before it makes a request. The limits come first.",
  },
  {
    title: "Models plan, code decides",
    text: "AI sits behind a typed boundary. Validation, deduplication and evidence stay in ordinary, testable code.",
  },
  {
    title: "Small and portable",
    text: "Workers, D1 and Pages keep each product small and quick to deploy. Secrets stay out of git.",
  },
  {
    title: "Checked before shipped",
    text: "Reviewer agents and automated checks catch problems before users do.",
  },
];

export const stack = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { group: "Backend & data", items: ["FastAPI", "Fastify", "PostgreSQL", "Supabase", "SQLite", "Prisma"] },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion"] },
  { group: "Automation & AI", items: ["Playwright", "Ollama", "ffmpeg", "LLM tool-calling", "pgvector"] },
  { group: "Delivery", items: ["Docker", "CI pipelines", "OWASP ZAP", "Allure"] },
];

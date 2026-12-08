// All portfolio content lives here, so updating the site means editing one file.

export const profile = {
  name: "Rajat Agrawal",
  email: "agrawal21rajat@gmail.com",
  location: "Indore, India",
  links: {
    github: "https://github.com/Agrawal-Rajat",
    linkedin: "https://www.linkedin.com/in/the-rajat-agrawal/",
    leetcode: "https://leetcode.com/u/emperorrajat/",
    codeshor: "https://codeshor.com",
  },
};

// Shown line by line in the hero console.
export const apiResponse = {
  name: "Rajat Agrawal",
  role: "Founder & CEO, Codeshor Technologies",
  studying: "B.Tech CSE, Medicaps University",
  focus: ["backend", "system design", "AI products"],
  based_in: "Indore, India",
  open_to: "backend & full-stack roles",
};

export const featured = {
  codeshorAi: {
    title: "Codeshor AI",
    kind: "Multi-tenant AI chatbot SaaS",
    summary:
      "Businesses paste one script tag and get an AI support assistant on their site. It answers from their own services, FAQs and pricing, captures leads, and hands everything to a dashboard.",
    points: [
      "Retrieval-based answers using OpenAI embeddings over each client's business data",
      "Separate admin and client dashboards for onboarding, conversation history and usage",
      "Node.js and Express APIs on MongoDB, with Redis holding chat sessions",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "OpenAI"],
    links: [
      { label: "Backend code", href: "https://github.com/Agrawal-Rajat/codeshor-ai-backend" },
      { label: "Admin dashboard", href: "https://codeshor-ai-admin-ui.vercel.app" },
    ],
  },
  neosource: {
    title: "NeoSource",
    kind: "Recruitment platform",
    summary:
      "A hiring platform where recruiters post jobs and manage candidates from one admin dashboard. I built the REST API, the MongoDB data model and the deployment, then tuned it with real usage data.",
    metrics: [
      { value: "120+", label: "users" },
      { value: "190+", label: "sessions tracked" },
      { value: "2.2s", label: "largest contentful paint" },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    links: [{ label: "Visit neosource.in", href: "https://neosource.in" }],
  },
};

// The shipped log. `live` = deployed site, otherwise a repo.
export const shipped = [
  { name: "Green Poly", what: "Brand site for a compostable packaging company", href: "https://greenpoly-website.vercel.app", live: true },
  { name: "Naman Kitchen", what: "Showroom site for a modular kitchen maker in Indore", href: "https://naman-kitchen.vercel.app", live: true },
  { name: "NHC Indocon 2026", what: "Website for a national conference", href: "https://nhc-indocon-2026.vercel.app", live: true },
  { name: "Aadi Jewels", what: "Storefront for a jewellery brand", href: "https://jewellery-site-steel.vercel.app", live: true },
  { name: "TechnoClubs", what: "Community platform for college tech clubs", href: "https://techno-club-website.vercel.app", live: true },
  { name: "MoonHack 2025", what: "Event site for a university hackathon", href: "https://moonhack-website.vercel.app", live: true },
  { name: "UTR Extractor", what: "Reads transaction IDs from payment screenshots with OCR", href: "https://utr-extractor-emperorrajats-projects.vercel.app", live: true },
  { name: "Smart Food Analyzer", what: "Analyses meals and nutrition from food input", href: "https://smart-food-analyzer-frontend.vercel.app", live: true },
  { name: "Mechntow", what: "Company website", href: "https://mechntow.vercel.app", live: true },
  { name: "Food Verse AI", what: "Multimodal food intelligence agent in Python", href: "https://github.com/Agrawal-Rajat/food-verse-ai", live: false },
  { name: "AQI Detection", what: "Real-time air quality, pollutants and 48-hour forecast", href: "https://github.com/Agrawal-Rajat/AQI-Detetction-App", live: false },
  { name: "Role-based auth", what: "Admin, manager and user access control in Node and MongoDB", href: "https://github.com/Agrawal-Rajat/role-based-authentication", live: false },
];

export const roles = [
  { org: "Codeshor Technologies", role: "Founder & CEO", note: "Web and AI studio building sites and products for businesses", href: "https://codeshor.com" },
  { org: "IEEE Student Branch, Medicaps", role: "President", note: "Running technical workshops, hackathons and developer events" },
  { org: "Software Developers Community", role: "Product Manager", note: "Coordinating student teams on community software projects" },
  { org: "Medicaps University", role: "B.Tech, Computer Science", note: "2023 to 2027, CGPA 9.25" },
  { org: "Supersourcing, Indore", role: "Intern", note: "Built an inventory management app in Angular" },
];

export const numbers = [
  { value: "360+", label: "LeetCode problems solved" },
  { value: "370+", label: "GitHub contributions" },
  { value: "34", label: "public repositories" },
  { value: "9.25", label: "CGPA" },
];

export const stack = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "Python", "C"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT auth", "Redis"] },
  { group: "Data", items: ["MongoDB", "MySQL", "Firebase"] },
  { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Material UI", "Angular"] },
  { group: "AI", items: ["OpenAI APIs", "Embeddings & retrieval", "Chat agents"] },
  { group: "Shipping", items: ["Git & GitHub", "Postman", "Vercel", "Render"] },
];

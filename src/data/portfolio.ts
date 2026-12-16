export interface Project {
  name: string;
  type: string;
  visual: "map" | "cash" | "api";
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    name: "Buddies",
    type: "Community platform · Live",
    visual: "map",
    description:
      "A social platform for dog owners, bringing together nearby connections, meetups, messaging, and lost-dog recognition in one experience.",
    tags: ["React", "TypeScript", "Next.js", "PostgreSQL", "Prisma", "Clerk"],
    links: [
      { label: "Live app", url: "https://dogbuddies.net" },
      { label: "Source", url: "https://github.com/Alendor22/Buddies_SPA" },
    ],
  },
  {
    name: "Quik Cash",
    type: "Finance product · Source",
    visual: "cash",
    description:
      "A full-stack finance product built as a separate client and Rails API, with a clear boundary between the user experience and server-side application logic.",
    tags: ["React", "Rails", "REST API", "PostgreSQL"],
    links: [
      { label: "Live app", url: "https://quik-cash-client-lend-co.vercel.app" },
      {
        label: "Client source",
        url: "https://github.com/Alendor22/quik-cash-client",
      },
      {
        label: "API source",
        url: "https://github.com/Alendor22/quik-cash-api",
      },
    ],
  },
  {
    name: "Levels",
    type: "Focus audio app · Live",
    visual: "api",
    description:
      "A mobile-first focus audio app with original binaural presets, browser-generated audio, guided narration, and session timers.",
    tags: ["JavaScript", "Web Audio", "Audio synthesis", "Vercel"],
    links: [
      { label: "Open Levels app", url: "https://levels-three.vercel.app/" },
      { label: "Source", url: "https://github.com/Alendor22/levels" },
    ],
  },
];

export const skillGroups = [
  {
    name: "Frontend",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "HTML & CSS",
      "Tailwind",
      "Bootstrap",
      "Materialize",
      "JSX",
    ],
  },
  {
    name: "Backend",
    tags: [
      "Ruby",
      "Sinatra",
      "Rails",
      "Node.js",
      "REST APIs",
      "JSON / JWT",
      "OAuth 2.0",
      "Prisma",
      "Clerk",
      "MCP servers",
      "AI/ML integration",
    ],
  },
  { name: "Data", tags: ["PostgreSQL", "SQL", "Neon", "Schema design"] },
  {
    name: "Delivery",
    tags: [
      "Git & GitHub",
      "Vercel",
      "Cloudflare R2",
      "Fly.io",
      "Neon",
      "Salesforce CRM",
      "CI workflows",
    ],
  },
];

export const experience = [
  {
    dates: "04/2021 – Present",
    organization: "LendCo · Newark, NJ",
    title: "Founder & Freelance Web Developer",
    description:
      "Plan, design, build, and launch client websites around business goals. Scope requirements, define deliverables, and prepare pricing for requested features.",
  },
  {
    dates: "02/2020 – 11/2020",
    organization: "Newly Destined Shelter LLC · Newark, NJ",
    title: "Director",
    description:
      "Led shelter operations for approximately 40 beds, supervised a staff of 8, and coordinated with state and county officials to resolve operational matters.",
  },
  {
    dates: "10/2012 – 06/2014",
    organization: "Tiffany & Company · Parsippany, NJ",
    title: "IT Helpdesk / Desktop Support Analyst",
    description:
      "Diagnosed and resolved 30+ employee technical-support requests per day, including complex issues handled remotely for nontechnical users.",
  },
  {
    dates: "09/2010 – 10/2012",
    organization: "Tiffany & Company · Parsippany, NJ",
    title: "Customer Service Representative / Employee Order Support",
    description:
      "Handled 250–500 return issues and inquiries weekly and recorded transactions in Salesforce CRM.",
  },
  {
    dates: "09/2007 – 09/2010",
    organization: "Tiffany & Company · Parsippany, NJ",
    title: "Transfer Processor / ATR–ATS Processor",
    description:
      "Coordinated and tracked 400–500 merchandise units per day across company locations using WMS/AS400, resolving inventory variances.",
  },
  {
    dates: "12/2019 – 05/2020",
    organization: "Flatiron School · New York, NY",
    title: "Full-Stack Software Engineering",
    description:
      "Completed a 500+ hour full-time program in software engineering and web development.",
  },
  {
    dates: "09/2007 – 12/2010",
    organization: "Essex County College · Newark, NJ",
    title: "Civil Engineering studies",
    description:
      "Completed 30 credits toward an Associate degree in Civil Engineering.",
  },
];

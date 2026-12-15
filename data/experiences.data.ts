import skills from "./skills.data"
import type { Experience } from "../types/general"

/**
 * By start date, newest first.
 * Dates come from GitHub activity / confirmed client work. Keep the text and
 * stack in line with the linked projects in projects.data.ts.
 */
const experiences: Experience[] = [
  {
    id: "exp-flowxtra",
    title: "Backend Developer",
    company: "Flowxtra",
    engagement: "Freelance",
    location: "Remote",
    period: "Mar 2025 – May 2025",
    stack: [
      skills.php.name,
      skills.laravel.name,
      skills.mysql.name,
      skills.nodejs.name,
    ],
    bullets: [
      "Integrated Google Meet, Zoom, Jitsi, Canva, Discord notifications, and Sentry monitoring into an AI recruitment platform.",
      "Wrote the API documentation used in the team's development workflow.",
    ],
    projectSlugs: ["flowxtra"],
  },
  {
    id: "exp-die-berater",
    title: "Backend Developer",
    company: "die Berater",
    engagement: "Freelance",
    location: "Remote",
    period: "Jun 2024 – Jul 2025",
    stack: [
      skills.php.name,
      skills.laravel.name,
      skills.filamentphp.name,
      skills.mysql.name,
      skills.firebase.name,
    ],
    bullets: [
      "Built the backend of a secure workplace app for onboarding, company updates, document access, and encrypted real-time messaging.",
      "Added push notifications and integrations for a product published on Google Play and the App Store.",
    ],
    projectSlugs: ["die-berater-workspace"],
  },
  {
    id: "exp-koooralive",
    title: "Full-Stack Developer",
    company: "Koooralive",
    engagement: "Freelance",
    location: "Remote",
    period: "Dec 2023 – Aug 2024",
    stack: [
      skills.php.name,
      skills.laravel.name,
      skills.filamentphp.name,
      skills.tailwindcss.name,
      skills.javascript.name,
    ],
    bullets: [
      "Built a football platform with live match listings and video streaming, managed from a Filament admin panel.",
    ],
  },
  {
    id: "exp-fity",
    title: "Full-Stack Developer",
    company: "Fity",
    engagement: "Freelance",
    location: "Remote",
    period: "Oct 2022 – Jan 2025",
    stack: [
      skills.php.name,
      skills.laravel.name,
      skills.filamentphp.name,
      skills.vuejs.name,
      skills.mysql.name,
      skills.tailwindcss.name,
    ],
    bullets: [
      "Built core backend services, including data processing and payment integrations, for a healthy-food platform live on the web, Google Play, and the App Store.",
      "Developed the restaurant management side: menus, orders, and related workflows.",
    ],
    projectSlugs: ["fity"],
  },
  {
    id: "exp-hunterwind",
    title: "Full-Stack Developer",
    company: "Hunterwind",
    engagement: "Freelance",
    location: "Remote",
    period: "Oct 2022 – Apr 2023",
    stack: [
      skills.php.name,
      skills.laravel.name,
      skills.filamentphp.name,
      skills.alpinejs.name,
      skills.tailwindcss.name,
      skills.nodejs.name,
      skills.expressjs.name,
    ],
    bullets: [
      "Built a Laravel platform that analyses Shopify stores for targeting and competitor research.",
      "Built a Node.js and Express API that collects ad library data for it.",
    ],
  },
  {
    id: "exp-freelance",
    title: "Freelance Full-Stack Developer",
    company: "Independent",
    location: "Remote / Marrakech",
    period: "2018 – Present",
    stack: [
      skills.laravel.name,
      skills.filamentphp.name,
      skills.vuejs.name,
      skills.nuxtjs.name,
      skills.vuetify.name,
      skills.nodejs.name,
      skills.typescript.name,
      skills.tailwindcss.name,
    ],
    bullets: [
      "Built Laravel and Filament platforms: an e-commerce store with a custom PC configurator, accommodation and guest check-in management, and travel requests with driver profiles and approvals.",
      "Built Vue and Nuxt front ends, including an invoicing and client-management app and an animated NFT landing page.",
      "Built the Agendaline admin dashboard in Vue, Vuetify, and Firebase, with meetings, user management, and phone and email login (2021).",
      "Owned end-to-end delivery: UI, APIs, integrations, and deployment.",
    ],
    projectSlugs: [
      "digitalmania",
      "checkinpro-web",
      "me-travel",
      "fatura",
      "argons",
    ],
  },
]

export default experiences

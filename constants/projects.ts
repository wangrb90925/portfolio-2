import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "emergent",
    title: "Emergent — AI Full Stack Application Builder",
    description:
      "AI-driven SaaS platform that turns natural language into production-ready web applications — frontend, backend, database, and deployment included.",
    longDescription:
      "Emergent is an AI-powered application builder that enables users to create full-stack web and mobile apps through natural language instructions. I designed the intelligent generation workflow that converts requirements into React/Next.js interfaces, backend services, PostgreSQL schemas, and automated deployment pipelines — complete with authentication, subscriptions, and a dashboard for managing generated projects.",
    category: "saas",
    featured: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "OpenAI",
      "LangChain",
      "Docker",
      "AWS",
      "Vercel",
    ],
    challenge:
      "Building production-ready SaaS applications requires coordinating frontend UI, backend APIs, database design, AI orchestration, and deployment — a process that typically takes weeks and deep full-stack expertise.",
    solution:
      "Architected an AI-assisted generation pipeline with OpenAI-powered coding agents and RAG, a Next.js builder interface, FastAPI/Node.js backend services for project lifecycle management, Supabase auth and subscriptions, reusable SaaS templates, and Docker-based CI/CD workflows deployed on AWS and Vercel.",
    results: [
      "End-to-end app generation from natural language prompts",
      "Integrated auth, billing, and project management in one platform",
      "Automated deployment pipelines for generated applications",
      "Reusable templates accelerating SaaS project scaffolding",
    ],
    liveUrl: "https://app.emergent.sh",
    image: "/projects/emergent/cover.png",
    images: [
      "/projects/emergent/cover.png",
      "/projects/emergent/features.png",
      "/projects/emergent/landing.png",
    ],
  },
  {
    slug: "easychat",
    title: "EasyChat — Appointment & CRM Platform",
    description:
      "SaaS platform for businesses to manage appointments, CRM, and customer conversations over WhatsApp — with booking, waitlists, reminders, and Stripe payments.",
    longDescription:
      "EasyChat is a full-stack SaaS product for service businesses that need to schedule appointments, track customers, and handle WhatsApp conversations from one dashboard. I built the web application for day-to-day operations — online booking, waitlist management, automated reminders, Stripe payment integration, and OpenAI-powered assistance — backed by a NestJS API and PostgreSQL database.",
    category: "saas",
    featured: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "PostgreSQL",
      "Stripe",
      "OpenAI",
      "WhatsApp",
    ],
    challenge:
      "Service businesses juggle appointment scheduling, customer follow-ups, and WhatsApp messages across disconnected tools — leading to missed bookings, manual reminders, and poor customer visibility.",
    solution:
      "Built a unified SaaS dashboard with online booking and waitlist flows, CRM for customer records, WhatsApp conversation management, Stripe payments, OpenAI integration for smarter support, and automated reminder workflows on a NestJS and PostgreSQL backend.",
    results: [
      "Single dashboard for scheduling, CRM, and WhatsApp messaging",
      "Online booking with waitlist and automated reminders",
      "Stripe payment integration for paid appointments",
      "OpenAI-powered assistance for customer conversations",
    ],
    liveUrl: "https://app.autoagendar.com/",
    image: "/projects/easychat/1.png",
    images: [
      "/projects/easychat/1.png",
      "/projects/easychat/2.png",
      "/projects/easychat/3.png",
    ],
  },
  {
    slug: "ai-seo-visibility",
    title: "AI Search Visibility & SEO Intelligence Platform",
    description:
      "AI-powered SEO and brand visibility platform that shows businesses how AI search engines see their website — with automated audits, AEO readiness scoring, and actionable recommendations.",
    longDescription:
      "An AI-driven SEO intelligence platform that helps companies monitor how their products and brands appear across AI search engines. I built the full-stack application combining technical SEO audits, Answer Engine Optimization (AEO) scoring, AI-powered recommendations, automated reporting, and data visualization — so teams can improve digital visibility in both traditional and AI-powered search.",
    category: "saas",
    featured: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Node.js",
      "OpenAI",
      "Tailwind CSS",
    ],
    challenge:
      "Businesses have no visibility into how AI search engines interpret and cite their content — traditional SEO tools don't measure AEO readiness or provide AI-specific optimization guidance.",
    solution:
      "Built a Next.js platform with URL-based site scanning, 50+ technical SEO signal analysis, AEO readiness scoring with confidence intervals, LLM-powered prioritized recommendations, and automated reporting dashboards backed by Python and Node.js services.",
    results: [
      "SEO + AEO readiness score delivered in under 60 seconds",
      "50+ on-page checks including meta tags, schema, and crawlability",
      "AI-powered recommendations prioritized by impact",
      "Automated reporting and data visualization for brand visibility",
    ],
    image: "/projects/ai-seo-visibility/1.png",
    images: [
      "/projects/ai-seo-visibility/1.png",
      "/projects/ai-seo-visibility/2.png",
    ],
  },
  {
    slug: "fashion-ecommerce",
    title: "Magda Butrym — Premium Fashion E-Commerce",
    description:
      "Premium fashion e-commerce platform with elegant product presentation, a smooth shopping experience, and robust backend support for orders and promotions.",
    longDescription:
      "A high-end fashion e-commerce platform built for a luxury brand, emphasizing editorial-style product storytelling and a refined shopping flow. I contributed as IT support across the stack — maintaining the React storefront, supporting Python backend services for order management and promotional campaigns, and ensuring reliable day-to-day operations for a global customer base.",
    category: "e-commerce",
    featured: true,
    technologies: ["React", "JavaScript", "Python"],
    challenge:
      "Luxury fashion brands need e-commerce experiences that match the quality of their in-store presence — immersive product presentation, frictionless checkout, and dependable backend systems for orders, inventory, and promotions.",
    solution:
      "Supported and enhanced a premium React storefront with editorial hero layouts and elegant product galleries, integrated shopping cart and boutique flows, and maintained Python backend services handling order processing, promotions, and regional currency support.",
    results: [
      "Editorial product presentation aligned with luxury brand identity",
      "Smooth end-to-end shopping experience from browse to checkout",
      "Reliable backend support for orders and promotional campaigns",
      "Multi-region storefront with boutique and assistance flows",
    ],
    image: "/projects/fashion-ecommerce/1.png",
    images: [
      "/projects/fashion-ecommerce/1.png",
      "/projects/fashion-ecommerce/2.png",
    ],
  },
  {
    slug: "altru",
    title: "AltruAI — Nonprofit Annual Report Builder",
    description:
      "AI-powered SaaS platform that helps nonprofits create and publish professional annual impact reports 10x faster with prompt-guided setup and a drag-and-drop editor.",
    longDescription:
      "AltruAI is an AI-enhanced annual report builder designed for nonprofit organizations. I built the platform to replace months of graphic design work with a seamless editor — guiding users through prompt-based setup so AI can draft content, applying brand guides with logos and colors, and publishing interactive digital reports or PDF exports in one click.",
    category: "saas",
    featured: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "OpenAI",
      "Node.js",
      "PostgreSQL",
    ],
    challenge:
      "Nonprofits need polished annual impact reports to communicate results to donors, but professional design tools require months of training and hiring designers is often beyond their budget.",
    solution:
      "Built a Next.js SaaS application with AI-guided report setup, a drag-and-drop editor with nonprofit-specific templates and modules, customizable brand theming, impact visualizations with charts and maps, and one-click publishing to interactive web or PDF formats.",
    results: [
      "AI-assisted first draft generation in minutes via prompt-guided setup",
      "Professional annual report design without graphic design experience",
      "Dual publish workflow — interactive digital reports and PDF export",
      "Nonprofit-specific templates for donor impact and event recaps",
    ],
    liveUrl: "https://altru.ai/",
    image: "/projects/altru/cover.png",
    images: ["/projects/altru/cover.png"],
  },
  {
    slug: "infinity-constellation",
    title: "Infinity Constellation — AI Venture Studio",
    description:
      "Corporate website for an AI-native venture studio that builds category-defining professional services companies — showcasing portfolio, founders program, and company pillars.",
    longDescription:
      "Infinity Constellation is reinventing how AI-native businesses are built across professional services. I developed the marketing platform that communicates their build-not-buy philosophy, shared intelligence model, and portfolio of companies — with sections for founders, culture, openings, podcast content, and investor news.",
    category: "web-app",
    featured: true,
    technologies: [
      "Webflow",
      "JavaScript",
      "CSS",
      "CMS",
      "Responsive Design",
    ],
    challenge:
      "A bold venture studio needed a premium digital presence that conveys ambition, clarity, and credibility — while supporting frequent content updates across portfolio companies, news, and recruiting.",
    solution:
      "Designed and built a polished Webflow site with structured navigation, animated hero sections, portfolio company showcases, team and board profiles, testimonial blocks, and CMS-driven blog and podcast content — optimized for performance and mobile responsiveness.",
    results: [
      "Premium brand presence for a $17M-funded AI venture studio",
      "CMS-driven content for portfolio, news, and job openings",
      "Responsive design with immersive visual storytelling",
      "Integrated founder application and contact flows",
    ],
    liveUrl: "https://www.infinityconstellation.com/",
    image: "/projects/infinity-constellation/cover.png",
    images: ["/projects/infinity-constellation/cover.png"],
  },
  {
    slug: "mygreenlab",
    title: "My Green Lab — Sustainable Science Platform",
    description:
      "Global nonprofit platform accelerating sustainability in scientific research — certifications, educational programs, resources, and community engagement for labs worldwide.",
    longDescription:
      "My Green Lab sets the global benchmark for lab sustainability with trusted certifications used in over 50 countries. I contributed to the web platform that supports certification programs, ACT Ecolabel resources, educational content, case studies, events, and community tools — helping research organizations reduce waste, conserve energy, and cut carbon emissions.",
    category: "web-app",
    featured: true,
    technologies: [
      "WordPress",
      "PHP",
      "JavaScript",
      "CSS",
      "CMS",
      "SEO",
    ],
    challenge:
      "A global sustainability nonprofit needed a scalable website to deliver certification programs, educational resources, and community content to labs across 50+ countries — while remaining accessible and easy for non-technical staff to update.",
    solution:
      "Built and maintained a WordPress platform with structured content types for programs, resources, case studies, and blog articles — optimized for SEO, accessibility, and multilingual reach with newsletter integration and donation flows.",
    results: [
      "Platform supporting certifications in 50+ countries worldwide",
      "Structured content for programs, resources, and case studies",
      "Community engagement through blog, events, and newsletter",
      "SEO-optimized pages for global sustainable science outreach",
    ],
    liveUrl: "https://mygreenlab.org/",
    image: "/projects/mygreenlab/cover.png",
    images: ["/projects/mygreenlab/cover.png"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };

  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

export const categoryLabels: Record<Project["category"], string> = {
  "web-app": "Web Application",
  "e-commerce": "E-Commerce",
  saas: "SaaS Platform",
  "design-system": "Design System",
  mobile: "Mobile",
};

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "web-app", label: "Web App" },
  { id: "saas", label: "SaaS" },
  { id: "e-commerce", label: "E-Commerce" },
  { id: "design-system", label: "Design System" },
  { id: "mobile", label: "Mobile" },
] as const;

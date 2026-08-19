import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "ai-automation",
    title: "AI & Automation",
    description:
      "AI-powered applications and workflow automation using OpenAI, custom agents, and n8n — integrated into your existing systems.",
    features: [
      "OpenAI & LLM integrations",
      "Custom AI agents",
      "n8n workflow automation",
      "Backend automation pipelines",
      "Intelligent data processing",
    ],
    icon: "Plug",
  },
  {
    id: "full-stack",
    title: "Full-Stack Development",
    description:
      "End-to-end web applications from database to deployment. SaaS platforms, dashboards, and production-ready products.",
    features: [
      "Next.js & React applications",
      "FastAPI & Node.js backends",
      "Database design & optimization",
      "Authentication & authorization",
      "Deployment & CI/CD setup",
    ],
    icon: "Layers",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Mobile-first, responsive interfaces with modern UI/UX. Fast, accessible, and polished across every device.",
    features: [
      "Mobile-responsive design",
      "TypeScript & Tailwind CSS",
      "Performance optimization",
      "Modern UI/UX implementation",
      "Component-based architecture",
    ],
    icon: "Monitor",
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "Scalable APIs and server-side systems with Node.js, Python, and FastAPI — built for reliability and growth.",
    features: [
      "REST API development",
      "PostgreSQL & MongoDB",
      "Supabase integrations",
      "Third-party API connections",
      "Caching & optimization",
    ],
    icon: "Server",
  },
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Connect your product to the services your business depends on — payments, CRM, AI providers, and custom APIs.",
    features: [
      "OpenAI & AI provider APIs",
      "Payment gateway integration",
      "CRM & marketing tools",
      "Webhook architecture",
      "OAuth & SSO",
    ],
    icon: "Plug",
  },
  {
    id: "mobile",
    title: "Mobile-First Web",
    description:
      "Web applications optimized for mobile from the ground up — responsive layouts, touch-friendly UI, and app-like experiences.",
    features: [
      "Mobile-first architecture",
      "Cross-device responsiveness",
      "Touch-optimized interactions",
      "Progressive enhancement",
      "Performance on mobile networks",
    ],
    icon: "Smartphone",
  },
];

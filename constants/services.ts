import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "full-stack",
    title: "Full-Stack Development",
    description:
      "End-to-end web applications and SaaS features — React on the client, Node.js and Express on the server.",
    features: [
      "React, TypeScript, and JavaScript",
      "Node.js and Express.js services",
      "REST APIs and integrations",
      "Reusable frontend modules",
      "Agile delivery with code review",
    ],
    icon: "Layers",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Responsive interfaces with reusable components, forms, and data-driven UI.",
    features: [
      "React component architecture",
      "TypeScript and JavaScript",
      "HTML5, CSS3, and SCSS",
      "Responsive layouts",
      "Forms and application state",
    ],
    icon: "Monitor",
  },
  {
    id: "backend",
    title: "Backend & REST APIs",
    description:
      "Server-side services with business logic, validation, and third-party integrations.",
    features: [
      "Node.js and Express.js",
      "REST API design",
      "API integration",
      "PHP where the stack needs it",
      "Swagger and Postman workflows",
    ],
    icon: "Server",
  },
  {
    id: "database",
    title: "Database Work",
    description:
      "Application data on PostgreSQL and MySQL — queries, CRUD, and performance troubleshooting.",
    features: [
      "PostgreSQL and MySQL",
      "SQL and query work",
      "Database design",
      "CRUD operations",
      "Basic query optimization",
    ],
    icon: "Plug",
  },
  {
    id: "wordpress",
    title: "WordPress",
    description:
      "Theme customization, responsive pages, and basic PHP or plugin changes.",
    features: [
      "Theme customization",
      "Responsive page development",
      "PHP theme and plugin work",
      "Content-driven websites",
      "Small feature additions",
    ],
    icon: "Palette",
  },
  {
    id: "shopify",
    title: "Shopify & eCommerce",
    description:
      "Storefront and theme changes with Shopify Liquid, JavaScript, and responsive layouts.",
    features: [
      "Shopify Liquid",
      "Theme and storefront updates",
      "Responsive product pages",
      "JavaScript storefront changes",
      "Small eCommerce features",
    ],
    icon: "Smartphone",
  },
];

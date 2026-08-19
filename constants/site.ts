import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Jared Serrano",
  fullName: "Jared Raí Serrano Navarro",
  title: "Jared Serrano — Full Stack Developer",
  description:
    "Full Stack Developer in Puebla, Mexico. I build web applications with React, TypeScript, Node.js, and Express — plus PostgreSQL, MySQL, WordPress, and Shopify.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",
  email: "jared.serrano.dev@gmail.com",
  location: "Puebla, Mexico",
  tagline: "Full Stack Developer · React, TypeScript & Node.js",
  hero: {
    greeting: "Hello! I'm",
    name: "Jared Serrano",
    eyebrow: "Full Stack Developer",
    headline: "I build reliable web applications that teams can ship and maintain",
    subheadline:
      "Responsive React interfaces, Express REST APIs, and PostgreSQL or MySQL data layers — with WordPress and Shopify when a product needs a CMS or storefront.",
    roles: [
      "React & TypeScript",
      "Node.js & Express",
      "WordPress & Shopify",
    ],
    highlights: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "MySQL",
      "WordPress",
      "Shopify",
    ],
  },
  social: {},
  stats: [
    { label: "Years Experience", value: "4" },
    { label: "Teams", value: "4" },
    { label: "Languages", value: "ES / EN" },
  ],
};

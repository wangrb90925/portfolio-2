import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Wang Louin",
  title: "Wang Louin — Senior Full Stack Developer",
  description:
    "Senior Full Stack Developer specializing in AI applications, automation systems, web platforms, and mobile-first solutions. React, Next.js, OpenAI, n8n, and cloud deployment.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",
  email: "wanglouinrb90925@gmail.com",
  location: "Dalian, China",
  tagline: "Senior Full Stack Developer · AI & Automation",
  hero: {
    eyebrow: "Senior Full Stack Developer",
    headline: "I build scalable AI-powered products and automation systems that perform",
    subheadline:
      "From OpenAI integrations and n8n workflows to full stack web apps and cloud deployment — clean architecture, fast delivery, and reliable long-term solutions.",
  },
  social: {
    github: "https://github.com/wangrb90925",
  },
  stats: [
    { label: "Years Experience", value: "15+" },
    { label: "Projects Delivered", value: "35+" },
    { label: "Client Satisfaction", value: "100%" },
  ],
};

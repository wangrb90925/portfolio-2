export type ProjectCategory =
  | "web-app"
  | "e-commerce"
  | "saas"
  | "design-system"
  | "mobile";

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  featured: boolean;
  technologies: string[];
  challenge: string;
  solution: string;
  results: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  images: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  current?: boolean;
  location?: string;
  url?: string;
  technologies?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  fullName: string;
  title: string;
  description: string;
  url: string;
  email: string;
  location: string;
  tagline: string;
  hero: {
    greeting: string;
    name: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    roles: string[];
    highlights: string[];
  };
  social: {
    github?: string;
  };
  stats: {
    label: string;
    value: string;
  }[];
}

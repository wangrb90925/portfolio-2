import type { TechName } from "@/components/shared/tech-icon";

export type ThemeAwareColor = {
  type: "theme";
};

export type FixedBrandColor = {
  type: "fixed";
  color: string;
  darkColor?: string;
  glow: string;
  darkGlow?: string;
};

export type NativeBrandColor = {
  type: "native";
};

export type TechBrandColor = ThemeAwareColor | FixedBrandColor | NativeBrandColor;

export interface TechBrand {
  color: TechBrandColor;
}

export const techBrands: Record<TechName, TechBrand> = {
  React: {
    color: { type: "fixed", color: "#61DAFB", glow: "rgba(97, 218, 251, 0.45)" },
  },
  "Next.js": {
    color: { type: "theme" },
  },
  TypeScript: {
    color: { type: "fixed", color: "#3178C6", glow: "rgba(49, 120, 198, 0.45)" },
  },
  "Node.js": {
    color: { type: "fixed", color: "#339933", glow: "rgba(51, 153, 51, 0.45)" },
  },
  Python: {
    color: { type: "fixed", color: "#3776AB", glow: "rgba(55, 118, 171, 0.45)" },
  },
  FastAPI: {
    color: { type: "fixed", color: "#009688", glow: "rgba(0, 150, 136, 0.45)" },
  },
  PostgreSQL: {
    color: { type: "fixed", color: "#336791", glow: "rgba(51, 103, 145, 0.45)" },
  },
  MongoDB: {
    color: { type: "fixed", color: "#47A248", glow: "rgba(71, 162, 72, 0.45)" },
  },
  Supabase: {
    color: { type: "fixed", color: "#3ECF8E", glow: "rgba(62, 207, 142, 0.45)" },
  },
  OpenAI: {
    color: { type: "fixed", color: "#10A37F", glow: "rgba(16, 163, 127, 0.45)" },
  },
  n8n: {
    color: { type: "fixed", color: "#EA4B71", glow: "rgba(234, 75, 113, 0.45)" },
  },
  "Tailwind CSS": {
    color: { type: "fixed", color: "#06B6D4", glow: "rgba(6, 182, 212, 0.45)" },
  },
  Docker: {
    color: { type: "fixed", color: "#2496ED", glow: "rgba(36, 150, 237, 0.45)" },
  },
  AWS: {
    color: { type: "fixed", color: "#FF9900", glow: "rgba(255, 153, 0, 0.45)" },
  },
  DigitalOcean: {
    color: { type: "fixed", color: "#0080FF", glow: "rgba(0, 128, 255, 0.45)" },
  },
  Vercel: {
    color: { type: "theme" },
  },
  Express: {
    color: { type: "theme" },
  },
};

export function getTechBrand(name: string): TechBrand | undefined {
  return techBrands[name as TechName];
}

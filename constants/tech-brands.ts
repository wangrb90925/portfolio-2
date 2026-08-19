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
  TypeScript: {
    color: { type: "fixed", color: "#3178C6", glow: "rgba(49, 120, 198, 0.45)" },
  },
  JavaScript: {
    color: { type: "fixed", color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.45)" },
  },
  "Node.js": {
    color: { type: "fixed", color: "#339933", glow: "rgba(51, 153, 51, 0.45)" },
  },
  Express: {
    color: { type: "theme" },
  },
  PostgreSQL: {
    color: { type: "fixed", color: "#336791", glow: "rgba(51, 103, 145, 0.45)" },
  },
  MySQL: {
    color: { type: "fixed", color: "#4479A1", glow: "rgba(68, 121, 161, 0.45)" },
  },
  PHP: {
    color: { type: "fixed", color: "#777BB4", glow: "rgba(119, 123, 180, 0.45)" },
  },
  WordPress: {
    color: { type: "fixed", color: "#21759B", glow: "rgba(33, 117, 155, 0.45)" },
  },
  Shopify: {
    color: { type: "fixed", color: "#96BF48", glow: "rgba(150, 191, 72, 0.45)" },
  },
  Docker: {
    color: { type: "fixed", color: "#2496ED", glow: "rgba(36, 150, 237, 0.45)" },
  },
  Git: {
    color: { type: "fixed", color: "#F05032", glow: "rgba(240, 80, 50, 0.45)" },
  },
};

export function getTechBrand(name: string): TechBrand | undefined {
  return techBrands[name as TechName];
}

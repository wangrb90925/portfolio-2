import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiDigitalocean,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { getTechBrand } from "@/constants/tech-brands";
import { cn } from "@/lib/utils";

const techIcons = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  OpenAI: RiOpenaiFill,
  n8n: SiN8N,
  "Tailwind CSS": SiTailwindcss,
  Docker: SiDocker,
  AWS: FaAws,
  DigitalOcean: SiDigitalocean,
  Vercel: SiVercel,
  Express: SiExpress,
} satisfies Record<string, IconType>;

export type TechName = keyof typeof techIcons;

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className }: TechIconProps) {
  const Icon = techIcons[name as TechName];
  if (!Icon) return null;

  const brand = getTechBrand(name);
  const color = brand?.color;

  if (!color || color.type === "native") {
    return <Icon className={cn("size-6", className)} aria-hidden />;
  }

  if (color.type === "theme") {
    return (
      <Icon className={cn("size-6 text-foreground", className)} aria-hidden />
    );
  }

  return (
    <Icon
      className={cn("size-6 tech-brand-icon", className)}
      style={
        {
          "--tech-color": color.color,
          "--tech-color-dark": color.darkColor ?? color.color,
        } as React.CSSProperties
      }
      aria-hidden
    />
  );
}

export function isTechName(name: string): name is TechName {
  return name in techIcons;
}

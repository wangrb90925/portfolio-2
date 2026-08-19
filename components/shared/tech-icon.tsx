import type { IconType } from "react-icons";
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiShopify,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";
import { getTechBrand } from "@/constants/tech-brands";
import { cn } from "@/lib/utils";

const techIcons = {
  React: SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  PHP: SiPhp,
  WordPress: SiWordpress,
  Shopify: SiShopify,
  Docker: SiDocker,
  Git: SiGit,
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

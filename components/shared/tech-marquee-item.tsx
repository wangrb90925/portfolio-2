"use client";

import { memo } from "react";
import { getTechBrand } from "@/constants/tech-brands";
import { TechIcon, isTechName } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";

interface TechMarqueeItemProps {
  name: string;
  onHoverChange?: (hovered: boolean) => void;
}

function getGlowVars(name: string): React.CSSProperties {
  const brand = getTechBrand(name);
  const color = brand?.color;

  if (color?.type === "fixed") {
    return {
      "--tech-glow": color.glow,
      "--tech-glow-dark": color.darkGlow ?? color.glow,
    } as React.CSSProperties;
  }

  return {
    "--tech-glow": "oklch(from var(--foreground) l c h / 0.2)",
    "--tech-glow-dark": "oklch(from var(--foreground) l c h / 0.2)",
  } as React.CSSProperties;
}

export const TechMarqueeItem = memo(function TechMarqueeItem({
  name,
  onHoverChange,
}: TechMarqueeItemProps) {
  if (!isTechName(name)) return null;

  return (
    <div
      className="group relative flex shrink-0 flex-col items-center pb-6"
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
    >
      <div
        className={cn(
          "flex size-12 items-center justify-center rounded-xl border border-border/70 bg-card/80 backdrop-blur-sm",
          "transition-[transform,border-color] duration-300 ease-out will-change-transform",
          "group-hover:-translate-y-1 group-hover:scale-[1.15] group-hover:border-border",
        )}
        style={getGlowVars(name)}
      >
        <div className="tech-marquee-glow flex size-full items-center justify-center rounded-[inherit]">
          <TechIcon name={name} />
        </div>
      </div>

      <span
        className={cn(
          "pointer-events-none absolute bottom-0 whitespace-nowrap font-mono text-[10px] tracking-wide text-muted-foreground",
          "translate-y-1 opacity-0 transition-[opacity,transform] duration-300 ease-out",
          "group-hover:translate-y-0 group-hover:opacity-100",
        )}
      >
        {name}
      </span>
    </div>
  );
});

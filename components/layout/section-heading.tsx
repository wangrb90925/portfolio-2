"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { MountIn } from "@/components/shared/mount-in";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  index?: string;
  immediate?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index,
  immediate = false,
}: SectionHeadingProps) {
  const Wrapper = immediate ? MountIn : FadeIn;

  return (
    <Wrapper
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
      )}
    >
      {(eyebrow || index) && (
        <div
          className={`mb-4 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
        >
          {index && (
            <span className="font-mono text-xs text-brand">{index}</span>
          )}
          {eyebrow && (
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
          )}
        </div>
      )}
      <h2
        className={cn(
          "text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]",
          align === "left" && "brand-underline",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </Wrapper>
  );
}

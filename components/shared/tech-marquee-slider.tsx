"use client";

import { useCallback, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { techStack } from "@/constants/skills";
import { TechMarqueeItem } from "@/components/shared/tech-marquee-item";
import { cn } from "@/lib/utils";

const MARQUEE_DURATION = 45;

interface TechMarqueeSliderProps {
  className?: string;
  /** When true, omits the Framer Motion entrance wrapper (e.g. nested inside another animated section). */
  disableEntrance?: boolean;
}

export function TechMarqueeSlider({
  className,
  disableEntrance = false,
}: TechMarqueeSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  const items = useMemo(() => [...techStack, ...techStack], []);

  const handleHoverChange = useCallback((hovered: boolean) => {
    setHoverCount((count) => Math.max(0, count + (hovered ? 1 : -1)));
  }, []);

  const isPaused = paused || hoverCount > 0 || prefersReducedMotion;

  const track = (
    <div
      className={cn(
        "relative overflow-hidden border-y border-border bg-surface/60 py-5",
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setHoverCount(0);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-background to-transparent sm:w-24"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-background to-transparent sm:w-24"
      />

      <div
        className={cn(
          "flex w-max items-center gap-5 px-4 sm:gap-6 sm:px-6",
          !prefersReducedMotion && "animate-marquee",
        )}
        style={{
          animationDuration: `${MARQUEE_DURATION}s`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {items.map((tech, index) => (
          <TechMarqueeItem
            key={`${tech}-${index}`}
            name={tech}
            onHoverChange={handleHoverChange}
          />
        ))}
      </div>
    </div>
  );

  if (disableEntrance || prefersReducedMotion) {
    return track;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 96 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.85,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="will-change-transform"
    >
      {track}
    </motion.div>
  );
}

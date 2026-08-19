"use client";

import { animate } from "animejs";
import { useEffect, useRef } from "react";
import { reduceMotionQuery } from "@/lib/anime/easing";
import { cn } from "@/lib/utils";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  value,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const format = (n: number) => `${prefix}${Math.round(n)}${suffix}`;
    const reduce = window.matchMedia(reduceMotionQuery).matches;

    if (reduce) {
      el.textContent = format(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;

        const proxy = { n: 0 };
        animate(proxy, {
          n: value,
          duration: 1600,
          ease: "outExpo",
          onRender: () => {
            el.textContent = format(proxy.n);
          },
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefix, suffix, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}0{suffix}
    </span>
  );
}

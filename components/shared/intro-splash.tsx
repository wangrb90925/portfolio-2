"use client";

import { animate, createScope } from "animejs";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/constants/site";
import { reduceMotionQuery, siteEase } from "@/lib/anime/easing";

export function IntroSplash() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const initials = siteConfig.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia(reduceMotionQuery).matches;
    if (reduce) {
      const timeout = window.setTimeout(() => setDone(true), 350);
      return () => window.clearTimeout(timeout);
    }

    const letters = el.querySelectorAll<HTMLElement>(".intro-letter");
    const scope = createScope({ root }).add(() => {
      letters.forEach((letter, index) => {
        animate(letter, {
          opacity: { from: 0, to: 1 },
          translateX: { from: index === 0 ? -120 : 120, to: 0 },
          duration: 900,
          ease: siteEase,
        });
      });

      animate(el, {
        opacity: { from: 1, to: 0 },
        duration: 480,
        delay: 1700,
        ease: "inQuad",
        onComplete: () => setDone(true),
      });
    });

    return () => scope.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      className="intro-splash fixed inset-0 z-100 flex items-center justify-center overflow-hidden bg-background px-4"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div aria-hidden className="signal-scanlines pointer-events-none absolute inset-0" />
      <div
        className="relative flex items-center"
        style={{ gap: "clamp(24px, 8vw, 48px)" }}
      >
        {initials.split("").map((letter) => (
          <span
            key={letter}
            className="intro-letter block font-sans text-[clamp(4.5rem,16vw,6.5rem)] leading-none font-semibold tracking-tight text-brand"
            style={{
              textShadow: "0 0 40px oklch(from var(--brand) l c h / 0.35)",
            }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}

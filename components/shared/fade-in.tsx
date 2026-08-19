"use client";

import { animate, createScope, type AnimationParams } from "animejs";
import { createElement, useEffect, useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";
import { revealDefaults } from "@/lib/anime/constants";
import { reduceMotionQuery, siteEase } from "@/lib/anime/easing";
import { scrollReveal } from "@/lib/anime/scroll-reveal";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number | false;
  blur?: number | false;
  margin?: number;
  as?: ElementType;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = revealDefaults.duration,
  y = revealDefaults.y,
  scale = revealDefaults.scale,
  blur = revealDefaults.blur,
  margin = revealDefaults.margin,
  as: Tag = "div",
}: FadeInProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: reduceMotionQuery },
    }).add((self) => {
      const instant = self?.matches.reduceMotion ?? false;
      const params: AnimationParams = {
        opacity: { from: 0, to: 1 },
        translateY: { from: y, to: 0 },
        duration: instant ? 0 : duration * 1000,
        delay: instant ? 0 : delay * 1000,
        ease: siteEase,
        autoplay: scrollReveal({ target: el, margin }),
        ...(scale !== false ? { scale: { from: scale, to: 1 } } : {}),
        ...(blur !== false && blur > 0
          ? { filter: { from: `blur(${blur}px)`, to: "blur(0px)" } }
          : {}),
      };

      animate(el, params);
    });

    return () => scope.revert();
  }, [blur, delay, duration, margin, scale, y]);

  // Host ref is only read in the effect above; Tag is an intrinsic element.
  // eslint-disable-next-line react-hooks/refs
  return createElement(Tag, { ref: root, className: cn(className) }, children);
}

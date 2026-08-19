"use client";

import { useEffect, useState } from "react";
import { reduceMotionQuery } from "@/lib/anime/easing";
import { cn } from "@/lib/utils";

interface RotatingTextProps {
  items: string[];
  className?: string;
}

export function RotatingText({ items, className }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (items.length < 2) return;
    if (window.matchMedia(reduceMotionQuery).matches) return;

    let timeout = 0;
    const id = window.setInterval(() => {
      setVisible(false);
      timeout = window.setTimeout(() => {
        setIndex((current) => (current + 1) % items.length);
        setVisible(true);
      }, 280);
    }, 2800);

    return () => {
      window.clearInterval(id);
      window.clearTimeout(timeout);
    };
  }, [items.length]);

  return (
    <span
      className={cn(
        "inline-block transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        className,
      )}
    >
      {items[index]}
    </span>
  );
}

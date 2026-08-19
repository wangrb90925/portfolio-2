"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "expertise", label: "expertise" },
  { id: "work", label: "work" },
  { id: "experience", label: "experience" },
  { id: "about", label: "about" },
  { id: "contact", label: "contact" },
];

export function SectionNav() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col gap-3">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-label={label}
              aria-current={active === id ? "true" : undefined}
              className="group flex items-center justify-end gap-3"
            >
              <span
                className={cn(
                  "pointer-events-none font-mono text-[11px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100",
                  active === id && "text-brand opacity-100",
                )}
              >
                {"//"} {label}
              </span>
              <span
                className={cn(
                  "block size-1.5 rounded-full bg-muted-foreground/40 transition-all duration-300",
                  active === id && "scale-150 bg-brand",
                  "group-hover:bg-foreground/60",
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

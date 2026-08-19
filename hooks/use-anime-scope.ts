"use client";

import { createScope, type Scope, type ScopeConstructorCallback } from "animejs";
import { useEffect, useRef, type RefObject } from "react";
import { reduceMotionQuery } from "@/lib/anime/easing";

export function useAnimeScope<T extends HTMLElement>(
  setup: ScopeConstructorCallback,
  deps: unknown[] = [],
): RefObject<T | null> {
  const root = useRef<T>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    if (!root.current) return;

    scopeRef.current = createScope({
      root,
      mediaQueries: { reduceMotion: reduceMotionQuery },
    }).add(setup);

    return () => {
      scopeRef.current?.revert();
      scopeRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return root;
}

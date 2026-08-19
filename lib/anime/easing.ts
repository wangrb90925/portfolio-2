import { cubicBezier } from "animejs";

/** Matches the site motion curve previously used with Framer Motion. */
export const siteEase = cubicBezier(0.21, 0.47, 0.32, 0.98);

export const reduceMotionQuery = "(prefers-reduced-motion: reduce)";

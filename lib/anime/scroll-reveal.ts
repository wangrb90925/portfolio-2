import { onScroll } from "animejs";

interface ScrollRevealOptions {
  target: Element;
  margin?: number;
}

export function scrollReveal({ target, margin = 80 }: ScrollRevealOptions) {
  return onScroll({
    target,
    enter: `bottom top+=${margin}`,
    repeat: false,
  });
}

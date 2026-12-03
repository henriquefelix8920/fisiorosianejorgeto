import { useEffect, useRef, type ReactNode } from "react";

type BlurTextProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  ariaLabel?: string;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function BlurText({ children, id, className, ariaLabel }: BlurTextProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const idleWindow = window as IdleWindow;

    // Keep the headline visible and avoid loading animation code on mobile or
    // when the visitor has requested reduced motion.
    if (
      !heading ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 767px)").matches
    ) {
      return;
    }

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let cleanup: (() => void) | undefined;

    const animateHeading = async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("gsap/SplitText"),
        ]);

        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger, SplitText);

        const split = new SplitText(heading, {
          type: "words",
          wordsClass: "blur-text-word",
   ¶»§q«^
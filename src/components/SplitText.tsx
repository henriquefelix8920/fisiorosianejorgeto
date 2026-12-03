import { useEffect, useRef, type ReactNode } from "react";

type HeadingTag = "h2" | "h3";
type SplitTextProps = {
  as: HeadingTag;
  children: ReactNode;
  id?: string;
  className?: string;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function SplitText({ as: Tag, children, id, className }: SplitTextProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = titleRef.current;
    const idleWindow = window as IdleWindow;

    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 767px)").matches
    ) {
      return;
    }

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let cleanup: (() => void) | undefined;

    const animateTitle = async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }, { SplitText: GsapSplitText }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("gsap/SplitText"),
        ]);

        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger, GsapSplitText);

        const split = new GsapSplitText(element, {
          type: "words",
          wordsClass: "split-text-word",
          reduceWhiteSpace: false,
        });

        const entrance = gsap.fromTo(
    ¶»§q«^
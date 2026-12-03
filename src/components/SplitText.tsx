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
          split.words,
          { autoAlpha: 0, y: 26, filter: "blur(7px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.78,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "willChange",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
              fastScrollEnd: true,
            },
          },
        );

        cleanup = () => {
          entrance.scrollTrigger?.kill();
          entrance.kill();
          split.revert();
        };
        if (cancelled) cleanup();
      } catch {
        // Headings remain readable when animation modules are unavailable.
      }
    };

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(() => void animateTitle(), { timeout: 2400 });
    } else {
      timeoutId = window.setTimeout(() => void animateTitle(), 1200);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup?.();
    };
  }, []);

  return <Tag ref={titleRef} id={id} className={className}>{children}</Tag>;
}

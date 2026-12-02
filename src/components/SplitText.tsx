import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GsapSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GsapSplitText);

type HeadingTag = "h2" | "h3";
type SplitTextProps = {
  as: HeadingTag;
  children: ReactNode;
  id?: string;
  className?: string;
};

export function SplitText({ as: Tag, children, id, className }: SplitTextProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const element = titleRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

    return () => {
      entrance.scrollTrigger?.kill();
      entrance.kill();
      split.revert();
    };
  }, []);

  return <Tag ref={titleRef} id={id} className={className}>{children}</Tag>;
}

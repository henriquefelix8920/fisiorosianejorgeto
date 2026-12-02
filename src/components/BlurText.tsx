import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GsapSplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, GsapSplitText);

type BlurTextProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  ariaLabel?: string;
};

export function BlurText({ children, id, className, ariaLabel }: BlurTextProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = new GsapSplitText(heading, {
      type: "words",
      wordsClass: "blur-text-word",
      smartWrap: true,
      reduceWhiteSpace: false,
    });

    if (!split.words.length) {
      split.revert();
      return;
    }

    const launchPoints = [
      { x: -72, y: -34, rotation: -11 },
      { x: 64, y: -48, rotation: 10 },
      { x: -56, y: 52, rotation: 8 },
      { x: 60, y: 48, rotation: -9 },
      { x: 0, y: -72, rotation: 6 },
    ];

    const entrance = gsap.fromTo(
      split.words,
      {
        autoAlpha: 0,
        x: (index) => launchPoints[index % launchPoints.length].x,
        y: (index) => launchPoints[index % launchPoints.length].y,
        rotation: (index) => launchPoints[index % launchPoints.length].rotation,
        scale: 0.84,
        filter: "blur(14px)",
        transformOrigin: "50% 60%",
      },
      {
        autoAlpha: 1,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.05,
        stagger: 0.11,
        ease: "back.out(1.35)",
        clearProps: "transform,filter,opacity,visibility,willChange",
        scrollTrigger: {
          trigger: heading,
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

  return (
    <h1 ref={headingRef} id={id} className={className} aria-label={ariaLabel} data-blur-text>
      {children}
    </h1>
  );
}

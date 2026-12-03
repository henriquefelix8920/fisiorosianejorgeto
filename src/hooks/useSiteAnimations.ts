import { useEffect } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const MOTION_TARGETS = "[data-site-header], [data-reveal], [data-stagger], [data-title-reveal]";

export function useSiteAnimations() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(MOTION_TARGETS));

    if (prefersReducedMotion) {
      root.classList.remove("motion-ready");
      return;
    }

    root.classList.add("motion-ready");

    targets
      .filter((element) => element.hasAttribute("data-stagger"))
      .forEach((group) => {
        Array.from(group.children).forEach((child, index) => {
          if (child instanceof HTMLElement) {
            child.style.setProperty("--motion-index", String(Math.min(index, 6)));
          }
        });
      });

    if (!("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return () => {
        root.classList.remove("motion-ready");
        targets.forEach((element) => element.classList.remove("is-visible"));
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -44px 0px",
        threshold: 0.1,
      },
    );

    targets.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
      targets.forEach((element) => {
        element.classList.remove("is-visible");
        if (element.hasAttribute("data-stagger")) {
          Array.from(element.children).forEach((child) => {
            if (child instanceof HTMLElement) child.style.removeProperty("--motion-index");
          });
        }
      });
    };
  }, [prefersReducedMotion]);
}

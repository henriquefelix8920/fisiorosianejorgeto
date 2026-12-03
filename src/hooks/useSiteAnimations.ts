import { useEffect } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function useSiteAnimations() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Preserve a light, immediately interactive experience on small screens.
    // The visual composition remains intact; desktop-only scroll effects load on demand.
    if (prefersReducedMotion || window.matchMedia("(max-width: 767px)").matches) return;

    const idleWindow = window as IdleWindow;
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let cleanup: (() => void) | undefined;

    const startAnimations = async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const media = gsap.matchMedia();
        const context = gsap.context(() => {
          gsap.timeline({ defaults: { ease: "power3.out" } })
            .from("[data-site-header]", { y: -28, autoAlpha: 0, duration: 0.7 })
            .from("[data-hero-fade]", { y: 28, autoAlpha: 0, duration: 0.82, stagger: 0.075 }, "-=0.58")
            .from("[data-hero-card]", { y: 4¶»§q«^
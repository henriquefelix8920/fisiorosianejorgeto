import { useEffect } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function useSiteAnimations() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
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
            .from("[data-hero-card]", { y: 48, rotationX: -12, autoAlpha: 0, duration: 0.95, stagger: 0.11 }, "-=0.52")
            .from("[data-hero-scene]", { scale: 0.9, autoAlpha: 0, duration: 1.1, ease: "power2.out" }, "-=2.85");

          gsap.utils.toArray<HTMLElement>('[data-panel="depth"]').forEach((panel) => {
            gsap.fromTo(
              panel,
              { transformPerspective: 1200, transformOrigin: "50% 50%", z: -260, y: 92, rotationX: 8, scale: 0.955, autoAlpha: 0.66 },
              {
                z: 0, y: 0, rotationX: 0, scale: 1, autoAlpha: 1, ease: "none",
                scrollTrigger: { trigger: panel, start: "top bottom", end: "top 42%", scrub: true },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>('[data-panel="drop"]').forEach((panel) => {
            gsap.fromTo(
              panel,
              { transformPerspective: 1200, transformOrigin: "50% 0%", y: -120, rotationX: -5, scale: 0.985, autoAlpha: 0.68 },
              {
                y: 0, rotationX: 0, scale: 1, autoAlpha: 1, ease: "none",
                scrollTrigger: { trigger: panel, start: "top bottom", end: "top 40%", scrub: true },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
            gsap.from(element, {
              y: 34, autoAlpha: 0, duration: 0.85, ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 86%", toggleActions: "play none none reverse" },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
            const items = Array.from(group.children) as HTMLElement[];
            if (!items.length) return;
            gsap.from(items, {
              y: 44, autoAlpha: 0, duration: 0.78, stagger: 0.1, ease: "power3.out",
              scrollTrigger: { trigger: group, start: "top 84%", toggleActions: "play none none reverse" },
            });
          });

          media.add("(min-width: 1081px)", () => {
            gsap.utils.toArray<HTMLElement>("[data-float-speed]").forEach((element) => {
              const speed = Number(element.dataset.floatSpeed ?? 1);
              gsap.to(element, {
                y: -52 * speed, rotation: speed * 2.2, ease: "none",
                scrollTrigger: { trigger: element.closest("section") ?? element, start: "top bottom", end: "bottom top", scrub: true },
              });
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-scene-parallax]").forEach((element) => {
            gsap.to(element, {
              yPercent: -12, ease: "none",
              scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true },
            });
          });
        }, document.body);

        const refreshWhenReady = () => {
          if (!cancelled) ScrollTrigger.refresh();
        };
        if ("fonts" in document) document.fonts.ready.then(refreshWhenReady).catch(() => undefined);

        cleanup = () => {
          media.revert();
          context.revert();
        };
        if (cancelled) cleanup();
      } catch {
        // Animations are progressive enhancement; content remains usable without them.
      }
    };

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(() => void startAnimations(), { timeout: 2400 });
    } else {
      timeoutId = window.setTimeout(() => void startAnimations(), 1200);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup?.();
    };
  }, [prefersReducedMotion]);
}

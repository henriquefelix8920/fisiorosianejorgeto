(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -5% 0px" });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
  const orbitItems = Array.from(document.querySelectorAll("[data-orbit]"));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let frameRequested = false;

  const documentTop = (element) => {
    let top = 0;
    let current = element;
    while (current) {
      top += current.offsetTop || 0;
      current = current.offsetParent;
    }
    return top;
  };

  const updateScrollScenes = () => {
    frameRequested = false;
    if (reducedMotion.matches) {
      panels.forEach((panel) => {
        panel.style.removeProperty("--depth-y");
        panel.style.removeProperty("--depth-z");
        panel.style.removeProperty("--depth-scale");
        panel.style.removeProperty("--depth-rotate");
        panel.style.removeProperty("--depth-opacity");
        panel.style.zIndex = "";
      });
      parallaxItems.forEach((item) => item.style.setProperty("--parallax-y", "0px"));
      orbitItems.forEach((item) => item.style.setProperty("--orbit-angle", "0deg"));
      return;
    }

    const viewportHeight = window.innerHeight || 1;
    const viewportCenter = window.scrollY + viewportHeight * 0.5;
    const isMobile = window.matchMedia("(max-width: 760px)").matches;

    panels.forEach((panel) => {
      const top = documentTop(panel);
      const center = top + panel.offsetHeight * 0.5;
      const progress = clamp(1 - Math.abs(center - viewportCenter) / (viewportHeight * 0.9), 0, 1);
      const mode = panel.dataset.panel;

      if (isMobile) {
        if (mode === "approach") {
          panel.style.setProperty("--depth-scale", String(0.985 + progress * 0.015));
          panel.style.setProperty("--depth-y", String((1 - progress) * 8) + "px");
          panel.style.setProperty("--depth-opacity", String(0.93 + progress * 0.07));
        } else {
          panel.style.setProperty("--depth-scale", String(0.99 + progress * 0.01));
          panel.style.setProperty("--depth-y", String((1 - progress) * -18) + "px");
          panel.style.setProperty("--depth-opacity", String(0.94 + progress * 0.06));
        }
        panel.style.setProperty("--depth-z", "0px");
        panel.style.setProperty("--depth-rotate", "0deg");
      } else if (mode === "approach") {
        panel.style.setProperty("--depth-scale", String(0.88 + progress * 0.12));
        panel.style.setProperty("--depth-y", String((1 - progress) * 12) + "px");
        panel.style.setProperty("--depth-z", String((1 - progress) * -150) + "px");
        panel.style.setProperty("--depth-rotate", String((1 - progress) * 5) + "deg");
        panel.style.setProperty("--depth-opacity", String(0.82 + progress * 0.18));
      } else {
        panel.style.setProperty("--depth-scale", String(0.94 + progress * 0.06));
        panel.style.setProperty("--depth-y", String((1 - progress) * -78) + "px");
        panel.style.setProperty("--depth-z", String((1 - progress) * -70) + "px");
        panel.style.setProperty("--depth-rotate", String((1 - progress) * -3.5) + "deg");
        panel.style.setProperty("--depth-opacity", String(0.86 + progress * 0.14));
      }
      panel.style.zIndex = String(2 + Math.round(progress * 8));
    });

    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const relative = clamp((rect.top + rect.height * 0.5) / viewportHeight, 0, 1);
      const movement = (0.5 - relative) * (isMobile ? 16 : 46);
      item.style.setProperty("--parallax-y", movement.toFixed(1) + "px");
    });

    orbitItems.forEach((item) => {
      const host = item.closest(".hero-art") || item;
      const rect = host.getBoundingClientRect();
      const progress = clamp(1 - Math.abs((rect.top + rect.height * 0.5) - viewportHeight * 0.5) / (viewportHeight * 0.85), 0, 1);
      item.style.setProperty("--orbit-angle", (progress * (isMobile ? 18 : 48)).toFixed(1) + "deg");
    });
  };

  const requestSceneUpdate = () => {
    if (!frameRequested) {
      frameRequested = true;
      window.requestAnimationFrame(updateScrollScenes);
    }
  };

  if (!reducedMotion.matches) {
    root.classList.add("motion-ready");
    window.addEventListener("scroll", requestSceneUpdate, { passive: true });
    window.addEventListener("resize", requestSceneUpdate, { passive: true });
    window.addEventListener("load", requestSceneUpdate, { once: true });
    updateScrollScenes();
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        root.classList.remove("motion-ready");
        revealItems.forEach((item) => item.classList.add("is-visible"));
      } else {
        root.classList.add("motion-ready");
        revealItems.forEach((item) => item.classList.remove("is-visible"));
        requestSceneUpdate();
      }
    });
  }
})();

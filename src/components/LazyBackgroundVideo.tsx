import { useEffect, useRef } from "react";

type LazyBackgroundVideoProps = {
  className: string;
  src: string;
  reducedMotion: boolean;
  loadWhenVisible?: boolean;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function LazyBackgroundVideo({
  className,
  src,
  reducedMotion,
  loadWhenVisible = false,
}: LazyBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (
      !video ||
      reducedMotion ||
      window.matchMedia("(max-width: 767px)").matches
    ) {
      return;
    }

    const idleWindow = window as IdleWindow;
    let disposed = false;
    let observer: IntersectionObserver | undefined;
    let idleId: number | undefined;
    let timerId: number | undefined;
    let loadTimerId: number | undefined;

    const loadVideo = () => {
      if (disposed || !video || video.src) return;
      video.src = src;
      video.load();
      void video.play().catch(() => undefined);
    };

    const scheduleLoad = () => {
      if (disposed) return;
      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(loadVideo, { timeout: 1800 });
      } else {
        timerId = window.setTimeout(loadVideo, 400);
      }
    };

    if (loadWhenVisible && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          scheduleLoad();
        },
        { rootMargin: "320px 0px" },
      );
      observer.observe(video);
    } else {
      const afterPageLoad = () => {
        loadTimerId = window.setTimeout(scheduleLoad, 2800);
      };
      if (document.readyState === "complete") afterPageLoad();
      else window.addEventListener("load", afterPageLoad, { once: true });
      return () => {
        disposed = true;
        window.removeEventListener("load", afterPageLoad);
        if (loadTimerId !== undefined) window.clearTimeout(loadTimerId);
        if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
        if (timerId !== undefined) window.clearTimeout(timerId);
      };
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      if (loadTimerId !== undefined) window.clearTimeout(loadTimerId);
    };
  }, [loadWhenVisible, reducedMotion, src]);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  );
}

"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, onScroll } from "animejs";

interface ScrollRevealOptions {
  selector?: string;
  translateY?: number;
  duration?: number;
  staggerDelay?: number;
  scale?: number;
  clipPath?: boolean;
}

/**
 * Hook that applies anime.js scroll-triggered reveal animations to elements
 * matching the selector within the ref element. Uses anime.js v4 onScroll.
 */
export function useAnimeScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const {
    selector = "[data-reveal]",
    translateY = 40,
    duration = 700,
    staggerDelay = 80,
    scale = 1,
    clipPath = false,
  } = options;

  const ref = useRef<T | null>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const elements = container.querySelectorAll<HTMLElement>(selector);
    if (elements.length === 0) return;

    // Set initial hidden state
    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = `translateY(${translateY}px) scale(${scale})`;
      if (clipPath) {
        el.style.clipPath = "inset(0 0 100% 0)";
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(elements, {
              opacity: [0, 1],
              translateY: [translateY, 0],
              scale: [scale, 1],
              ...(clipPath ? { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"] } : {}),
              duration,
              delay: stagger(staggerDelay),
              ease: "out(3)",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [selector, translateY, duration, staggerDelay, scale, clipPath]);

  return ref;
}

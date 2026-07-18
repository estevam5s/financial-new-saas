"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle mouse parallax effect on an element. Translates children with
 * data-parallax-depth attributes based on mouse position.
 */
export function useMouseParallax<T extends HTMLElement = HTMLDivElement>(strength = 20) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

      const elements = node.querySelectorAll<HTMLElement>("[data-parallax-depth]");
      elements.forEach((el) => {
        const depth = parseFloat(el.dataset.parallaxDepth || "1");
        const moveX = x * strength * depth;
        const moveY = y * strength * depth;
        el.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      });
    };

    const handleMouseLeave = () => {
      const elements = node.querySelectorAll<HTMLElement>("[data-parallax-depth]");
      elements.forEach((el) => {
        el.style.transform = "translate3d(0, 0, 0)";
      });
    };

    node.addEventListener("mousemove", handleMouseMove);
    node.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      node.removeEventListener("mousemove", handleMouseMove);
      node.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [strength]);

  return ref;
}

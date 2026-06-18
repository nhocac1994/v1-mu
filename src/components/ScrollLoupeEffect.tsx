"use client";

import { useEffect } from "react";

export function ScrollLoupeEffect({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId: number | null = null;

    const update = () => {
      const targets = document.querySelectorAll<HTMLElement>(
        ".mu-section-scroll-target, .scroll-loupe-hero",
      );
      const vh = window.innerHeight;
      const centerY = vh / 2;

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenterY = rect.top + rect.height / 2;
        const distance = Math.abs(elCenterY - centerY);
        const t = Math.min(distance / (vh * 0.45), 1);
        const eased = t * t;

        const scale = 1 - eased * 0.3;
        const opacity = 1 - eased * 0.5;

        el.style.transform = `scale(${scale})`;
        el.style.opacity = `${opacity}`;
      });

      rafId = null;
    };

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div className="scroll-loupe-root">{children}</div>;
}

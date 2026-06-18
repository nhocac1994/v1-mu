"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/config";

const { background: bg } = siteConfig;
const isPortrait = bg.height > bg.width;
const aspectRatio = bg.height / bg.width;
const offsetY = bg.offsetY ?? 0;

export function ParallaxBackground() {
  const moveRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = moveRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId: number | null = null;

    const update = () => {
      const scrollY = window.scrollY;
      const parallaxY = scrollY * bg.parallaxScroll;
      const mx = reduced ? 0 : mouseRef.current.x * bg.parallaxMouse;
      const my = reduced ? 0 : mouseRef.current.y * bg.parallaxMouse;

      el.style.transform = `translate3d(${mx}px, ${-parallaxY + my}px, 0)`;
      rafId = null;
    };

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    if (!reduced) {
      window.addEventListener("mousemove", onMouse, { passive: true });
    }

    update();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("mousemove", onMouse);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const sceneStyle = {
    ["--bg-display-height" as string]: isPortrait
      ? `max(100vh, ${aspectRatio * 100}vw)`
      : "125%",
    ["--bg-top" as string]: isPortrait ? `${offsetY}px` : "-12%",
    ["--bg-position-y" as string]:
      offsetY !== 0 ? `${-offsetY}px` : isPortrait ? "0px" : "42%",
    ["--bg-size" as string]: isPortrait ? "100% auto" : "cover",
    ["--bg-position-x" as string]: "center",
  };

  return (
    <div
      className="parallax-scene pointer-events-none fixed inset-0 -z-10"
      style={sceneStyle}
      aria-hidden
    >
      <div
        className="parallax-scene-scale"
        style={{ transform: `scale(${bg.scale})` }}
      >
        <div ref={moveRef} className="parallax-scene-move">
          <div
            className="parallax-scene-image"
            style={{ backgroundImage: `url('${bg.image}')` }}
          />
        </div>
      </div>
      <div className="parallax-scene-overlay" />
    </div>
  );
}

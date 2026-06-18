"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config-data";

const INTRO_MS = 5600;

export function IntroSweep() {
  const [visible, setVisible] = useState(true);
  const title = siteConfig.hero.title;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="intro-sweep pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      aria-hidden
    >
      <div className="intro-backdrop" />
      <div className="intro-ripple" />
      <div className="intro-ripple-soft" />
      <div className="intro-dot" />
      <p className="intro-title mu-title">{title}</p>
      <div className="intro-vignette" />
    </div>
  );
}

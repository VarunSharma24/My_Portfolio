"use client";

import { useEffect } from "react";

export function HeroPointerGlow() {
  useEffect(() => {
    const section = document.getElementById("home");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!section || !finePointer.matches || reducedMotion.matches) return;

    function move(event) {
      const bounds = section.getBoundingClientRect();
      section.style.setProperty("--light-x", `${event.clientX - bounds.left}px`);
      section.style.setProperty("--light-y", `${event.clientY - bounds.top}px`);
    }
    function reset() {
      section.style.setProperty("--light-x", "62%");
      section.style.setProperty("--light-y", "42%");
    }

    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", reset, { passive: true });
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
    };
  }, []);

  return <div className="hero-pointer-glow" aria-hidden="true" />;
}

"use client";

import { useEffect } from "react";

/** Sets <html data-tone> from whichever [data-tone] section crosses the middle of the screen. */
export function ToneSync() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            root.dataset.tone = (entry.target as HTMLElement).dataset.tone ?? "light";
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return null;
}

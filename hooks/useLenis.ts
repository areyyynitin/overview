"use client";

import { useEffect, useRef } from "react";

/**
 * Initialises Lenis smooth scroll with a requestAnimationFrame loop.
 * Falls back gracefully if Lenis is not installed.
 *
 * Install: npm install lenis
 */
export function useLenis() {
  const lenisRef = useRef<unknown>(null);

  useEffect(() => {
    let lenis: {
      raf: (time: number) => void;
      destroy: () => void;
    } | null = null;
    let rafId: number;

    async function init() {
      try {
        const { default: Lenis } = await import("lenis");

        lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          smoothWheel: true,
        }) as typeof lenis;

        lenisRef.current = lenis;

        function raf(time: number) {
          lenis!.raf(time);
          rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);
      } catch {
        // Lenis not installed — native scroll is used
      }
    }

    init();

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return lenisRef;
}
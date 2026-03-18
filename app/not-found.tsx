"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function NotFound() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Subtle spotlight that follows mouse
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: "#FAF9F7", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Noise overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 select-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
          opacity: 0.6,
          mixBlendMode: "multiply",
        }}
      />

      {/* Mouse spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(251,191,36,0.06), transparent 60%)`,
        }}
      />

      {/* Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.025]"
        
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg">

        {/* 404 large number */}
        <div className="relative mb-8 select-none">
          <span
            className="text-[clamp(7rem,20vw,11rem)] font-semibold leading-none tracking-tighter text-stone-100"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            404
          </span>
          {/* Amber underline accent */}
          <div
            className="absolute bottom-2 left-1/2 -translate-x-1/2 h-px"
            style={{
              width: "60%",
              background:
                "linear-gradient(90deg, transparent, #fbbf24, transparent)",
            }}
          />
        </div>

        {/* Label */}
        <div
          className="flex items-center gap-2.5 mb-6"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-5 h-px bg-stone-300" />
          <span className="text-[11px] text-stone-400 uppercase tracking-widest">
            Page not found
          </span>
          <span className="w-5 h-px bg-stone-300" />
        </div>

        {/* Headline */}
        <h1
          className="text-3xl sm:text-4xl text-stone-900 leading-snug mb-4"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          We’re currently tuning things up  {" "}
          <span className="text-amber-700">behind the scenes.</span>
        </h1>

        

        {/* Back home link — no CTA button, just a text link */}
        <Link
          href="/"
          className="group flex items-center gap-2 no-underline"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="text-stone-400 text-sm group-hover:text-amber-700 transition-colors duration-150">
            ← back to netwerk
          </span>
        </Link>
      </div>

     
    </div>
  );
}
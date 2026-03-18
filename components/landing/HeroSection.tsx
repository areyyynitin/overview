"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.18}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <Image
          src="/twt1.jpeg"
          alt=""
          width={1920}
          height={1080}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            
            display: "block",
          }}
        />
      </div>

      {/* <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: [
            "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(251,191,36,0.11) 0%, transparent 65%)",
            "radial-gradient(ellipse 50% 40% at 85% 90%, rgba(167,243,208,0.07) 0%, transparent 60%)",
            "linear-gradient(180deg, rgba(250,249,247,0.25) 0%, rgba(250,249,247,0.55) 100%)",
          ].join(", "),
        }}
      /> */}

    
      <div
        className="relative flex flex-col items-center text-center"
        style={{ zIndex: 10 }}
      >
       

        {/* Headline */}
        <h1
          className="reveal max-w-5xl leading-[1.08] tracking-tight mb-6"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
            color: "#1c1917",
            transitionDelay: "80ms",
          }}
        >
         See what’s running, what’s broken, and{" "}
          <span className="relative inline-block" style={{ color: "#b45309" }}>
           what’s just… there.
            <svg
              aria-hidden="true"
              viewBox="0 0 220 12"
              className="absolute -bottom-1 left-0 w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M2 8 Q55 2 110 8 Q165 14 218 6"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="reveal max-w-xl text-stone-700 leading-relaxed mb-12"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(1rem, 2vw, 1.125rem)",
            transitionDelay: "160ms",
          }}
        >
          Netwerk is a suite of four precision tools for developers — understand
          repos instantly, find dead code, monitor APIs, and visualise commit
          history. No heavy setup. No subscriptions.
        </p>


      </div>

   
    </section>
  );
}
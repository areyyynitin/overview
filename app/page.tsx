"use client";

import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import Navbar from "@/components/landing/Navbar";
import NoiseOverlay from "@/components/landing/NoiseOverlay";
import ProblemSection from "@/components/landing/ProblemSection";
import ToolsSection from "@/components/landing/ToolsSection";
import UseCasesSection from "@/components/landing/UseCasesSection";
import WhySection from "@/components/landing/WhySection";
import { useLenis } from "@/hooks/useLenis";
import { useLandingStore } from "@/store/useLandingstore";
import { useEffect } from "react";

/**
 * Injects global reveal CSS into <head> so .reveal elements animate on scroll.
 * This avoids needing a separate globals.css entry.
 */
function RevealStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; }
      html { scroll-behavior: auto; } /* Lenis handles this */

      .reveal {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.65s cubic-bezier(0.22,1,0.36,1),
                    transform 0.65s cubic-bezier(0.22,1,0.36,1);
      }
      .reveal.revealed {
        opacity: 1;
        transform: translateY(0);
      }
    `}</style>
  );
}

/**
 * Activates all .reveal elements on the page via IntersectionObserver.
 * Called once on mount.
 */
function useRevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/**
 * Tracks which section is active for the navbar.
 */
function useSectionTracker() {
  const setActiveSection = useLandingStore((s) => s.setActiveSection);

  useEffect(() => {
    const sections = ["hero", "problem", "tools", "usecases", "why"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);
}

export default function Home() {
  useLenis();
  useRevealObserver();
  useSectionTracker();

  return (
    <div
      className="min-h-screen"
      style={{ background: "#FAF9F7", fontFamily: "'DM Sans', sans-serif" }}
    >
      <RevealStyles />
      <NoiseOverlay />
      <Navbar />

      <main>
        <HeroSection />
        <ProblemSection />
        <ToolsSection />
        <UseCasesSection />
        <WhySection />
      </main>

      <Footer />
    </div>
  );
}
"use client";

import Contributors from "./Contributors";
import { HowItWorksCard, OverviewCard } from "./InsightCards";
import KeyFeatures from "./KeyFeatures";
import LanguageBar from "./LanguageBar";
import RepoHeader from "./RepoHeader";
import SearchBar from "./SearchBar";
import TechStack from "./TechStack";
import { useAnalyzerStore } from "../../lib/UseAnalyze";
import Navbar from "../landing/Navbar";

export default function RepoExplainPage() {
  const result = useAnalyzerStore((s) => s.result);

  return (
    <div
      className="min-h-screen bg-stone-50"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      <Navbar />

      {/* Hero */}
      <section
        className={`max-w-5xl mx-auto px-8 w-full flex flex-col items-center text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          result
            ? "pt-20 pb-6"
            : "min-h-[calc(100vh-80px)] justify-center"
        }`}
      >
        {/* Heading */}
        <div
          className={`mb-10 transition-all duration-500 ${
            result
              ? "opacity-0 -translate-y-6 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <h1
            className="max-w-5xl leading-[1.08] tracking-tight mb-6"
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
              color: "#1c1917",
            }}
          >
            Understand any repository,
            <br />
            <span className="text-amber-700">instantly.</span>
          </h1>

          <p
            className="max-w-xl text-stone-700 leading-relaxed"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1rem, 2vw, 1.125rem)",
            }}
          >
            Paste a GitHub URL and get a complete breakdown — architecture,
            tech stack, features, and more.
          </p>
        </div>

        {/* Search bar */}
        <div
          className={`w-full max-w-3xl transition-all duration-700 ${
            result ? "-translate-y-2" : "translate-y-0"
          }`}
        >
          <SearchBar />
        </div>
      </section>

      {/* Results */}
      {result && (
        <main className="max-w-5xl mx-auto px-8 mt-2 pb-20 flex flex-col gap-4 animate-fadeIn">
          {/* Divider */}
          <div className="flex items-center gap-4 mb-2">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="text-[10px] text-stone-400 uppercase tracking-widest">
              Analysis Report
            </span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          <RepoHeader />
          <LanguageBar />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <OverviewCard />
            <HowItWorksCard />
          </div>

          <TechStack />
          <KeyFeatures />
          <Contributors />
        </main>
      )}

      {/* Fade animation */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.5s ease forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
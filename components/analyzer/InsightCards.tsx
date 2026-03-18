"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";


function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[10px] uppercase tracking-widest text-stone-400 mb-4"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {children}
    </p>
  );
}

export function OverviewCard() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result) return null;
  const { overview, highlights } = result.analysis;

  return (
    <div className="border border-stone-200 rounded-xl bg-white px-7 py-5 shadow-sm h-full flex flex-col">
      <SectionLabel>Overview</SectionLabel>
      <p
        className="text-sm text-stone-600 leading-relaxed flex-1"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {overview}
      </p>
      <div className="mt-5 pt-4 border-t border-stone-100 flex items-start gap-3">
        <span className="text-amber-500 text-base mt-0.5 flex-shrink-0">✦</span>
        <p
          className="text-xs text-amber-700 leading-relaxed"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {highlights}
        </p>
      </div>
    </div>
  );
}

export function HowItWorksCard() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result) return null;
  const { howItWorks } = result.analysis;

  return (
    <div className="border border-stone-200 rounded-xl bg-white px-7 py-5 shadow-sm h-full">
      <SectionLabel>How It Works</SectionLabel>
      <p
        className="text-sm text-stone-600 leading-relaxed"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {howItWorks}
      </p>
    </div>
  );
}
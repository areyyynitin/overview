"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";

export default function KeyFeatures() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result) return null;
  const { keyFeatures } = result.analysis;

  return (
    <div className="border border-stone-200 rounded-xl bg-white px-7 py-5 shadow-sm">
      <p
        className="text-[10px] uppercase tracking-widest text-stone-400 mb-5"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        Key Features
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
        {keyFeatures.map((f, i) => (
          <div key={i} className="flex items-start gap-3">
            <span
              className="text-amber-500 font-bold text-base leading-none mt-0.5 flex-shrink-0"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <p
              className="text-sm text-stone-600 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {f}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";


const CAT_STYLES: Record<string, { dot: string; text: string; bg: string; border: string }> = {
  Frontend:  { dot: "bg-sky-400",    text: "text-sky-700",    bg: "bg-sky-50",    border: "border-sky-200" },
  Backend:   { dot: "bg-emerald-400",text: "text-emerald-700",bg: "bg-emerald-50",border: "border-emerald-200" },
  Database:  { dot: "bg-amber-400",  text: "text-amber-700",  bg: "bg-amber-50",  border: "border-amber-200" },
  DevOps:    { dot: "bg-rose-400",   text: "text-rose-700",   bg: "bg-rose-50",   border: "border-rose-200" },
  Testing:   { dot: "bg-violet-400", text: "text-violet-700", bg: "bg-violet-50", border: "border-violet-200" },
  Other:     { dot: "bg-stone-400",  text: "text-stone-600",  bg: "bg-stone-50",  border: "border-stone-200" },
};

export default function TechStack() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result) return null;
  const { techStack } = result.analysis;

  return (
    <div className="border border-stone-200 rounded-xl bg-white px-7 py-5 shadow-sm">
      <p
        className="text-[10px] uppercase tracking-widest text-stone-400 mb-5"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        Tech Stack
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {techStack.map((t, i) => {
          const style = CAT_STYLES[t.category] || CAT_STYLES.Other;
          return (
            <div
              key={i}
              className="border border-stone-100 rounded-lg px-4 py-3.5 hover:border-stone-300 hover:shadow-sm transition-all duration-150 bg-stone-50/50"
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-sm font-semibold text-stone-800"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {t.name}
                </span>
                <span
                  className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border ${style.text} ${style.bg} ${style.border} flex items-center gap-1`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                  {t.category}
                </span>
              </div>
              <p
                className="text-xs text-stone-400 leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {t.role}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
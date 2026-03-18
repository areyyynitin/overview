"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Java: "#B07219",
  "C++": "#F34B7D",
  C: "#888888",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#FA7343",
  Kotlin: "#7F52FF",
  CSS: "#563D7C",
  HTML: "#E34C26",
  Shell: "#89E051",
  Dockerfile: "#384D54",
  Vue: "#41B883",
  Dart: "#00B4AB",
  Elixir: "#6E4A7E",
};

function getColor(lang: string) {
  return LANG_COLORS[lang] || "#a8a29e";
}

export default function LanguageBar() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result) return null;

  const { languages } = result.repo;
  const total = Object.values(languages).reduce((a, b) => a + b, 0);
  if (total === 0) return null;

  const sorted = Object.entries(languages).sort(([, a], [, b]) => b - a);

  return (
    <div className="border border-stone-200 rounded-xl bg-white px-7 py-5 shadow-sm">
      <p
        className="text-[10px] uppercase tracking-widest text-stone-400 mb-4"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        Languages
      </p>

      {/* Bar */}
      <div className="flex h-1.5 rounded-full overflow-hidden gap-px mb-4">
        {sorted.map(([lang, bytes]) => (
          <div
            key={lang}
            title={`${lang} ${((bytes / total) * 100).toFixed(1)}%`}
            className="h-full rounded-full transition-all"
            style={{
              width: `${(bytes / total) * 100}%`,
              backgroundColor: getColor(lang),
              minWidth: 4,
            }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {sorted.map(([lang, bytes]) => (
          <div
            key={lang}
            className="flex items-center gap-1.5"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: getColor(lang) }}
            />
            <span className="text-xs text-stone-500">{lang}</span>
            <span className="text-xs text-stone-300">
              {((bytes / total) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
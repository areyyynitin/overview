"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";

export default function Contributors() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result || result.repo.contributors.length === 0) return null;

  const { contributors } = result.repo;

  return (
    <div className="border border-stone-200 rounded-xl bg-white px-7 py-5 shadow-sm">
      <p
        className="text-[10px] uppercase tracking-widest text-stone-400 mb-5"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        Top Contributors
      </p>

      <div className="flex flex-wrap gap-3">
        {contributors.map((c) => (
          <a
            key={c.login}
            href={`https://github.com/${c.login}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 border border-stone-100 rounded-lg px-4 py-3 hover:border-stone-300 hover:shadow-sm transition-all duration-150 bg-stone-50/40 no-underline group"
          >
            <img
              src={`https://github.com/${c.login}.png?size=40`}
              alt={c.login}
              className="w-8 h-8 rounded-full border border-stone-200 group-hover:border-amber-300 transition-colors"
            />
            <div>
              <p
                className="text-sm font-medium text-stone-700 group-hover:text-amber-700 transition-colors"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {c.login}
              </p>
              <p
                className="text-[11px] text-stone-400"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {c.contributions} commits
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
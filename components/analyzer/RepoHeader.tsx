"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";


const COMPLEXITY_STYLE: Record<string, string> = {
  Beginner: "text-emerald-700 bg-emerald-50 border-emerald-200",
  Intermediate: "text-amber-700 bg-amber-50 border-amber-200",
  Advanced: "text-red-700 bg-red-50 border-red-200",
};

export default function RepoHeader() {
  const result = useAnalyzerStore((s) => s.result);
  if (!result) return null;

  const { repo, analysis } = result;

  return (
    <div className="border border-stone-200 rounded-xl bg-white p-7 shadow-sm">
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <a
              href={`https://github.com/${repo.fullName}`}
              target="_blank"
              rel="noreferrer"
              className="text-xl font-semibold text-stone-900 hover:text-amber-700 transition-colors duration-150 truncate"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              {repo.fullName}
            </a>
          </div>
          <p
            className="text-stone-500 text-sm leading-relaxed mt-1 mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {repo.description || "No description provided."}
          </p>

          {/* Topics */}
          {repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {repo.topics.slice(0, 7).map((t) => (
                <span
                  key={t}
                  className="text-[11px] text-stone-500 bg-stone-100 border border-stone-200 px-2.5 py-0.5 rounded-full"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Stats column */}
        <div
          className="flex flex-row sm:flex-col gap-3 sm:gap-2 sm:min-w-[140px] sm:text-right flex-shrink-0"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <StatRow label="★ stars" value={repo.stars.toLocaleString()} />
          <StatRow label="⑂ forks" value={repo.forks.toLocaleString()} />
          <StatRow label="● issues" value={repo.issues.toLocaleString()} />
          <div className="hidden sm:block border-t border-stone-100 pt-2 mt-1">
            <StatRow label="type" value={analysis.projectType} amber />
            <div className="mt-1.5 flex sm:justify-end">
              <span
                className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${
                  COMPLEXITY_STYLE[analysis.complexity] ||
                  "text-stone-600 bg-stone-50 border-stone-200"
                }`}
              >
                {analysis.complexity}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer row */}
      <div
        className="flex items-center gap-4 mt-5 pt-4 border-t border-stone-100 text-xs text-stone-400"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        {repo.license && (
          <span className="border border-stone-200 px-2 py-0.5 rounded-sm">
            {repo.license}
          </span>
        )}
        <span>
          updated {new Date(repo.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </span>
        <a
          href={`https://github.com/${repo.fullName}`}
          target="_blank"
          rel="noreferrer"
          className="ml-auto text-amber-700 font-medium hover:underline"
        >
          View on GitHub ↗
        </a>
      </div>
    </div>
  );
}

function StatRow({
  label,
  value,
  amber,
}: {
  label: string;
  value: string;
  amber?: boolean;
}) {
  return (
    <div className="flex sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0">
      <span className="text-[10px] text-stone-400 uppercase tracking-widest">
        {label}
      </span>
      <span
        className={`text-sm font-semibold ${amber ? "text-amber-700" : "text-stone-800"}`}
      >
        {value}
      </span>
    </div>
  );
}
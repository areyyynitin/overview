"use client";

import { useAnalyzerStore } from "../../lib/UseAnalyze";


const STEPS = [
  "Fetching repository metadata",
  "Reading languages & contributors",
  "Parsing README",
  "Running AI analysis",
  "Assembling report",
];

export default function SearchBar() {
  const { url, setUrl, loading, loadingStep, error, setError } =
    useAnalyzerStore();

  const { setLoading, setLoadingStep, setResult, reset } = useAnalyzerStore();

  async function analyze() {
    if (!url.trim()) return;
    reset();
    setLoading(true);
    setError(null);

    const interval = setInterval(() => {
      setLoadingStep(
        useAnalyzerStore.getState().loadingStep < STEPS.length - 1
          ? useAnalyzerStore.getState().loadingStep + 1
          : STEPS.length - 1
      );
    }, 900);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl: url }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Analysis failed");
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Input */}
      <div className="flex items-stretch border border-stone-300 rounded-lg overflow-hidden bg-white shadow-sm focus-within:border-stone-500 focus-within:shadow-md transition-all duration-200">
        <span
          className="flex items-center px-4 text-stone-400 text-sm border-r border-stone-200 bg-stone-50 select-none whitespace-nowrap"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          github.com/
        </span>
        <input
          className="flex-1 px-4 py-3.5 text-sm text-stone-800 bg-white outline-none placeholder-stone-300"
          style={{ fontFamily: "'DM Mono', monospace" }}
          type="text"
          placeholder="owner/repo or full URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !loading && analyze()}
          disabled={loading}
        />
        <button
          className="px-6 text-sm font-semibold tracking-wide bg-stone-900 text-white hover:bg-stone-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap"
          style={{ fontFamily: "'DM Mono', monospace" }}
          onClick={analyze}
          disabled={loading}
        >
          {loading ? "analyzing…" : "analyze →"}
        </button>
      </div>

      {/* Loading terminal */}
      {loading && (
        <div
          className="mt-4 border border-stone-200 rounded-lg bg-stone-50 px-5 py-4"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {STEPS.map((step, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 py-1 text-xs transition-all duration-300"
              style={{
                color:
                  i < loadingStep
                    ? "#78716c"
                    : i === loadingStep
                    ? "#1c1917"
                    : "#d6d3d1",
              }}
            >
              <span className="w-3 text-center">
                {i < loadingStep ? "✓" : i === loadingStep ? "›" : "·"}
              </span>
              {step}
              {i === loadingStep && (
                <span className="inline-block w-1 h-3 bg-amber-500 animate-pulse ml-0.5" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          className="mt-4 border border-red-200 rounded-lg bg-red-50 px-5 py-3.5 text-xs text-red-700 flex items-start gap-2"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span>✗</span>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}